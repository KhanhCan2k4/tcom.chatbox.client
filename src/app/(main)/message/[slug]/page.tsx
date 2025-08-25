"use client";
import { use, useEffect, useState } from "react";
import { io } from "socket.io-client";

interface Message {
  id: string;
  user: string;
  text: string;
  sender: string;
}

export default function ChatDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [socket, setSocket] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [myId, setMyId] = useState("");

  useEffect(() => {
    const s = io("http://192.168.1.23:4000");
    setSocket(s);

    s.on("connect", () => {
      console.log("Connected to socket:", s.id);
      setMyId(s.id ?? "");
    });

    s.on("message", (msg: Message) => {
      console.log(msg);

      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      s.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim() || !socket) return;
    socket.emit("message", { text: input });
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex flex-col h-full">
      <header className="border-b p-3 font-bold bg-white">Chat with {slug}</header>
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-50">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-xs px-3 py-2 rounded-lg ${
              m.sender === myId
                ? "self-end bg-blue-500 text-white ml-auto"
                : "self-start bg-gray-200"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
      <footer className="p-3 border-t bg-white flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 border rounded px-3 py-2 focus:outline-blue-500"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
        >
          Send
        </button>
      </footer>
    </div>
  );
}
