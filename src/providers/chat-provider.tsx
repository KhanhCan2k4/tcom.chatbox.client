"use client";

import { ChatAPI } from "@/apis/Achat";
import { Chat } from "@/models/chat";
import { useParams } from "next/navigation";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
  useEffect,
} from "react";

interface ChatContextType {
  currentChat: Chat | null;
  setCurrentChat: (chat: Chat | null) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const params = useParams();
  const routeChatId = params?.slug as string | undefined;

  useEffect(() => {
    if (routeChatId) {
      ChatAPI.getChat(routeChatId)
        .then((res) => {
          if (res?.data) {
            setCurrentChat(res.data);
          }
        })
        .catch((err) => console.error("Error fetching chat detail:", err));
    }
  }, [routeChatId]);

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
