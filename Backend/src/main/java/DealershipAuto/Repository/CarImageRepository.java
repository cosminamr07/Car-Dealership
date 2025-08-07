package DealershipAuto.Repository;

import DealershipAuto.Entity.CarImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CarImageRepository extends JpaRepository<CarImage, Long> {
    List<CarImage> findByCarIdOrderByPositionAsc(Long carId);
}
