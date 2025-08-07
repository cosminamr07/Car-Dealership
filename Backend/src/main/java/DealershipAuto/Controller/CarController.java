package DealershipAuto.Controller;

import DealershipAuto.DTO.CarDTO;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.CarImage;
import DealershipAuto.Entity.ServiceHistory;
import DealershipAuto.Entity.User;
import DealershipAuto.Service.CarService;
import DealershipAuto.Service.ServiceHistoryService;
import DealershipAuto.Service.UserService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.TypedQuery;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "http://localhost:3000")

@RequestMapping("Car")
public class CarController {
    private final CarService carService;
    private final UserService userService;
    @PersistenceContext
    private EntityManager entityManager;
    @Autowired
    private ServiceHistoryService historyService;


    @Autowired
    public CarController(CarService carService, UserService userService) {
        this.carService = carService;
        this.userService = userService;
    }

    @GetMapping("/GetAllCars")
    public List<Car> getAllCars()
    {
    return carService.getAllCars();
    }

    @GetMapping("/GetAllMakes")
    public List<String> GetAllMakes()
    {
        return carService.getAllMakes();
    }
    @GetMapping("/GetByMake")
    public List<String> getModelsByMake(@RequestParam String make)
    {
        return carService.getModelsByMake(make);
    }
    @PostMapping("/InsertCar")
    public ResponseEntity<Car> addCar(@RequestBody CarDTO dto) {
        User manager = userService.getUserById(dto.getManagerId());
        Car car = new Car();
        car.setMake(dto.getMake()); car.setModel(dto.getModel()); car.setYear(dto.getYear());
        car.setColor(dto.getColor()); car.setEngine(dto.getEngine()); car.setPrice(dto.getPrice());
        car.setBodyType(dto.getBodyType()); car.setFuelType(dto.getFuelType()); car.setKilometers(dto.getKilometers());
        car.setSketchfabUrl(dto.getSketchfabUrl()); car.setManager(manager); car.setHorsepower(dto.getHorsePower());
        car.setTransmission(dto.getTransmission());
        Car saved = carService.insertCar(car);
        return ResponseEntity.ok(saved);     }

    @PostMapping("/UpdateCar")
    public ResponseEntity<Long> updateCar(@RequestBody Car car){
        Long idCar = carService.updateCar(car);
        return new ResponseEntity<>(idCar, HttpStatus.CREATED);
    }
    @PostMapping("/DeleteCar")
    public Long deleteCar(@RequestBody Car car){
        Long idUser = carService.deleteCar(car.getId());

        return idUser;
    }
    @GetMapping("/SearchCars")
    public ResponseEntity<List<Car>> searchCars(
            @RequestParam(name = "make", required = false) String make,
            @RequestParam(name = "model", required = false) String model,
            @RequestParam(name = "year", required = false) Integer year,
            @RequestParam(name = "engine", required = false) String engine,
            @RequestParam(name = "minPrice", required = false) Float minPrice,
            @RequestParam(name = "maxPrice", required = false) Float maxPrice,
            @RequestParam(name = "color", required = false) String color,
            @RequestParam(name = "minKm", required = false) Integer minKm,
            @RequestParam(name = "maxKm", required = false) Integer maxKm,
            @RequestParam(name = "bodyType", required = false) String bodyType,
            @RequestParam(name = "fuelType", required = false) String fuelType,
            @RequestParam(name = "transmission", required = false) String transmission,
            @RequestParam(name = "horsepower", required = false) Integer horsepower


    ) {
        String queryString = "SELECT m FROM Car m WHERE 1=1";

        if (make != null)      queryString += " AND m.make = :make";
        if (model != null)     queryString += " AND m.model = :model";
        if (year != null)      queryString += " AND m.year = :year";
        if (engine != null)    queryString += " AND m.engine = :engine";
        if (minPrice != null)  queryString += " AND m.price >= :minPrice";
        if (maxPrice != null)  queryString += " AND m.price <= :maxPrice";
        if (color != null)     queryString += " AND m.color = :color";
        if (minKm != null)     queryString += " AND m.kilometers >= :minKm";
        if (maxKm != null)     queryString += " AND m.kilometers <= :maxKm";
        if (bodyType != null)  queryString += " AND LOWER(m.bodyType) = LOWER(:bodyType)";
        if (fuelType != null)  queryString += " AND LOWER(m.fuelType) = LOWER(:fuelType)";
        if(transmission!=null) queryString += " AND LOWER(m.transmission) = LOWER(:transmission)";
        if(horsepower!=null)   queryString+=  " AND m.horsepower <= :horsepower";
        TypedQuery<Car> query = entityManager.createQuery(queryString, Car.class);

        if (make != null)      query.setParameter("make", make);
        if (model != null)     query.setParameter("model", model);
        if (year != null)      query.setParameter("year", year);
        if (engine != null)    query.setParameter("engine", engine);
        if (minPrice != null)  query.setParameter("minPrice", minPrice);
        if (maxPrice != null)  query.setParameter("maxPrice", maxPrice);
        if (color != null)     query.setParameter("color", color);
        if (minKm != null)     query.setParameter("minKm", minKm);
        if (maxKm != null)     query.setParameter("maxKm", maxKm);
        if (bodyType != null)  query.setParameter("bodyType", bodyType);
        if (fuelType != null)  query.setParameter("fuelType", fuelType);
        if(transmission!=null) query.setParameter("transmission", transmission);
        if(horsepower!=null) query.setParameter("horsepower", horsepower);
        List<Car> carList = query.getResultList();

        System.out.println("\n Rezultate căutare mașini:");
        carList.forEach(car -> {
            System.out.println(
                    "ID: " + car.getId() +
                            " | Marca: " + car.getMake() +
                            " | Model: " + car.getModel() +
                            " | An: " + car.getYear() +
                            " | Caroserie: " + (car.getBodyType() != null ? car.getBodyType() : "—") +
                            " | Combustibil: " + (car.getFuelType() != null ? car.getFuelType() : "—") +
                            " | Preț: " + car.getPrice() + "€" +
                            " | Km: " + car.getKilometers()
            );
        });


        return ResponseEntity.ok(carList);
    }


    @GetMapping("/GetCarById/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Long id) {
        return carService.getCarById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @GetMapping("firstImage/{carId}")
    public ResponseEntity<String> getMainImage(@PathVariable Long carId) {
        Optional<Car> carOpt = carService.getCarById(carId);

        if (carOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Car car = carOpt.get();

        List<CarImage> images = car.getImages();

        if (images == null || images.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        images.sort(Comparator.comparingInt(CarImage::getPosition));
        String imageUrl = images.get(0).getUrl();

        return ResponseEntity.ok(imageUrl);
    }
    @GetMapping("/manager/{managerId}")
    public ResponseEntity<List<Car>> getCarsByManager(@PathVariable Long managerId) {
        List<Car> cars = carService.getCarsByManagerId(managerId);
        if (cars.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(cars);
    }


    @PostMapping("/{carId}/history")
    public ResponseEntity<ServiceHistory> addServiceHistory(
            @PathVariable Long carId,
            @RequestBody ServiceHistory historyEntry
    ) {

        ServiceHistory saved = historyService.addHistory(
                carId,
                historyEntry.getDate(),
                historyEntry.getDescription()
        );
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/{carId}/history")
    public ResponseEntity<List<ServiceHistory>> getServiceHistory(@PathVariable Long carId) {

        List<ServiceHistory> history = historyService.getHistoryForCar(carId);
        return ResponseEntity.ok(history);
    }

}

