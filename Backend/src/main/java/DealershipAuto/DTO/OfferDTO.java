package DealershipAuto.DTO;


import DealershipAuto.Entity.OfferStatus;

public class OfferDTO {
    @Override
    public String toString() {
        return "OfferDTO{" +
                "id=" + id +
                ", userName='" + userName + '\'' +
                ", userId=" + userId +
                ", carName='" + carName + '\'' +
                ", carId=" + carId +
                ", moneyAmount=" + moneyAmount +
                ", carPrice=" + carPrice +
                ", carImageUrl='" + carImageUrl + '\'' +
                ", status=" + status +
                ", score=" + score +
                ", popularity=" + popularity +
                ", credibility=" + credibility +
                '}';
    }

    private Long id;
    private String userName;
    private Long userId;
    private String carName;
    private Long carId;
    private Long moneyAmount;
    private Float carPrice;
    private String carImageUrl;
private OfferStatus status;
    private double score;
    private int popularity;
    private double credibility;

    public int getPopularity() {
        return popularity;
    }

    public void setPopularity(int popularity) {
        this.popularity = popularity;
    }

    public double getCredibility() {
        return credibility;
    }

    public void setCredibility(double credibility) {
        this.credibility = credibility;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public OfferStatus getStatus() {
        return status;
    }

    public void setStatus(OfferStatus status) {
        this.status = status;
    }

    public Float getCarPrice() {
        return carPrice;
    }

    public void setCarPrice(Float carPrice) {
        this.carPrice = carPrice;
    }

    public String getCarImageUrl() {
        return carImageUrl;
    }

    public void setCarImageUrl(String carImageUrl) {
        this.carImageUrl = carImageUrl;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String clientName) {
        this.userName = clientName;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long clientId) {
        this.userId = clientId;
    }

    public String getCarName() {
        return carName;
    }

    public void setCarName(String carName) {
        this.carName = carName;
    }

    public Long getCarId() {
        return carId;
    }

    public void setCarId(Long carId) {
        this.carId = carId;
    }

    public Long getMoneyAmount() {
        return moneyAmount;
    }

    public void setMoneyAmount(Long moneyAmount) {
        this.moneyAmount = moneyAmount;
    }
}
