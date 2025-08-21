"use client";
import MessageInput from "@/views/home/message-input";
import { useEffect, useRef, useState } from "react";
import Header from "@/views/home/header";
import ChatMessage from "@/components/chat-message";
import HistoryView from "../history";
import { Message } from "@/types/message";

type THomeViewProps = {
  messagesList?: Message[];
};

export default function HomeView({ messagesList }: THomeViewProps) {
  const [messages, setMessages] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleSend = (value: string) => {
    setMessages((prev) => [...prev, value]);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const hasMessages = messages.length > 0;

  return (
    <div className="grid grid-cols-10">
      <div className="col-span-2">
        <HistoryView />
      </div>
      <div className="col-span-8 relative">
        <Header />
        <div className="flex flex-col items-center justify-center w-full">
          <div
            ref={containerRef}
            className=" mx-auto overflow-y-auto pt-12 pb-36 w-[90%] md:w-[80%] min-h-[calc(100vh-12rem)]"
          >
            {/* {messagesList && messagesList.map((msg, index) => (
              <ChatMessage key={index} label={msg.content} role={msg.type} />
            ))} */}
            {messages.map((msg, index) => (
              <ChatMessage key={index} label={msg} role="user" />
            ))}
            <div ref={bottomRef} />
          </div>
          <div
            className={`flex flex-col items-center justify-center w-full ${
              hasMessages
                ? "sticky bottom-0 z-10 right-0 left-0 mx-auto"
                : "absolute inset-0 flex justify-center"
            }`}
          >
            {!hasMessages && <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>}
            <MessageInput placeholder="Ask me something..." onSend={handleSend} />
            <div className="p-6 bg-white dark:bg-[#181818] w-full -mt-5"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
