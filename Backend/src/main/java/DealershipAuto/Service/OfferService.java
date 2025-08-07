package DealershipAuto.Service;

import DealershipAuto.DTO.*;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.Offer;
import DealershipAuto.Entity.OfferStatus;
import DealershipAuto.Entity.TestDrive;
import DealershipAuto.Repository.CarRepository;
import DealershipAuto.Repository.OfferRepository;
import DealershipAuto.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.awt.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OfferService {
    @Autowired
    private OfferRepository offerRepository;
    @Autowired
    private CarRepository carRepository;

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private MLScoringService mlScoringService;

    public Offer createOffer(Offer offer) {
        offer.setStatus(OfferStatus.PENDING);
        Offer savedOffer = offerRepository.save(offer);

       // double score = calculateOfferScore(savedOffer.getId()); // acum are ID
        //savedOffer.setScore(score);

        return offerRepository.save(savedOffer);
    }
    public Offer updateOfferStatus(Long id, OfferStatus newStatus) {
        Offer offer = offerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Offer not found"));

        offer.setStatus(newStatus);
        return offerRepository.save(offer);
    }

    public  List<Offer> findOffersByIdUser(Long userId){
        List<Offer> offerList = new ArrayList<>();
        List<Offer> allOffers = (List<Offer>) offerRepository.findAll();
        for (Offer offer : allOffers) {
            if (offer.getIdUser() != null && offer.getIdUser().equals(userId)) {
                offerList.add(offer);
            }
        }
        return  offerList;
        }
    public List<Offer> getAllOffers() {
        return (List<Offer>) offerRepository.findAll();
    }

    public TestDrive saveTestDrive(TestDrive testDrive) {
    return null;
    }
    public Optional<Offer> getOfferById(Long id) {
        return offerRepository.findById(id);
    }

    public void deleteOffer(Long id) {
        offerRepository.deleteById(id);
    }
    public String getCarNameForOffer(Long offerId) {
        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Oferta nu a fost găsită"));

        Long carId = offer.getIdCar();
        Car car = carRepository.findById(carId)
                .orElseThrow(() -> new RuntimeException("Mașina nu a fost găsită"));

        return car.getMake() + " " + car.getModel();
    }

    public double calculateOfferScore(Long offerId) {
        Offer offer = offerRepository.findById(offerId).orElseThrow(() -> new RuntimeException("Oferta nu a fost găsită"));
        Car car = carRepository.findById(offer.getIdCar()) .orElseThrow(() -> new RuntimeException("Mașina nu a fost găsită"));
        int popularity  = offerRepository.countByIdCar(car.getId());
        double credibility =  getClientCredibilityScore(offer.getIdUser());
        OfferScoringRequest req = new OfferScoringRequest();
        req.moneyAmount = offer.getMoneyAmount();
        req.credibility = credibility;
        req.popularity = popularity;
        req.price = car.getPrice();
        return  mlScoringService.getPredictedScore(req);

    }
    public double getClientCredibilityScore(Long userId) {
        int accepted = offerRepository.countByIdUserAndStatus(userId, OfferStatus.ACCEPTED)
                + offerRepository.countByIdUserAndStatus(userId, OfferStatus.TEST_DRIVE);

        int withdrawn = offerRepository.countByIdUserAndStatus(userId, OfferStatus.WITHDRAWN);
        int rejected = offerRepository.countByIdUserAndStatus(userId, OfferStatus.REJECTED);
        double rawScore = accepted - withdrawn -  0.2 * rejected;;
        int totalScore = accepted + withdrawn + rejected;
        if (totalScore == 0) return 0.8;

        double ratio = rawScore / totalScore;
        return Math.max(0.2, Math.min(1.0, 0.5 + ratio));
    }
    public List<OfferStatusDTO> getOfferStatusCounts() {
        return offerRepository.countOffersByStatus();
    }
    public List<OfferDTO> getOffersByCarId(Long carId) {
        List<Offer> offers = offerRepository.findByIdCar(carId);
        System.out.println("oferte+"+offers.toString());
        List<OfferDTO> dtos = new ArrayList<>();

        for (Offer offer : offers) {
            OfferDTO dto = new OfferDTO();

            dto.setId(offer.getId());
            dto.setCarId(offer.getIdCar());
            dto.setUserId(offer.getIdUser());
            dto.setMoneyAmount(offer.getMoneyAmount());
          //  dto.setScore(offer.getScore());
            double scor = offer.getScore() != null ? offer.getScore() : 0.0;
            dto.setScore(scor);
                dto.setStatus(offer.getStatus());

            carRepository.findById(offer.getIdCar()).ifPresent(car -> {
                dto.setCarName(car.getMake() + " " + car.getModel());
                dto.setCarPrice(car.getPrice());
            });

            userRepository.findById(offer.getIdUser()).ifPresent(user -> {
                dto.setUserName(user.getName());
                dto.setCredibility(getClientCredibilityScore(user.getId()));
            });

              int popularity = offerRepository.countByIdCar(offer.getIdCar());
            dto.setPopularity(popularity);

            dtos.add(dto);
            System.out.println(dtos);
        }

        return dtos;
    }
    public List<TopManagerDTO> getTopManagers() {
        return offerRepository.getTopManagersByAcceptedOffers();
    }
    public List<MostOfferedCarDTO> getMostOfferedCars() {
        return offerRepository.getMostOfferedCars();
    }

}
