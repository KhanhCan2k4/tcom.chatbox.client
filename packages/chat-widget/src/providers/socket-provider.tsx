"use client";
import { createContext, useContext, useEffect } from "react";
import socket from "@chat-widget/lib/socket";
import { useUser } from "@chat-widget/providers/user-provider";
import { SOCKET_EVENTS } from "@chat-widget/constants/socket-events";

const SocketContext = createContext(socket);

export const SocketProvider = ({ children }: { children: React.ReactNode }) => {
  const userId = useUser().user?.sub;

  useEffect(() => {
    socket.connect();

    const handleConnect = () => {
      console.log("✅ Socket connected:", socket.id);
      if (userId) {
        socket.emit(SOCKET_EVENTS.REGISTER, { userId: userId });
        // console.log("📡 Registered user:", userId);
      }
    };

    socket.on("connect", handleConnect);

    // If connect
    if (socket.connected) {
      handleConnect();
    }

    return () => {
      socket.off("connect", handleConnect);
      // socket.disconnect();
    };
  }, [userId]);

  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocket = () => useContext(SocketContext);
