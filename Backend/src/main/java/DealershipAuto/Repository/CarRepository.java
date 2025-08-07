package DealershipAuto.Repository;

import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.User;
import org.apache.catalina.Engine;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CarRepository extends CrudRepository<Car, Long> {

    Car findByYear(int year);
    Car findByMake(String make);
    Car findByModel(String model);
    @Query("SELECT c FROM Car c WHERE c.id <> :carId AND ABS(c.price - :price) <= :priceMargin AND ABS(c.year - :year) <= :yearMargin")
    List<Car> findSimilarCars(@Param("carId") Long carId, @Param("price") double price, @Param("priceMargin") double priceMargin, @Param("year") int year, @Param("yearMargin") int yearMargin);
    List<Car> findByManagerId(Long managerId);

    List<Car> findByMakeAndModelAndYearAndPriceAndEngine(String make, String model, int year, double price, String engine);
    List<Car> findCarsByMake(String make);

}
