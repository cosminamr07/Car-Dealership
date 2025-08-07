package DealershipAuto.Service;

import DealershipAuto.DTO.TestDriveDTO;
import DealershipAuto.Entity.TestDrive;
import DealershipAuto.Entity.TimeSlot;
import DealershipAuto.Repository.TestDriveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class TestDriveService {

    @Autowired
    private TestDriveRepository testDriveRepository;

    public TestDrive saveTestDrive(TestDrive testDrive) {
        return testDriveRepository.save(testDrive);
    }

    public List<TestDrive> getAll() {
        return (List<TestDrive>) testDriveRepository.findAll();
    }
    public List<TestDrive> getTestDrivesByCarId(Long id) {
        return testDriveRepository.findAllByIdCar(id);
    }
    private int mapTimeToSlotIndex(LocalTime time) {
        if (time.equals(LocalTime.of(9, 0))) return 0;
        if (time.equals(LocalTime.of(10, 0))) return 1;
        if (time.equals(LocalTime.of(11, 0))) return 2;
        if (time.equals(LocalTime.of(12, 0))) return 3;
        return -1;
    }
    public List<Integer> getAvailableSlots(LocalDate date) {

        List<TestDrive> reserved = testDriveRepository.findByDate(date);

        Set<Integer> takenSlots = reserved.stream()
                .map(td -> mapTimeToSlotIndex(td.getTime()))
                .filter(slot -> slot >= 0)
                .collect(Collectors.toSet());

        List<Integer> available = new ArrayList<>();
        for (int i = 0; i < 4; i++) {
            if (!takenSlots.contains(i)) {
                available.add(i);
            }
        }

        System.out.println("Sloturi libere: " + available);
        return available;
    }


    private LocalTime mapSlotIndexToTime(int slotIndex) {
        return switch (slotIndex) {
            case 0 -> LocalTime.of(9, 0);
            case 1 -> LocalTime.of(10, 0);
            case 2 -> LocalTime.of(11, 0);
            case 3 -> LocalTime.of(12, 0);
            default -> throw new IllegalArgumentException("Slot invalid: " + slotIndex);
        };
    }

    public String saveTestDrive(TestDriveDTO dto) {
        if (dto.getSlotIndex() == null || dto.getSlotIndex() < 0 || dto.getSlotIndex() > 3) {
            return "invalid";
        }

        LocalTime time = mapSlotIndexToTime(dto.getSlotIndex());

        boolean exists = testDriveRepository.existsByIdCarAndDateAndTime(dto.getIdCar(), dto.getDate(), time);
        if (exists) {
            return "taken";
        }

        TestDrive testDrive = new TestDrive();
        testDrive.setIdCar(dto.getIdCar());
        testDrive.setIdUser(dto.getIdUser());
        testDrive.setDate(dto.getDate());
        testDrive.setTime(time);
        testDrive.setStatus("Pending");

        if (dto.getLocation() != null) {
            testDrive.setLocation(dto.getLocation());
        }

        testDriveRepository.save(testDrive);
        return "ok";
    }

    public void updateTestDriveStatus(Long id, String newStatus) {
        TestDrive td = testDriveRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("TestDrive not found"));
        td.setStatus(newStatus);
        testDriveRepository.save(td);
    }


}
