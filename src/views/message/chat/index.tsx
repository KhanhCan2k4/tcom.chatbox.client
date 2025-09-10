"use client";
import Input from "@/components/input-custom";
import { AnimatePresence, motion } from "framer-motion";
import React, { use, useEffect, useRef, useState } from "react";
import PostContainer from "../post";
import { useSocket } from "@/providers/socket-provider";
import { TPost } from "@/constants/types";
import { v4 as uuidv4 } from "uuid";
import Icons from "@/constants/icons";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { useChat } from "@/providers/chat-provider";
import { getFirstAndLast } from "@/utils/util";
import { useUser } from "@/providers/user-provider";
import { MessageAPI } from "@/apis/AMessage";
import SIZE from "@/constants/size";
import { Message } from "@/models/message";
import MessageInput from "@/components/message-input";
import ChatHeader from "./chat-header";

export default function ChatContainer() {
  const socket = useSocket();
  const router = useRouter();
  const [messages, setMessages] = useState<TPost[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const params = useParams();
  const routeChatId = params?.slug as string;

  const { currentChat } = useChat();
  const userId = useUser().user?.sub;

  // Scroll to the bottom of the messages list
  const scrollToBottom = () => {
    console.log("Click");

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
      const messageId = uuidv4();
      const newMsg = { id: messageId, author: userId!, content: value };
      socket.emit("sendMessage", {
        query: {
          chatId: currentChat?.id,
          content: value,
        },
        creatorId: userId,
      });
      setMessages((prev) => [newMsg, ...prev]);
      requestAnimationFrame(() => {
        scrollToBottom();
      });
    }
  };

  // Fetch message width page
  const fetchMessages = async (pageNumber: number) => {
    const chatId = currentChat?.id || routeChatId;
    if (!chatId) return;
    setLoading(true);
    const res = await MessageAPI.getMessages({
      chatId: chatId,
      page: pageNumber,
      size: SIZE.MESSAGE,
    });

    const messagesList: TPost[] = (res.data?.data ?? []).map((msg: Message) => ({
      id: msg.id,
      author: msg.createdByUserId,
      content: msg.content,
    }));

    if (pageNumber === 1) {
      setMessages(messagesList);
    } else {
      if (messagesList.length > 0) {
        setMessages((prev) => [...prev, ...messagesList]);
      }
    }

    if (!messagesList || messagesList.length < SIZE.MESSAGE) {
      setHasMore(false);
    }
    setLoading(false);
  };

  // Handle scroll event: when scrolling to the top, load more messages (pagination)
  const handleScroll = async () => {
    if (!scrollRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const scrollBottom = scrollHeight - clientHeight;

    if (Math.ceil(scrollTop * -1) >= scrollBottom && hasMore && !loading) {
      const nextPage = page + 1;

      await fetchMessages(nextPage);
      setPage(nextPage);
    }

    setIsAtBottom(scrollTop < -50);
  };

  // When changing the current chat, fetch the first page of messages again
  useEffect(() => {
    fetchMessages(1);
  }, [currentChat, routeChatId]);

  // Listen for new messages from the server
  useEffect(() => {
    if (!socket) return;

    const handleMessage = (data: any) => {
      const messageData = data.data;
      setMessages((prev) => {
        if (prev.some((msg) => msg.id === messageData.id)) return prev;
        return [
          { id: messageData.id, author: messageData.createdByUserId, content: messageData.content },
          ...prev,
        ];
      });
    };
    socket.on("responseMessage", handleMessage);
    return () => {
      socket.off("responseMessage", handleMessage);
    };
  }, [socket]);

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
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <PostContainer
                postId={msg.id}
                socket={socket}
                author={msg.author}
                content={msg.content}
                isLast={index === messages.length - 1}
              />
            </motion.div>
          ))}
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
