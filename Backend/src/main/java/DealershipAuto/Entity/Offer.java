package DealershipAuto.Entity;

import jakarta.persistence.*;

@Entity
@Table(name="offer")
public class Offer {
    @Id
    @GeneratedValue(strategy= GenerationType.AUTO)
    private Long id;

    @Override
    public String toString() {
        return "Offer{" +
                "id=" + id +
                ", idCar=" + idCar +
                ", idUser=" + idUser +
                ", status=" + status +
                ", moneyAmount=" + moneyAmount +
                ", score=" + score +
                '}';
    }

    private Long idCar;
    private Long idUser;
    @Enumerated(EnumType.STRING)
    private OfferStatus status;
    private Long moneyAmount;
    private Double score;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Double getScore() {
        return score;
    }

    public void setScore(Double score) {
        this.score = score;
    }

    public Long getIdCar() {
        return idCar;
    }

    public void setIdCar(Long idCar) {
        this.idCar = idCar;
    }

    public Long getIdUser() {
        return idUser;
    }

    public void setIdUser(Long idUser) {
        this.idUser = idUser;
    }

    public Long getMoneyAmount() {
        return moneyAmount;
    }

    public void setMoneyAmount(Long moneyAmount) {
        this.moneyAmount = moneyAmount;
    }

    public OfferStatus getStatus() {
        return status;
    }

    public void setStatus(OfferStatus status) {
        this.status = status;
    }
}
