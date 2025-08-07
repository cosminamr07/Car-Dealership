package DealershipAuto.DTO;

public class ManagerDTO {
    private Long id;
    private String name;

    public ManagerDTO(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
