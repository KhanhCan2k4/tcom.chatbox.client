"use client";
import { Message } from "@chat-widget/models/message";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useChat } from "@chat-widget/providers/chat-provider";
import { MessageAPI } from "@chat-widget/apis/AMessage";
import SIZE from "@chat-widget/constants/size";
import { Direction } from "@chat-widget/constants/enum";

type MessageContextType = {
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setTargetMessageId: React.Dispatch<React.SetStateAction<string | null>>;
  cursors: { first?: string; last?: string } | undefined;
  hasMore: { prev: boolean; next: boolean } | undefined;
  loading: boolean;
  isSearch: boolean;
  setIsSearch: React.Dispatch<React.SetStateAction<boolean>>;
  fetchMessages: (
    chatIdParam?: string,
    cursorValue?: string,
    direction?: Direction
  ) => Promise<void>;
};

const MessageContext = createContext<MessageContextType | undefined>(undefined);

const MessagesProvider = ({ children }: { children: React.ReactNode }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [cursors, setCursors] = useState<{ first?: string; last?: string }>();
  const [hasMore, setHasMore] = useState<{ prev: boolean; next: boolean }>();
  const [targetMessageId, setTargetMessageId] = useState<string | null>(null);
  const [isSearch, setIsSearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const { currentChat } = useChat();

  const fetchMessages = async (
    chatIdParam?: string,
    cursorValue?: string,
    direction: Direction = Direction.Prev
  ) => {
    const chatId = chatIdParam || currentChat?.id;
    if (!chatId) return;

    setLoading(true);

    const res = await MessageAPI.getMessages({
      chatId,
      cursor: cursorValue,
      direction,
      size: SIZE.MESSAGE,
    });

    const messagesList = res.data.messages;
    const newCursors = res.data.cursors;
    const newHasMore = res.data.hasMore;

    if (!cursorValue) {
      setMessages(messagesList);
      setIsSearch(false);
    } else if (direction === Direction.Both) {
      setMessages(messagesList);
      setIsSearch(true);
    } else if (direction === Direction.Prev) {
      setMessages((prev) => {
        const ids = new Set(prev.map((m) => m.id));
        const filtered = messagesList.filter((m) => !ids.has(m.id));
        return [...prev, ...filtered];
      });
    } else if (direction === Direction.Next) {
      setMessages((prev) => {
        const ids = new Set(prev.map((m) => m.id));
        const filtered = messagesList.filter((m) => !ids.has(m.id));
        return [...filtered, ...prev];
      });
    }

    setCursors(newCursors);
    setHasMore((prev) => ({
      prev:
        direction === Direction.Prev || direction === Direction.Both
          ? newHasMore.prev
          : (prev?.prev ?? false),
      next:
        direction === Direction.Next || direction === Direction.Both
          ? newHasMore.next
          : (prev?.next ?? false),
    }));
    setLoading(false);
  };

  useEffect(() => {
    if (!targetMessageId) return;
    const el = document.getElementById(targetMessageId);
    if (el) {
      el.classList.add("highlight");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => el.classList.remove("highlight"), 5000);
      setTargetMessageId(null);
    }
  }, [targetMessageId, messages]);

  return (
    <MessageContext.Provider
      value={{
        messages,
        setMessages,
        cursors,
        hasMore,
        loading,
        fetchMessages,
        setTargetMessageId,
        isSearch,
        setIsSearch,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export default MessagesProvider;

export const useMessageProvider = (): MessageContextType => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessageProvider must be used within a MessagesProvider");
  }
  return context;
};
