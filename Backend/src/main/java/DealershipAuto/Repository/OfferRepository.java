package DealershipAuto.Repository;

import DealershipAuto.DTO.MostOfferedCarDTO;
import DealershipAuto.DTO.OfferStatusDTO;
import DealershipAuto.DTO.TopManagerDTO;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.Offer;
import DealershipAuto.Entity.OfferStatus;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface OfferRepository extends CrudRepository<Offer, Long> {

    List<Offer> findOffersByIdUser(Long idUser);
    List<Offer> findByIdCar(Long carId);

    int countByIdCar(Long id);
    int countByIdUserAndStatus(Long userId, OfferStatus status);
    int countByIdUser(Long idUser);
    @Query("SELECT new DealershipAuto.DTO.OfferStatusDTO(o.status, COUNT(o)) FROM Offer o GROUP BY o.status")
    List<OfferStatusDTO> countOffersByStatus();


    @Query("""
  SELECT new DealershipAuto.DTO.TopManagerDTO(
    c.manager.id,
    c.manager.name,
    COUNT(o)
  )
  FROM Offer o
  JOIN Car c ON o.idCar = c.id
  WHERE o.status = 'ACCEPTED' OR o.status = 'TEST_DRIVE'
  GROUP BY c.manager.id, c.manager.name
  ORDER BY COUNT(o) DESC
""")
    List<TopManagerDTO> getTopManagersByAcceptedOffers();

    @Query("""
  SELECT new DealershipAuto.DTO.MostOfferedCarDTO(
    c.id,
    CONCAT(c.make, ' ', c.model),
    COUNT(o)
  )
  FROM Offer o
  JOIN Car c ON o.idCar = c.id
  GROUP BY c.id, c.make, c.model
  ORDER BY COUNT(o) DESC
""")
    List<MostOfferedCarDTO> getMostOfferedCars();


}
