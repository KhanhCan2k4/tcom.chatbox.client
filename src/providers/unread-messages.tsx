"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Message } from "@/models/message";

interface MessageContextType {
  unreadMessages: Message[] | null;
  setUnreadMessages: (msg: Message[] | null) => void;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [unreadMessages, setUnreadMessages] = useState<Message[] | null>(null);

  useEffect(() => {
    setUnreadMessages(null);
  }, []);

  return (
    <MessageContext.Provider value={{ unreadMessages, setUnreadMessages }}>
      {children}
    </MessageContext.Provider>
  );
};

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessage must be used within MessageProvider");
  }
  return context;
};
