"use client";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import PostContainer from "../post";
import { useSocket } from "@/providers/socket-provider";
import Icons from "@/constants/icons";
import { useParams, useRouter } from "next/navigation";
import { useChat } from "@/providers/chat-provider";
import { useUser } from "@/providers/user-provider";
import { Message } from "@/models/message";
import MessageInput from "@/components/message-input";
import ChatHeader from "./chat-header";
import { SOCKET_EVENTS } from "@/constants/socket-events";
import { useMessage } from "@/providers/unread-messages";
import { useMessageProvider } from "@/providers/messages-provider";
import { Direction } from "@/constants/enum";
import URLS from "@/constants/urls";

export default function ChatContainer() {
  const socket = useSocket();
  const router = useRouter();
  const { messages, setMessages, cursors, hasMore, loading, fetchMessages, isSearch, setIsSearch } =
    useMessageProvider();

  const [isAtBottom, setIsAtBottom] = useState(true);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const routeChatId = params?.slug as string;
  const { currentChat, setCurrentChat } = useChat();
  const userId = useUser().user?.sub;
  const { unreadMessages, chatId } = useMessage();

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: 1,
        behavior: "smooth",
      });
    }
  };

  const sendMessage = (value: string) => {
    if (socket && value.trim() && socket.id) {
      socket.emit(SOCKET_EVENTS.SEND_MESSAGE, {
        query: {
          chatId: currentChat?.id,
          content: value,
        },
        creatorId: userId,
      });

      if (hasMore?.next) {
        requestAnimationFrame(() => {
          fetchMessages(routeChatId);
          scrollToBottom();
        });
      }
    }
  };

  const handleScroll = async () => {
    if (!scrollRef.current || loading || !cursors || !hasMore) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const prevScrollHeight = scrollRef.current.scrollHeight;
    const prevScrollTop = scrollTop;

    const nearBottom = scrollTop == 0;
    setIsAtBottom(nearBottom);

    if (nearBottom && hasMore?.next && !loading) {
      if (isSearch) {
        setIsSearch(false);
        return;
      }
      await fetchMessages(routeChatId, cursors.first, Direction.Next);
      requestAnimationFrame(() => {
        if (scrollRef.current) {
          const newScrollHeight = scrollRef.current.scrollHeight;
          scrollRef.current.scrollTop = prevScrollTop - (newScrollHeight - prevScrollHeight);
        }
      });
    }

    const isAtTop = Math.ceil(scrollTop * -1) >= prevScrollHeight - clientHeight;
    if (isAtTop && hasMore?.prev && !loading) {
      if (isSearch) {
        setIsSearch(false);
        return;
      }
      await fetchMessages(routeChatId, cursors.last, Direction.Prev);
    }
  };

  const handleJumpToBottom = async () => {
    await fetchMessages(routeChatId);
    requestAnimationFrame(() => scrollToBottom());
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

  // Listen for new messages from the server
  useEffect(() => {
    if (routeChatId) {
      fetchMessages(routeChatId);
    }
  }, [routeChatId]);

  // Listen for new messages from the server
  useEffect(() => {
    if (!socket) return;

    const handleMessage = (data: any) => {
      const messageData = data.data;

      setMessages((prev) => {
        const exists = prev.some((msg) => msg.id === messageData.id);
        const isFirst = prev.length > 0 && prev[0].id === messageData.id;
        const needUpdate = !exists || isFirst;

        if (needUpdate) {
          queueMicrotask(() => updateChatLastMessage(messageData));
        }

        if (exists) {
          return prev.map((msg) => (msg.id === messageData.id ? messageData : msg));
        }
        return [messageData, ...prev];
      });

      if (isAtBottom) {
        setHasNewMessage(true);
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

  // When user scrolls to bottom → reset badge
  useEffect(() => {
    if (isAtBottom && hasNewMessage) {
      setHasNewMessage(false);
    }
  }, [isAtBottom, hasNewMessage]);

  return (
    <div className="flex flex-col h-screen w-full relative bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors">
      <div className="p-3 sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-70 flex items-center gap-3 shadow-sm">
        <button
          className="md:hidden rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          onClick={() => router.push(URLS.MAIN.MESSAGES)}
        >
          <Icons.IoArrowBack size={22} className="text-gray-700 dark:text-gray-200" />
        </button>
        <ChatHeader />
      </div>

      {loading && (
        <div className="flex items-center justify-center my-2 absolute top-16 z-10 w-full">
          <div className="w-6 h-6 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
        </div>
      )}
      <div
        className="p-3 flex-1 flex flex-col-reverse overflow-y-auto"
        ref={scrollRef}
        onScroll={handleScroll}
      >
        <AnimatePresence>
          {messages?.map((msg, index) => {
            const lastReadMessageId = messages.find(
              (m) => m.createdByUserId === userId && m.isRead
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
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {hasNewMessage && (
          <motion.button
            key="scroll-to-bottom-new"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="flex gap-3 items-center absolute bottom-24 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 py-2 px-3 rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={() => {
              scrollToBottom();
              handleJumpToBottom();
              setHasNewMessage(false);
            }}
          >
            <span className="text-gray-600">Tin nhắn mới</span>
            <Icons.HiOutlineChevronDoubleDown className="text-gray-600" />
          </motion.button>
        )}
        {!isAtBottom && !hasNewMessage && (
          <motion.button
            key="scroll-to-bottom-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={() => handleJumpToBottom()}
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
