package DealershipAuto.DTO;


public class TopManagerDTO {
    private Long managerId;
    private String managerName;
    private Long acceptedOffers;

    public TopManagerDTO(Long managerId, String managerName, Long acceptedOffers) {
        this.managerId = managerId;
        this.managerName = managerName;
        this.acceptedOffers = acceptedOffers;
    }

    public Long getManagerId() {
        return managerId;
    }

    public String getManagerName() {
        return managerName;
    }

    public Long getAcceptedOffers() {
        return acceptedOffers;
    }
}
