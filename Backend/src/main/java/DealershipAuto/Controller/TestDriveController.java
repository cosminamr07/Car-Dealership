package DealershipAuto.Controller;
import DealershipAuto.DTO.OfferDTO;
import DealershipAuto.Entity.TimeSlot;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;

import DealershipAuto.DTO.TestDriveDTO;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.TestDrive;
import DealershipAuto.Entity.User;
import DealershipAuto.Service.CarService;
import DealershipAuto.Service.TestDriveService;
import DealershipAuto.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("TestDrive")
public class TestDriveController {

    @Autowired
    private TestDriveService testDriveService;

    @Autowired
    private UserService userService;

    @Autowired
    private CarService carService;

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @PostMapping("/create")
    public ResponseEntity<?> createTestDrive(@RequestBody TestDriveDTO dto) {
        System.out.println("  [TESTDRIVE REQUEST]");
        System.out.println("├─ Mașină: " + dto.getIdCar());
        System.out.println("├─ Utilizator: " + dto.getIdUser());
        System.out.println("├─ Dată: " + dto.getDate());
        System.out.println("├─ Slot: " + dto.getSlotIndex());
        System.out.println("└─ Location: " + dto.getLocation());

        String result = testDriveService.saveTestDrive(dto);
        if (result.equals("invalid")) {
            System.out.println("Slot invalid cu index in afara limitelor (0-3)");
            return ResponseEntity.badRequest().body("Slot invalid.");
        } else if (result.equals("taken")) {
            System.out.println("Slotul este deja rezervat pentru data respectivă");
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Slot ocupat deja.");
        }
        Optional<Car> carOpt = carService.getCarById(dto.getIdCar());
        if (carOpt.isPresent()) {
            Car car = carOpt.get();
            Long managerId = car.getManager().getId();
            String carName = car.getMake() + " " + car.getModel();
            String msg = " Test drive rezervat pentru " + carName + " la data de " +
                    dto.getDate() + " ora " + TimeSlot.getByIndex(dto.getSlotIndex());

            messagingTemplate.convertAndSend("/user/" + managerId + "/notifications", msg);
        }
        return ResponseEntity.ok("Test drive rezervat cu succes!");
    }

    @GetMapping("/availableSlots")
    public List<Integer> getAvailableSlots(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        return testDriveService.getAvailableSlots(date);
    }

    @GetMapping("/all")
    public List<TestDriveDTO> getAllTestDrives() {
        List<TestDrive> drives = testDriveService.getAll();

        return drives.stream().map(td -> {
            TestDriveDTO dto = new TestDriveDTO();
            dto.setId(td.getId());
            dto.setStatus(td.getStatus());

            dto.setIdUser(td.getIdUser());
            dto.setIdCar(td.getIdCar());
            dto.setDate(td.getDate());
            dto.setTime(td.getTime());
            dto.setSlotIndex(td.getSlotIndex());
            dto.setLocation(td.getLocation());

            Optional<User> userOpt = Optional.ofNullable(userService.getUserById(td.getIdUser()));
            userOpt.ifPresent(user -> dto.setUserName(user.getName()));

            carService.getCarById(td.getIdCar()).ifPresent(car ->
                    dto.setCarName(car.getMake() + " " + car.getModel())
            );

            return dto;
        }).toList();
    }

    @PostMapping("/license/check")
    public ResponseEntity<?> checkLicense(@RequestParam("file") MultipartFile file) {
        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);
            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("file", new MultipartInputStreamFileResource(file.getInputStream(), file.getOriginalFilename()));
            HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
            RestTemplate restTemplate = new RestTemplate();
            String fastapiUrl = "http://localhost:5000/license/check";
            ResponseEntity<String> response = restTemplate.postForEntity(fastapiUrl, requestEntity, String.class);
            return ResponseEntity.ok(response.getBody());} catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Eroare " + e.getMessage());
        }
    }

    @GetMapping("/byCar/{carId}")
    public List<TestDriveDTO> getTestDriveDTOByCar(@PathVariable Long carId) {
        List<TestDrive> drives = testDriveService.getTestDrivesByCarId(carId);

        return drives.stream().map(td -> {
            TestDriveDTO dto = new TestDriveDTO();
            dto.setId(td.getId());
            dto.setStatus(td.getStatus());
            dto.setIdUser(td.getIdUser());
            dto.setIdCar(td.getIdCar());
            dto.setDate(td.getDate());
            dto.setTime(td.getTime());
            dto.setSlotIndex(td.getSlotIndex());
            dto.setLocation(td.getLocation());

            Optional<User> userOpt = Optional.ofNullable(userService.getUserById(td.getIdUser()));
            userOpt.ifPresent(user -> dto.setUserName(user.getName()));

            carService.getCarById(td.getIdCar()).ifPresent(car ->
                    dto.setCarName(car.getMake() + " " + car.getModel())
            );
            System.out.println("mataa"+dto.getId());
            return dto;
        }).toList();
    }



    @PostMapping("/{id}/update-status")
    public ResponseEntity<?> updateTestDriveStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        testDriveService.updateTestDriveStatus(id, status);
        return ResponseEntity.ok().build();
    }

}
