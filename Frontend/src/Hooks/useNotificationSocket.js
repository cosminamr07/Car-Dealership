import { useEffect } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";
export const useNotificationSocket = (onMessage) => {
  useEffect(() => {
    const socket = new SockJS("http://localhost:8080/ws");
    const client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      onConnect: () => {
        console.log("🔌 Conectat la WebSocket");

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const userId = userInfo?.userId;
          console.log("User ID:", userId);
        if (userId) {
            client.subscribe(`/user/${userId}/notifications`, (msg) => {
                  console.log("Notificare:", msg.body);
            onMessage(msg.body);
          });
        }

       
      },
      onStompError: (frame) => {
        console.error(" STOMP error:", frame.headers["message"]);
      },
    });

    client.activate();

    return () => {
      client.deactivate();
    };
  }, [onMessage]);
};
