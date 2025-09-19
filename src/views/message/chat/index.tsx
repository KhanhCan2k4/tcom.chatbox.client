"use client";
import { AnimatePresence, motion } from "framer-motion";
import React, { use, useEffect, useRef, useState } from "react";
import PostContainer from "../post";
import { useSocket } from "@/providers/socket-provider";
import { v4 as uuidv4 } from "uuid";
import Icons from "@/constants/icons";
import { useParams, useRouter } from "next/navigation";
import { useChat } from "@/providers/chat-provider";
import { useUser } from "@/providers/user-provider";
import { MessageAPI } from "@/apis/AMessage";
import SIZE from "@/constants/size";
import { Message } from "@/models/message";
import MessageInput from "@/components/message-input";
import ChatHeader from "./chat-header";
import { SOCKET_EVENTS } from "@/constants/socket-events";
import { useMessage } from "@/providers/unread-messages";

export default function ChatContainer() {
  const socket = useSocket();
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const routeChatId = params?.slug as string;

  const { currentChat, setCurrentChat } = useChat();
  const userId = useUser().user?.sub;
  const { unreadMessages, chatId } = useMessage();

  // Scroll to the bottom of the messages list
  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // Send message width socket
  const sendMessage = (value: string) => {
    if (socket && value.trim() && socket.id) {
      socket.emit(SOCKET_EVENTS.SEND_MESSAGE, {
        query: {
          chatId: currentChat?.id,
          content: value,
        },
        creatorId: userId,
      });

      requestAnimationFrame(() => {
        scrollToBottom();
      });
    }
  };

  // Fetch message width page
  const fetchMessages = async (cursorValue?: string) => {
    const chatId = currentChat?.id || routeChatId;
    if (!chatId) return;
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 400));

    const res = await MessageAPI.getMessages({
      chatId: chatId,
      cursor: cursorValue,
      direction: "prev",
      size: SIZE.MESSAGE,
    });

    if (res.data.cursors) {
      const messagesList = res.data.messages;
      const nextCursor = res.data.cursors.last;

      if (!cursorValue) {
        setMessages(messagesList);
      } else {
        if (messagesList.length > 0) {
          setMessages((prev) => [...prev, ...messagesList]);
        }
      }

      setCursor(nextCursor);
      setHasMore(!!nextCursor);
    }
    setLoading(false);
  };

  // Handle scroll event: when scrolling to the top, load more messages (pagination)
  const handleScroll = async () => {
    if (!scrollRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const scrollBottom = scrollHeight - clientHeight;

    if (Math.ceil(scrollTop * -1) >= scrollBottom && hasMore && !loading && cursor) {
      await fetchMessages(cursor);
    }

    setIsAtBottom(scrollTop < -50);
  };

  const updateChatLastMessage = (messageData: Message) => {
    setCurrentChat((prev) =>
      prev
        ? {
            ...prev,
            lastMessage: {
              ...messageData,
            },
          }
        : prev
    );
  };

  // When changing the current chat, fetch the first page of messages again
  useEffect(() => {
    fetchMessages();
  }, [routeChatId]);

  // Listen for new messages from the server
  useEffect(() => {
    if (!socket) return;
    const handleMessage = (data: any) => {
      const messageData = data.data;
      let shouldUpdateLastMessage = false;

      setMessages((prev) => {
        // if exits update content (edit)
        if (prev.some((msg) => msg.id === messageData.id)) {
          if (prev.length > 0 && prev[0].id === messageData.id) {
            shouldUpdateLastMessage = true;
          }
          return prev.map((msg) => (msg.id === messageData.id ? messageData : msg));
        }
        // if not exits add new message
        shouldUpdateLastMessage = true;
        return [messageData, ...prev];
      });

      if (shouldUpdateLastMessage) {
        updateChatLastMessage(messageData);
      }
    };

    const handleMessageDeleted = (data: any) => {
      const messageData = data.data;

      setMessages((prev) => {
        const isFirst = prev.length > 0 && prev[0].id === messageData.id;
        const updated = prev.map((msg) => (msg.id === messageData.id ? messageData : msg));

        if (isFirst) {
          queueMicrotask(() => updateChatLastMessage(messageData));
        }

        return updated;
      });
    };

    socket.on(SOCKET_EVENTS.RESPONSE_MESSAGE, handleMessage);
    socket.on(SOCKET_EVENTS.RESPONSE_RETRIEVE_MESSAGE, handleMessageDeleted);
    return () => {
      socket.off(SOCKET_EVENTS.RESPONSE_MESSAGE, handleMessage);
      socket.off(SOCKET_EVENTS.RESPONSE_RETRIEVE_MESSAGE, handleMessageDeleted);
    };
  }, [socket]);

  useEffect(() => {
    if (unreadMessages && unreadMessages.length > 0) {
      setMessages((prev) => {
        const updated = prev.map((msg) => {
          const unreadMsg = unreadMessages.find((u) => u.id === msg.id);
          return unreadMsg ? { ...msg, ...unreadMsg } : msg;
        });

        let newOnes: Message[] = [];
        if (currentChat?.id === chatId) {
          newOnes = unreadMessages.filter((u) => !prev.some((msg) => msg.id === u.id));
        }
        const result = [...newOnes, ...updated];

        return result;
      });
    }
  }, [unreadMessages, currentChat]);

  return (
    <div className="flex flex-col h-screen w-full relative bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors">
      <div className="p-3 sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-70 flex items-center gap-3 shadow-sm">
        <button
          className="md:hidden rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          onClick={() => router.push("/messages")}
        >
          <Icons.IoArrowBack size={22} className="text-gray-700 dark:text-gray-200" />
        </button>
        <ChatHeader />
      </div>
      {loading && (
        <div className="flex items-start justify-center my-2">
          <div className="w-6 h-6 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
        </div>
      )}
      <div
        className="p-3 flex-1 flex flex-col-reverse overflow-y-auto"
        ref={scrollRef}
        onScroll={handleScroll}
      >
        <AnimatePresence>
          {messages.map((msg, index) => {
            const lastReadMessageId = messages.find(
              (msg) => msg.createdByUserId === userId && msg.isRead
            );
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <PostContainer
                  socket={socket}
                  postId={msg.id}
                  author={msg.createdByUserId}
                  createdAt={msg.createdAt}
                  content={msg.content}
                  isLast={index === messages.length - 1}
                  deletedAt={msg.deletedAt}
                  isLastRead={msg.id === lastReadMessageId?.id}
                />
              </motion.div>
            );
          })}
          <div ref={messagesEndRef} />
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {isAtBottom && (
          <motion.button
            key="scroll-to-bottom-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={scrollToBottom}
          >
            <Icons.IoArrowDownOutline size={22} className="text-gray-800 dark:text-gray-100" />
          </motion.button>
        )}
      </AnimatePresence>
      <div className="p-3 sticky bottom-0 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-3 shadow-sm">
        <MessageInput
          placeholder="Type your message..."
          isUserChat={true}
          onSend={(value) => sendMessage(value)}
        />
      </div>
    </div>
  );
}
