package DealershipAuto.Controller;
import DealershipAuto.DTO.MostOfferedCarDTO;
import DealershipAuto.DTO.OfferDTO;
import DealershipAuto.DTO.OfferStatusDTO;
import DealershipAuto.DTO.TopManagerDTO;
import DealershipAuto.Entity.*;
import DealershipAuto.Service.CarService;
import DealershipAuto.Service.OfferService;
import DealershipAuto.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.messaging.simp.SimpMessagingTemplate;

import java.util.*;
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("Offer")
public class OfferController {

    @Autowired
    private OfferService offerService;
    @Autowired
    private CarService carService;
    @Autowired
    private UserService userService;
    @Autowired
    private SimpMessagingTemplate messagingTemplate;

  /*  @PostMapping("/submitOffer")
    public ResponseEntity<Offer> createOffer(@RequestBody Offer offer) {

        Offer savedOffer = offerService.createOffer(offer);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedOffer);
    }*/
  @PostMapping("/submitOffer")
  public ResponseEntity<Offer> submitOffer(@RequestBody Offer offer) {
      Offer savedOffer = offerService.createOffer(offer);
      Optional<Car> carOptional = carService.getCarById(savedOffer.getIdCar());
      if (carOptional.isPresent()) {
          Car car = carOptional.get();
          Long managerId = car.getManager().getId();
          Optional<User> managerOpt = userService.findUserById(managerId);
          if (managerOpt.isPresent() && "Manager".equals(managerOpt.get().getRole())) {
              String carName = car.getMake() + " " + car.getModel();
              String msg = "Ofertă nouă pentru " + carName;
              messagingTemplate.convertAndSend("/user/" + managerId + "/notifications", msg);}}
      return ResponseEntity.ok(savedOffer);
  }

    @GetMapping("/getCarById/{carId}")
    public ResponseEntity<Optional<Car>> getCarById(@PathVariable Long carId) {
       Optional<Car> car = carService.getCarById(carId);

       return ResponseEntity.status(HttpStatus.OK).body(car);
    }
    @GetMapping("/userOffers/{userId}")
    public List<OfferDTO> getOffersByUser(@PathVariable Long userId) {
        List<Offer> listOffers = offerService.findOffersByIdUser(userId);
        List<OfferDTO> offerDTOs = new ArrayList<>();
        for (Offer offer : listOffers) {
            OfferDTO dto = new OfferDTO();
                dto.setUserId(userId);
            dto.setId(offer.getId());

            dto.setStatus(offer.getStatus());
            Optional<User> userOpt = Optional.ofNullable(userService.getUserById(userId));
            System.out.println("aici"+offer.getIdCar());
            Optional<Car> carOpt = carService.getCarById(offer.getIdCar());
            //System.out.println(carOpt.get().toString());
            userOpt.ifPresent(user -> dto.setUserName(user.getName()));
            carOpt.ifPresent(car -> {
                dto.setCarId(car.getId());
                dto.setCarName(car.getMake()+" "+car.getModel());
                dto.setCarPrice(car.getPrice());
            });

            dto.setMoneyAmount(offer.getMoneyAmount());

            offerDTOs.add(dto);
        }

        return offerDTOs;
    }

