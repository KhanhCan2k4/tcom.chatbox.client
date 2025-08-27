"use client";
import Button from "@/components/button";
import Input from "@/components/input-custom";
import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import PostContainer from "../post";
import { useSocket } from "@/providers/socket-provider";
import { TPost } from "@/constants/types";
import { v4 as uuidv4 } from "uuid";
import Icons from "@/constants/icons";

export default function ChatContainer() {
  const socket = useSocket();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<TPost[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);

  const sendMessage = () => {
    if (socket && message.trim() && socket.id) {
      const messageId = uuidv4();
      socket.emit("message", {
        id: messageId,
        text: message,
        sender: socket.id,
      });
      setMessage("");
    }
  };

  useEffect(() => {
    if (!socket) return;

    const handleMessage = (data: { id: string; text: string; sender: string }) => {
      setMessages((prev) => {
        if (prev.some((msg) => msg.id === data.id)) return prev;
        return [...prev, { id: data.id, author: data.sender, content: data.text }];
      });
    };

    socket.on("message", handleMessage);
    return () => {
      socket.off("message", handleMessage);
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

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const isBottom = target.scrollHeight - target.scrollTop <= target.clientHeight;
    setIsAtBottom(isBottom);
  };
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4" onScroll={handleScroll}>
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
        {!isAtBottom && (
          <motion.button
            key="scroll-to-bottom-button"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-20 right-6 bg-white p-2 rounded-full shadow-md border hover:bg-gray-50"
            onClick={scrollToBottom}
          >
            <Icons.IoArrowDownOutline size={22} />
          </motion.button>
        )}
      </AnimatePresence>
      <div className="border-t px-4 py-3 bg-white flex items-center gap-2 shadow-sm">
        <Input
          type="text"
          label="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <Button
          variant="circle"
          onClick={sendMessage}
          icon={<Icons.IoSendSharp size={24} color="blue" />}
        />
      </div>
    </div>
  );
}
