package DealershipAuto.Service;

import DealershipAuto.Entity.Car;
import DealershipAuto.Repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

@Service
public class CarService {

    @Autowired
    private CarRepository carRepository;

    public Car insertCar(Car car)
    {

        System.out.println("Car added: "+car);
        return carRepository.save(car);

    }
    public List<Car> getAllCars(){
        return (List<Car>)carRepository.findAll();
    }

    public List<String> getAllMakes() {
        return StreamSupport.stream(carRepository.findAll().spliterator(), false)
                .map(Car::getMake)
                .filter(make -> make != null && !make.isEmpty())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }
    public List<String> getModelsByMake(String make) {
        return StreamSupport.stream(carRepository.findAll().spliterator(), false)
                .filter(car -> make.equalsIgnoreCase(car.getMake()))
                .map(Car::getModel)
                .filter(model -> model != null && !model.isEmpty())
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }
    public List<Car> getCarsByManagerId(Long managerId) {
        return carRepository.findByManagerId(managerId);
    }

    public Long deleteCar(Long id){
        carRepository.deleteById(id);
        return id;
    }
    public Optional<Car> getCarById(Long id){
        return carRepository.findById(id);
    }
    public Long updateCar(Car updatedCar)
    {
         carRepository.save(updatedCar);
         return updatedCar.getId();
    }

    public List<Car> getRecommendations(Long carId) {
        Car car = carRepository.findById(carId).orElseThrow();
        double priceMargin = car.getPrice() * 2.15; // ±15%
        int yearMargin = 2;

        return carRepository.findSimilarCars(carId, car.getPrice(), priceMargin, car.getYear(), yearMargin);
    }



}
