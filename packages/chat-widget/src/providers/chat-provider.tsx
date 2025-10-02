"use client";

import { ChatAPI } from "@chat-widget/apis/AChat";
import { SOCKET_EVENTS } from "@chat-widget/constants/socket-events";
import socket from "@chat-widget/lib/socket";
import { Chat } from "@chat-widget/models/chat";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  Dispatch,
  SetStateAction,
} from "react";
import { useUser } from "@chat-widget/providers/user-provider";
import { useMessage } from "@chat-widget/providers/unread-messages";

interface ChatContextType {
  currentChat: Chat | null;
  setCurrentChat: Dispatch<SetStateAction<Chat | null>>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: ReactNode }) => {
  const [currentChat, setCurrentChat] = useState<Chat | null>(null);
  const params = window.location.pathname.split("messages/");
  const routeChatId = params[1] as string | undefined;
  const userId = useUser().user?.sub;

  useEffect(() => {
    if (!userId) return;

    let previousChatId: string | undefined;

    if (routeChatId) {
      // If there is a new chat → leave the old chat first
      if (previousChatId && previousChatId !== routeChatId) {
        socket.emit(SOCKET_EVENTS.LEAVE_CHAT, {
          userId,
          chatId: previousChatId,
        });
      }

      // Join new chat
      socket.emit(SOCKET_EVENTS.JOIN_CHAT, { userId, chatId: routeChatId });

      ChatAPI.getChat(routeChatId)
        .then((res) => {
          if (res?.data) setCurrentChat(res.data);
        })
        .catch((err) => console.error("Error fetching chat detail:", err));

      previousChatId = routeChatId;

      return () => {
        // When leaving the chat (unmount) → leave
        socket.emit(SOCKET_EVENTS.LEAVE_CHAT, { userId, chatId: routeChatId });
      };
    } else {
      // If there are no more chats → leave
      socket.emit(SOCKET_EVENTS.LEAVE_CHAT, { userId });
      setCurrentChat(null);
    }
  }, [routeChatId, userId]);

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
