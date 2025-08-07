package DealershipAuto.Service;

import DealershipAuto.DTO.OfferScoringRequest;
import org.springframework.context.annotation.Bean;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class MLScoringService {

    private RestTemplate restTemplate = new RestTemplate() ;
    private final String flaskUrl = "http://localhost:5000/predict";

    public double getPredictedScore(OfferScoringRequest request) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<OfferScoringRequest> entity = new HttpEntity<>(request, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(flaskUrl, entity, Map.class);

        if (response.getStatusCode() == HttpStatus.OK && response.getBody() != null) {
            return ((Number) response.getBody().get("score")).doubleValue();
        } else {
            throw new RuntimeException("Eroare la scorul ML");
        }
    }
}