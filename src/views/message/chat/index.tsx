"use client";
import Input from "@/components/input-custom";
import { AnimatePresence, motion } from "framer-motion";
import React, { use, useEffect, useRef, useState } from "react";
import PostContainer from "../post";
import { useSocket } from "@/providers/socket-provider";
import { TPost } from "@/constants/types";
import { v4 as uuidv4 } from "uuid";
import Icons from "@/constants/icons";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useChat } from "@/providers/chat-provider";
import { getFirstAndLast } from "@/utils/util";
import { useUser } from "@/providers/user-provider";
import { MessageAPI } from "@/apis/AMessage";
import SIZE from "@/constants/size";
import { Message } from "@/models/message";

export default function ChatContainer() {
  const socket = useSocket();
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<TPost[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const { currentChat } = useChat();
  const { user } = useUser();

  const sendMessage = () => {
    if (socket && message.trim() && socket.id) {
      const messageId = uuidv4();
      const newMsg = { id: messageId, author: user!.sub, content: message };
      socket.emit("sendMessage", {
        query: {
          chatId: currentChat?.id,
          content: message,
        },
        creatorId: user?.sub,
      });
      setMessages((prev) => [...prev, newMsg]);
      setMessage("");
      scrollToBottom();
    }
  };

  const fetchMessages = async (pageNumber: number) => {
    if (currentChat?.id === undefined) return;
    const res = await MessageAPI.getMessages({
      chatId: currentChat.id,
      page: pageNumber,
      size: SIZE.MESSAGE,
    });

    const messagesList: TPost[] = (res.data?.data ?? []).map((msg: Message) => ({
      id: msg.id,
      author: msg.createdByUserId,
      content: msg.content,
    }));

    console.log("Fetched messages:", messagesList);

    if (messagesList.length > 0) {
      setMessages((prev) => [...messagesList, ...prev]);
    }

    if (!messagesList || messagesList.length < SIZE.MESSAGE) {
      setHasMore(false);
    }
  };

  useEffect(() => {
    fetchMessages(1);
  }, [currentChat]);

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (data: { id: string; text: string; sender: string }) => {
      console.log("Welcome event:", data);
      setMessages((prev) => {
        if (prev.some((msg) => msg.id === data.id)) return prev;
        return [...prev, { id: data.id, author: data.sender, content: data.text }];
      });
      scrollToBottom();
    };

    socket.on("responseMessage", handleMessage);
    return () => {
      socket.off("responseMessage", handleMessage);
    };
  }, [socket]);

  useEffect(() => {
    if (!socket || messages.length === 0) return;

    const lastMsg = messages[messages.length - 1];
    if (lastMsg && lastMsg.author === socket.id) {
      scrollToBottom();
    }
  }, [messages, socket?.id]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScroll = async () => {
    if (!scrollRef.current || !hasMore) return;
    if (scrollRef.current.scrollTop === 0) {
      const nextPage = page + 1;
      await fetchMessages(nextPage);
      setPage(nextPage);
    }
  };

  return (
    <div className="flex flex-col h-screen w-full relative bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors">
      <div className="p-3 sticky top-0 z-10 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-70 flex items-center gap-3 shadow-sm">
        <button
          className="md:hidden rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
          onClick={() => router.push("/messages")}
        >
          <Icons.IoArrowBack size={22} className="text-gray-700 dark:text-gray-200" />
        </button>
        <div className="flex items-center gap-3">
          <Image
            src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(currentChat?.user?.fullname) || "U"}`}
            alt=""
            width={35}
            height={35}
            className="rounded-full"
          />
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {currentChat?.user?.fullname}
          </span>
        </div>
      </div>
      <div className="p-3 flex-1 overflow-y-auto space-y-3" onScroll={handleScroll}>
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id + index}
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
        {!isAtBottom && (
          <motion.button
            key="scroll-to-bottom-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-20 right-6 bg-white dark:bg-gray-800 p-2 rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            onClick={scrollToBottom}
          >
            <Icons.IoArrowDownOutline size={22} className="text-gray-800 dark:text-gray-100" />
          </motion.button>
        )}
      </AnimatePresence>
      <div className="p-3 sticky bottom-0 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center gap-3 shadow-sm">
        <Input
          type="text"
          label="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1"
        />
        <button
          onClick={sendMessage}
          className="rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
        >
          <Icons.IoSendSharp size={24} className="text-blue-500" />
        </button>
      </div>
    </div>
  );
}
