package DealershipAuto.Service;

import DealershipAuto.DTO.ManagerDTO;
import DealershipAuto.Entity.User;
import DealershipAuto.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    private final PasswordEncoder passwordEncoder;

    public UserService(PasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }
    @Autowired
    private UserRepository userRepository;

    public Long insertUser(User user) {
        String hashedPassword = passwordEncoder.encode(user.getPassword());
        user.setPassword(hashedPassword);
        userRepository.save(user);
        System.out.println("User added: " + user);
        return user.getId();
    }

    public Optional<User> findUserById(Long id) {
        return userRepository.findById(id);
    }

    public List<User> getAllUsers() {
        return (List<User>) userRepository.findAll();
    }

    public Long updateUser(User user) {
        User existingUser = userRepository.findById(user.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        existingUser.setName(user.getName());
        existingUser.setEmail(user.getEmail());
        existingUser.setPhone(user.getPhone());
        existingUser.setAddress(user.getAddress());

        userRepository.save(existingUser);
        return existingUser.getId();
    }
    public User getUserById(Long id) {
        Optional<User> user = userRepository.findById(id);
            return user.orElse(null);
    }
    public boolean emailExists(String email) {
        return userRepository.existsByEmail(email);
    }
    public List<ManagerDTO> getAllManagers() {
        List<User> managers = userRepository.findByRole("MANAGER");

        return managers.stream()
                .map(user -> new ManagerDTO(user.getId(), user.getName()))
                .toList();
    }
    public Long deleteUser(Long id) {
        userRepository.deleteById(id);
        return id;
    }

        public User findByEmail(String email) {
            return userRepository.findByEmail(email);
        }
}
