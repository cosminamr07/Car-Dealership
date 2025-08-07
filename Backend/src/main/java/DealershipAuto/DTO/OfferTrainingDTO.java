package DealershipAuto.DTO;


public class OfferTrainingDTO {
    public int moneyAmount;
    public double price;
    public int popularity;
    public double credibility;
    public double score;

    public OfferTrainingDTO(int moneyAmount, double price, int popularity, double credibility, double score) {
        this.moneyAmount = moneyAmount;
        this.price = price;
        this.popularity = popularity;
        this.credibility = credibility;
        this.score = score;
    }
}
