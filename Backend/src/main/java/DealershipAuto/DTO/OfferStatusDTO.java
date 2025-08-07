package DealershipAuto.DTO;

import DealershipAuto.Entity.OfferStatus;

public class OfferStatusDTO {
    private String status;
    private Long count;

    public OfferStatusDTO(OfferStatus status, Long count) {
        this.status = status.name();
        this.count = count;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Long getCount() {
        return count;
    }

    public void setCount(Long count) {
        this.count = count;
    }}
