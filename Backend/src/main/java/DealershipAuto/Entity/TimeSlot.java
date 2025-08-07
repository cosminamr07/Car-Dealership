package DealershipAuto.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

import java.time.LocalTime;

public enum TimeSlot {
    SLOT_1(LocalTime.of(9, 0)),
    SLOT_2(LocalTime.of(11, 0)),
    SLOT_3(LocalTime.of(14, 0)),
    SLOT_4(LocalTime.of(16, 0));

    private final LocalTime startTime;
    @ManyToOne
    @JoinColumn(name = "test_drive_id")
    private TestDrive testDrive;
    TimeSlot(LocalTime startTime) {
        this.startTime = startTime;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public static LocalTime getByIndex(int index) {
        return TimeSlot.values()[index].getStartTime();
    }
}