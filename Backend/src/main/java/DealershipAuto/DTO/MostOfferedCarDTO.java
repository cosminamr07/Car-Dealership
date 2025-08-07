package DealershipAuto.DTO;

public class MostOfferedCarDTO {
    private Long carId;
    private String carName;
    private Long offerCount;

    public MostOfferedCarDTO(Long carId, String carName, Long offerCount) {
        this.carId = carId;
        this.carName = carName;
        this.offerCount = offerCount;
    }

    public Long getCarId() {
        return carId;
    }

    public String getCarName() {
        return carName;
    }

    public Long getOfferCount() {
        return offerCount;
    }
}
