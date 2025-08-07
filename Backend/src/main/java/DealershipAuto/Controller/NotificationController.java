package DealershipAuto.Controller;

import DealershipAuto.Entity.NotificationRequest;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final SimpMessagingTemplate messagingTemplate;

    public NotificationController(SimpMessagingTemplate messagingTemplate) {
        this.messagingTemplate = messagingTemplate;
    }

    @PostMapping("/send")
    public void sendNotification(@RequestBody NotificationRequest request) {
        messagingTemplate.convertAndSendToUser(
                request.getUserId().toString(),
                "/notifications",
                request.getMessage()
        );
    }

    @PostMapping("/broadcast")
    public void broadcast(@RequestBody String msg) {
        messagingTemplate.convertAndSend("/topic/notifications", msg);
    }
}
