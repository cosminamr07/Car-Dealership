package DealershipAuto.Controller;

import DealershipAuto.DTO.LoginDTO;
import DealershipAuto.DTO.ManagerDTO;
import DealershipAuto.Entity.User;
import DealershipAuto.Security.JwtUtil;
import DealershipAuto.Service.EmailService;
import DealershipAuto.Service.UserService;
import DealershipAuto.Service.VerificationService;
import jakarta.mail.MessagingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

//import
@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("User")

public class UserController {
    private final UserService userService;
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private VerificationService verificationService;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private EmailService emailService;

    @Autowired
    public UserController(UserService userService) {
        this.userService = userService;
    }
    @GetMapping("/GetAllUsers")
    public List<User> getAllUsers(){
        return userService.getAllUsers();
    }

    @PostMapping("/InsertUser")
    public ResponseEntity<Long> insertUser(@RequestBody User user){
        Long idUser = userService.insertUser(user);
        return new ResponseEntity<>(idUser, HttpStatus.CREATED);
    }

    @PostMapping("/UpdateUser")
    public ResponseEntity<Long> updateUser(@RequestBody User user){
        Long idUser = userService.updateUser(user);
        return new ResponseEntity<>(idUser, HttpStatus.OK);
    }
    @PostMapping("/DeleteUser")
    public Long deleteUser(@RequestBody User user){
        System.out.println("Logged user: " + user.getName());
        Long idUser = userService.deleteUser(user.getId());

        return idUser;
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginDTO loginRequest) {
        User user = userService.findByEmail(loginRequest.getEmail());
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
        if (user.getPassword().startsWith("$2a$")) { // bcrypt passwords încep cu "$2a$" sau "$2b$"
            if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
            }
        } else {
            if (!loginRequest.getPassword().equals(user.getPassword())) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
            }
        }
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole());
        Map<String, String> response = new HashMap<>();
        response.put("token", token);
        response.put("role", user.getRole());
        response.put("email", user.getEmail());
        response.put("name", user.getName());
        response.put("phone", user.getPhone());
        response.put("address", user.getAddress());
        response.put("userId", String.valueOf(user.getId()));
        System.out.println(response);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/getAllManagers")
    public ResponseEntity<List<ManagerDTO>> getAllManagers() {
        return ResponseEntity.ok(userService.getAllManagers());
    }


    @PostMapping("/send-verification-code")
    public ResponseEntity<String> sendCode(@RequestBody Map<String, String> request) {
        String email = request.get("email");

        if (userService.emailExists(email)) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Email deja folosit!");
        }

        String code = verificationService.generateCode(email);
        try {
            emailService.sendVerificationEmail(email, code);
            return ResponseEntity.ok("Cod trimis!");
        } catch (MessagingException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Eroare la trimiterea emailului.");
        }
    }

    @PostMapping("/verify-code")
    public Map<String, Boolean> verifyCode(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String code = request.get("code");
        boolean verified = verificationService.verifyCode(email, code);
        return Map.of("verified", verified);
    }



}


