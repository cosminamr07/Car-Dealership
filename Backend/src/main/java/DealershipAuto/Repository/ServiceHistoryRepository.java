package DealershipAuto.Repository;

import DealershipAuto.Entity.ServiceHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceHistoryRepository extends JpaRepository<ServiceHistory, Long> {
    List<ServiceHistory> findByCarIdOrderByDateDesc(Long carId);
}