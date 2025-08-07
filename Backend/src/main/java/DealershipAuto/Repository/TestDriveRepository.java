package DealershipAuto.Repository;

import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.Offer;
import DealershipAuto.Entity.TestDrive;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
@Repository
public interface TestDriveRepository extends CrudRepository<TestDrive, Long> {
    List<TestDrive> findAllByIdCar(Long carId);
    List<TestDrive> findByDate(LocalDate date);
    boolean existsByIdCarAndDateAndTime(Long idCar, LocalDate date, LocalTime time);

}
