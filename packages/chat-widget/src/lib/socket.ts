import { SOCKET_URL } from "@chat-widget/constants/end-points";
import { io } from "socket.io-client";

const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  withCredentials: true,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});

export const authenticateSocket = (token: string, xClientId: string) => {
  if (token && xClientId) {
    socket.emit("authentication", {
      authorization: token,
      xClientId,
    });
    console.log("Socket authentication sent");
  }
};

socket.on("reconnect", (attemptNumber) => {
  console.log("Reconnected after attempts:", attemptNumber);
});

socket.on("disconnect", (reason) => {
  console.log("Disconnected:", reason);
  if (reason === "io server disconnect") {
    socket.connect();
  }
});

socket.on("unauthorized", ({ message }) => {
  console.log("Socket unauthorized:", message);
});

socket.on("ping", () => {
  console.log("ping from socket server");
  socket.emit("pong", { timestamp: Date.now() });
});

export default socket;
