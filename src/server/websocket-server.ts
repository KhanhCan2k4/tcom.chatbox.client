import { Server, Socket } from "socket.io";
import { v4 as uuidv4 } from "uuid";

const io = new Server(4000, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket: Socket) => {
  console.log("A user connected:", socket.id);

  socket.on("message", (data: { text: string; user: string }) => {
    const msg = {
      id: uuidv4(), // 👈 sinh id duy nhất
      text: data.text,
      user: data.user, // lấy từ client truyền
      sender: socket.id,
      createdAt: new Date().toISOString(), // thêm timestamp nếu muốn
    };

    console.log("Received message:", msg);
    io.emit("message", {
      id: uuidv4(),
      text: data.text,
      sender: socket.id, // quan trọng
    }); // broadcast ra cho mọi client
  });

  socket.on("handle_reaction", (data: { postId: string; name: string; userId: string }) => {
    io.emit("handle_reaction", data);
  });

  socket.on("add_reaction", (data: { postId: string; emoji: string; userId: string }) => {
    io.emit("add_reaction", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

console.log("WebSocket server running on ws://192.168.67.100:4000");
