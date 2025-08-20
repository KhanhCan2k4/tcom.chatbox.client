"use client";
import UserMessage from "@/components/UserMessage";
import MessageInput from "@/views/home/message-input";
import { useEffect, useRef, useState } from "react";
import Header from "@/views/home/header";

export default function HomeView() {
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
    <div>
      {/* Header */}
      <Header />

      <div className="flex flex-col items-center justify-center w-full">
        {/* Message Container */}
        {hasMessages && (
          <div
            ref={containerRef}
            className="mx-auto overflow-y-auto pt-12 pb-36 w-[90%] md:w-[80%]"
          >
            {messages.map((msg, index) => (
              <UserMessage key={index} label={msg} />
            ))}

            <div ref={bottomRef} />
          </div>
        )}

        {/* Message Input */}
        <div
          className={`flex flex-col items-center justify-center w-full fixed  ${hasMessages ? " bottom-0 z-10 right-0 left-0 mx-auto" : "inset-0  "
            }`}
        >
          {!hasMessages && <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>}
          <MessageInput placeholder="Ask me something..." onSend={handleSend} />
          <div className="p-6 bg-white dark:bg-[#181818] w-full -mt-5"></div>
        </div>
      </div>
    </div>
  );
}
