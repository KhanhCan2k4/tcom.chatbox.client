"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import { Message } from "@chat-widget/models/message";

interface MessageContextType {
  unreadMessages: Message[] | null;
  setUnreadMessages: (msg: Message[] | null) => void;
  chatId: string | null;
  setChatId: (id: string | null) => void;
}

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider = ({ children }: { children: ReactNode }) => {
  const [unreadMessages, setUnreadMessages] = useState<Message[] | null>(null);
  const [chatId, setChatId] = useState<string | null>(null);

  useEffect(() => {
    setUnreadMessages(null);
    setChatId(null);
  }, []);

  return (
    <MessageContext.Provider value={{ unreadMessages, setUnreadMessages, chatId, setChatId }}>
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
