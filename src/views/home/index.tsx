"use client";
import MessageInput from "@/views/home/message-input";
import { useEffect, useRef, useState } from "react";
import Header from "@/views/home/header";
import ChatMessage from "@/components/chat-message";
import useIndexedDB from "@/hooks/useIndexedDB";
import { ChatBotAPIResponse, ChatBotResponse } from "@/apis/AChatBot";
import LoadingView from "./loading";
import { Role } from "@/constants/enum";

export default function HomeView() {
  const [messages, setMessages] = useState<{ role: Role; content: string }[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [isLoadingTyping, setIsLoadingTyping] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const TYPING_SPEED = 5;

  const msgDAO = useIndexedDB<{
    chat: string;
    role: Role;
    content: string;
  }>("messages");

  const fetchChatBotResponse = async (userMessage: string) => {
    setLoading(true);
    setIsLoadingTyping(true);
    try {
      const response = await ChatBotResponse(userMessage);
      return response;
    } catch (error) {
      setIsLoadingTyping(false);
      console.error("Error fetching chat bot response:", error);
      return "Lỗi khi gọi API";
    } finally {
      setLoading(false);
    }
  };

  const fetchChatBotAPIResponse = async (userMessage: string, onChunk?: (msg: string) => void) => {
    setLoading(true);
    setIsLoadingTyping(true);
    try {
      // Trường hợp bạn dùng streaming API
      const response = await ChatBotAPIResponse(userMessage, (msg) => {
        if (onChunk) onChunk(msg);
      });

      return response; // nếu BE trả về full text cuối cùng
    } catch (error) {
      console.error("Error fetching chat bot response:", error);
      setIsLoadingTyping(false);
      return "Lỗi khi gọi API";
    } finally {
      setLoading(false);
    }
  };

  const typingEffect = (
    fullText: string,
    setMessages: React.Dispatch<React.SetStateAction<{ role: Role; content: string }[]>>
  ) => {
    if (!fullText) return;

    setMessages((prev) => [...prev, { role: Role.BOT, content: "" }]);

    const typeChar = (index: number) => {
      if (index >= fullText.length) {
        setIsLoadingTyping(false);
        return;
      }

      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMsg = newMessages[newMessages.length - 1];
        if (lastMsg) {
          newMessages[newMessages.length - 1] = {
            ...lastMsg,
            content: lastMsg.content + fullText[index],
          };
        }
        return newMessages;
      });

      setTimeout(() => typeChar(index + 1), TYPING_SPEED);
    };

    typeChar(0);
  };

  const handleSend = async (value: string) => {
    const userMsg = { role: Role.USER, content: value };
    setMessages((prev) => [...prev, userMsg]);
    await msgDAO.create(
      { chat: "chat-1", role: Role.USER, content: value },
      new Date().toISOString()
    );

    // Gọi API với callback để append từng chunk
    // setMessages((prev) => [...prev, { role: Role.BOT, content: "" }]);
    // const botContent = await fetchChatBotResponse(value, (chunk) => {
    //   setMessages((prev) => {
    //     const newMessages = [...prev];
    //     const lastMsg = newMessages[newMessages.length - 1];
    //     if (lastMsg && lastMsg.role === Role.BOT) {
    //       newMessages[newMessages.length - 1] = {
    //         ...lastMsg,
    //         content: lastMsg.content + chunk,
    //       };
    //     }
    //     return newMessages;
    //   });
    // });

    const botContent = await fetchChatBotResponse(value);

    // Nếu BE không stream mà trả về nguyên cục → chạy typing effect
    if (botContent) {
      typingEffect(botContent, setMessages);

      // Save the bot response to the messages state and IndexedDB
      setTimeout(
        async () => {
          await msgDAO.create(
            { chat: "chat-1", role: Role.BOT, content: botContent },
            new Date().toISOString()
          );
        },
        (botContent?.length || 0) * TYPING_SPEED
      );
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    msgDAO.findAll().then((data) => {
      const messagesFromDB = data.map((item) => ({
        role: item._data.role,
        content: item._data.content,
      }));
      setMessages(messagesFromDB);
    });
  }, []);

  const hasMessages = messages.length > 0;
  return (
    <div className="flex-1 relative flex flex-col">
      <Header />
      <div className="relative flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-3xl mx-auto">
        <div
          ref={containerRef}
          className=" mx-auto overflow-y-auto pt-12 pb-12 w-full min-h-[calc(100vh-12rem)]"
        >
          {messages.map((msg, index) => (
            <ChatMessage key={index} label={msg.content} role={msg.role} />
          ))}

          {loading && <LoadingView />}

          <div ref={bottomRef} />
        </div>
        <div
          className={`flex flex-col items-center justify-center w-full px-4 ${
            hasMessages
              ? "sticky bottom-0 z-10 right-0 left-0 mx-auto"
              : "absolute inset-0 flex justify-center"
          }`}
        >
          {!hasMessages && <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>}
          <MessageInput
            placeholder="Ask me something..."
            onSend={handleSend}
            isLoadingTyping={isLoadingTyping}
          />
          <div className="p-6 bg-white dark:bg-[#181818] w-full -mt-5"></div>
        </div>
      </div>
    </div>
  );
}
