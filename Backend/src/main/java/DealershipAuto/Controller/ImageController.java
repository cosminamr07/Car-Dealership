package DealershipAuto.Controller;

import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.CarImage;
import DealershipAuto.Repository.CarImageRepository;
import DealershipAuto.Service.CarService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@CrossOrigin(origins = "http://localhost:3000")

@RestController
@RequestMapping("/images")
public class ImageController {

    private final CarService carService;
    private final CarImageRepository carImageRepository;
    public ImageController(CarService carService, CarImageRepository carImageRepository) {
        this.carService = carService;
        this.carImageRepository = carImageRepository;
    }
    private static final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";
    @PostMapping("/{carId}/uploadImages")
    public ResponseEntity<?> uploadImages(@PathVariable Long carId,
                                          @RequestParam("files") MultipartFile[] files) throws IOException {

        Car car = carService.getCarById(carId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Car not found"));
        String folderName = car.getMake() + car.getModel() + car.getYear();
        folderName = folderName.replaceAll("\\s+", "");
        Path carFolder = Paths.get(UPLOAD_DIR + folderName);
        if (!Files.exists(carFolder)) {
            Files.createDirectories(carFolder);
        }
        List<CarImage> imageList = new ArrayList<>();
        int position = 0;
        for (MultipartFile file : files) {
            String originalFilename = file.getOriginalFilename();
            Path destinationFile = carFolder.resolve(originalFilename);

            Files.copy(file.getInputStream(), destinationFile, StandardCopyOption.REPLACE_EXISTING);

            CarImage image = new CarImage();
            image.setCar(car);
            image.setPosition(position++);
            image.setUrl("/uploads/" + folderName + "/" + originalFilename);
            imageList.add(image);
        }

        carImageRepository.saveAll(imageList);

        return ResponseEntity.ok("Images uploaded successfully.");
    }
}