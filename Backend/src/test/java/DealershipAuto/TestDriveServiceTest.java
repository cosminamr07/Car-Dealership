package DealershipAuto;

import DealershipAuto.Controller.TestDriveController;
import DealershipAuto.DTO.OfferScoringRequest;
import DealershipAuto.Entity.Car;
import DealershipAuto.Entity.Offer;
import DealershipAuto.Entity.OfferStatus;
import DealershipAuto.Entity.TestDrive;
import DealershipAuto.Repository.CarRepository;
import DealershipAuto.Repository.OfferRepository;
import DealershipAuto.Repository.TestDriveRepository;
import DealershipAuto.Repository.UserRepository;
import DealershipAuto.Service.MLScoringService;
import DealershipAuto.Service.OfferService;
import DealershipAuto.Service.TestDriveService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import static org.mockito.Mockito.any;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class TestDriveServiceTest {

    @Mock
    private CarRepository carRepository;

    @Mock
    private OfferRepository offerRepository;

    @Mock
    private UserRepository userRepository;
    @Mock
    TestDriveRepository testDriveRepository;

    @Mock
    private MLScoringService mlScoringService;
    @InjectMocks
    TestDriveService testDriveService;

    @InjectMocks
    private OfferService offerService;
    @BeforeEach
    void init() {
        System.out.println("Pornesc un test...");
    }
//
//
@Test
void testSomeSlotsReserved_returnsCorrectly() {
    Long carId = 502L;
    LocalDate date = LocalDate.of(2025, 7, 7);

    // Sloturi rezervate simulate
    List<TestDrive> reserved = List.of(
            new TestDrive(carId, date, 1),
            new TestDrive(carId, date, 3)
    );

    when(testDriveRepository.findByIdCarAndDate(carId, date)).thenReturn(reserved);

    // Apelul metodei care generează sloturile disponibile
    List<Integer> available = testDriveService.getAvailableSlots(carId, date);

    // Afișări explicite în consolă
    System.out.println("      SIMULARE TEST DRIVE ");
    System.out.println("Data: " + date);
    System.out.println("Mașină ID: " + carId);

    List<Integer> reservedSlots = reserved.stream()
            .map(TestDrive::getSlotIndex)
            .toList();
    System.out.println("Sloturi ocupate: " + reservedSlots);
    System.out.println("Sloturi disponibile: " + available);

    // Verificare
    assertEquals(List.of(0, 2), available);
}

//@Test
//void testCalculateOfferScore_returnsCorrectScore() {
//    Long offerId = 1L;
//    Long userId = 10L;
//    Long carId = 50L;
//        Offer offer = new Offer();
//        offer.setId(offerId);
//        offer.setIdUser(userId);
//        offer.setIdCar(carId);
//        offer.setMoneyAmount((long) 18000F);
//        Car car = new Car();
//        car.setId(carId);
//        car.setPrice(20000.0F);
//
//        when(offerRepository.findById(offerId)).thenReturn(Optional.of(offer));
//        when(carRepository.findById(carId)).thenReturn(Optional.of(car));
//        when(offerRepository.countByIdCar(carId)).thenReturn(3); // popularitate
//        when(offerRepository.countByIdUserAndStatus(userId, OfferStatus.ACCEPTED)).thenReturn(2);
//        when(offerRepository.countByIdUserAndStatus(userId, OfferStatus.TEST_DRIVE)).thenReturn(1);
//        when(offerRepository.countByIdUserAndStatus(userId, OfferStatus.WITHDRAWN)).thenReturn(1);
//        when(offerRepository.countByIdUserAndStatus(userId, OfferStatus.REJECTED)).thenReturn(1);
//        when(mlScoringService.getPredictedScore(any(OfferScoringRequest.class))).thenReturn(0.87);
//        double result = offerService.calculateOfferScore(offerId);
//    System.out.println("Scor calculat: " + result);
//    if(result >0.75)
//    System.out.println("Oferta ar trebui acceptata");
//        assertEquals(0.87, result);
//    }

//    @Test
//    void testUpdateOfferStatus_changesStatusCorrectly_shouldFail() {
//        Long offerId = 5L;
//        Offer offer = new Offer();
//        offer.setId(offerId);
//        offer.setStatus(OfferStatus.PENDING);
//
//        when(offerRepository.findById(offerId)).thenReturn(Optional.of(offer));
//        when(offerRepository.save(any())).thenAnswer(i -> i.getArgument(0));
//
//        Offer rezultat = offerService.updateOfferStatus(offerId, OfferStatus.ACCEPTED);
//        System.out.println("Status actualizat: " + rezultat.getStatus());
//
//        assertEquals(OfferStatus.REJECTED, rezultat.getStatus());
//    }


}