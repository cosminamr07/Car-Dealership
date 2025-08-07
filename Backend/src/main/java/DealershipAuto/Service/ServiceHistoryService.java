package DealershipAuto.Service;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.ServiceHistory;
import DealershipAuto.Repository.ServiceHistoryRepository;
import DealershipAuto.Repository.UserRepository;
import jakarta.persistence.EntityManager;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.awt.*;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
public class ServiceHistoryService {

    @Autowired
    private ServiceHistoryRepository historyRepo;

    @Autowired
    private EntityManager em;

    public List<ServiceHistory> getHistoryForCar(Long carId) {
        return historyRepo.findByCarIdOrderByDateDesc(carId);
    }

    public ServiceHistory addHistory(Long carId, LocalDate date, String description) {
        Car carRef = em.getReference(Car.class, carId);
        ServiceHistory sh = new ServiceHistory();
        sh.setCar(carRef);
        sh.setDate(date);
        sh.setDescription(description);
        return historyRepo.save(sh);
    }
}