    @GetMapping("/calculateScore/{offerId}")
    public ResponseEntity<Double> calculateScore(@PathVariable Long offerId) {

        Optional<Offer> optOffer = offerService.getOfferById(offerId);

        if (optOffer.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Offer offer = optOffer.get();
        if (offer.getScore() != null) {
            return ResponseEntity.ok(offer.getScore());
        }
        double score = offerService.calculateOfferScore(offerId);
        offer.setScore(score);
        offerService.createOffer(offer);
        return ResponseEntity.ok(score);
    }


    @GetMapping("/getAllOffers")
    public ResponseEntity<List<OfferDTO>> getAllOffers() {
        List<Offer> offers = offerService.getAllOffers();

        List<OfferDTO> dtos = offers.stream().map(offer -> {
            OfferDTO dto = new OfferDTO();
            dto.setId(offer.getId());
            dto.setMoneyAmount(offer.getMoneyAmount());
            dto.setStatus(offer.getStatus());
            dto.setCarId(offer.getIdCar());
            dto.setUserId(offer.getIdUser());
            dto.setScore(offer.getScore() != null ? offer.getScore() : 0.0);

            Optional<User> userOpt= Optional.ofNullable(userService.getUserById(offer.getIdUser()));
            userOpt.ifPresent(user -> {
                dto.setUserName(user.getName());
            });

            carService.getCarById(offer.getIdCar()).ifPresent(car -> {
                dto.setCarName(car.getMake() + " " + car.getModel());
            });

            return dto;
        }).toList();

        return ResponseEntity.ok(dtos);
    }
    @PostMapping("/updateStatus/{id}")
    public ResponseEntity<String> updateOfferStatus(@PathVariable Long id, @RequestParam OfferStatus status) {
        Offer offer = offerService.updateOfferStatus(id, status);
        if (offer == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Oferta nu a fost găsită.");
        }

        Long userId = offer.getIdUser();
        Long carId = offer.getIdCar();
        Car car = carService.getCarById(carId)
                .orElseThrow(() -> new RuntimeException("Mașina nu a fost găsită"));
        String carName = car.getMake() + " " + car.getModel();

        String message;
        switch (status) {
            case ACCEPTED:
                message = "✅ Oferta ta pentru " + carName + " a fost acceptată!";
                break;
            case REJECTED:
                message = "❌ Oferta ta pentru " + carName + " a fost respinsă.";
                break;
            case TEST_DRIVE:
                message = " Oferta ta pentru " + carName + " a trecut în TEST DRIVE.";
                break;
            default:
                message = " Statusul ofertei tale a fost actualizat.";
        }

        messagingTemplate.convertAndSend("/user/" + userId + "/notifications", message);

        return ResponseEntity.ok("Status actualizat și notificare trimisă.");
    }
    @PostMapping("/withdrawOffer/{id}")
    public ResponseEntity<?> withdrawOffer(@PathVariable Long id) {
        Optional<Offer> offer = offerService.getOfferById(id);
        if(offer.isPresent())
        {
            Offer offer1 = offerService.getOfferById(id).get();
            offer1.setStatus(OfferStatus.WITHDRAWN);
            offerService.updateOfferStatus(id, OfferStatus.WITHDRAWN);
            return ResponseEntity.ok("Oferta a fost retrasa");

        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }

    @GetMapping("/credibility/{userId}")
    public Map<String, Object> getCredibility(@PathVariable Long userId) {
        double score = offerService.getClientCredibilityScore(userId);
        String label;
        if (score >= 0.9) label = "Client de încredere";
        else if (score >= 0.7) label = "Client incert";
        else label = "Client neserios";

        Map<String, Object> result = new HashMap<>();
        result.put("score", score);
        result.put("label", label);
        return result;
    }
    @GetMapping("/byCar/{carId}")
    public ResponseEntity<List<OfferDTO>> getOffersByCar(@PathVariable Long carId) {
        return ResponseEntity.ok(offerService.getOffersByCarId(carId));
    }

    @GetMapping("/admin/offerStatus")
    public ResponseEntity<List<OfferStatusDTO>> getOfferStatusChart() {
        List<OfferStatusDTO> data = offerService.getOfferStatusCounts();
        return ResponseEntity.ok(data);
    }
    @GetMapping("/admin/topManagers")
    public ResponseEntity<List<TopManagerDTO>> getTopManagersChart() {
        return ResponseEntity.ok(offerService.getTopManagers());
    }
    @GetMapping("/admin/mostOffered")
    public ResponseEntity<List<MostOfferedCarDTO>> getMostOfferedCarsChart() {
        return ResponseEntity.ok(offerService.getMostOfferedCars());
    }

}
