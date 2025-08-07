package DealershipAuto.Service;
import org.springframework.stereotype.Service;
import java.util.concurrent.ConcurrentHashMap;
import java.util.Random;

@Service
public class VerificationService {
    private final ConcurrentHashMap<String, String> codes = new ConcurrentHashMap<>();
    private final Random random = new Random();

    public String generateCode(String email) {
        String code = String.format("%06d", random.nextInt(999999));
        codes.put(email, code);
        return code;
    }

    public boolean verifyCode(String email, String inputCode) {
        String correctCode = codes.get(email);
        return correctCode != null && correctCode.equals(inputCode);
    }
}