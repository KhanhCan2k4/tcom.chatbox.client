"use client";

import { Chat } from "@/models/chat";
import { createContext, useContext, useState, ReactNode, Dispatch, SetStateAction } from "react";

interface ChatContextType {
  currentChat: Chat | null;
  setCurrentChat: Dispatch<SetStateAction<Chat | null>>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  return (
    <ChatContext.Provider value={{ currentChat, setCurrentChat }}>{children}</ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within ChatProvider");
  }
  return context;
};
