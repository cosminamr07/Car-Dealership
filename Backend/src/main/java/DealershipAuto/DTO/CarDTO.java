package DealershipAuto.DTO;

public class CarDTO {

    private String make;
    private String model;
    private int year;
    private String color;
    private String engine;
    private Float price;
    private String sketchfabUrl;
    private Long managerId;
    private String bodyType;
    private String fuelType;
    private int kilometers;
    private String transmission;
    private Integer horsepower;

    public String getTransmission() {
        return transmission;
    }

    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }

    public Integer getHorsePower() {
        return horsepower;
    }

    public void setHorsePower(Integer horsePower) {
        this.horsepower = horsePower;
    }

    public String getBodyType() {
        return bodyType;
    }

    public void setBodyType(String bodyType) {
        this.bodyType = bodyType;
    }

    public String getFuelType() {
        return fuelType;
    }

    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }

    public int getKilometers() {
        return kilometers;
    }

    public void setKilometers(int kilometers) {
        this.kilometers = kilometers;
    }

    public String getMake() {
        return make;
    }

    public void setMake(String make) {
        this.make = make;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }

    public int getYear() {
        return year;
    }

    public void setYear(int year) {
        this.year = year;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public String getEngine() {
        return engine;
    }

    public void setEngine(String engine) {
        this.engine = engine;
    }

    public Float getPrice() {
        return price;
    }

    public void setPrice(Float price) {
        this.price = price;
    }

    public String getSketchfabUrl() {
        return sketchfabUrl;
    }

    public void setSketchfabUrl(String sketchfabUrl) {
        this.sketchfabUrl = sketchfabUrl;
    }

    public Long getManagerId() {
        return managerId;
    }

    public void setManagerId(Long managerId) {
        this.managerId = managerId;
    }
}
