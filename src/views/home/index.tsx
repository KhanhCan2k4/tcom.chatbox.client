"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/views/home/header";
import ChatMessage from "@/components/chat-message";
import useIndexedDB from "@/hooks/useIndexedDB";
import { ChatBotAPIResponse, ChatBotResponse } from "@/apis/AChatBot";
import LoadingView from "./loading";
import { Role } from "@/constants/enum";
import { useParams, useRouter } from "next/navigation";
import MessageInput from "@/components/message-input";
import { MessageAPI } from "@/apis/AMessage";
import { ChatAPI } from "@/apis/Achat";

let isCreatingChat = false;
export default function HomeView() {
  const [messages, setMessages] = useState<{ role: Role; content: string }[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLoadingTyping, setIsLoadingTyping] = useState(false);
  const router = useRouter();
  const params = useParams();
  const chatId = params?.slug as string;
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [alertMessage, setAlertMessage] = useState("");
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
      const response = await ChatBotAPIResponse(userMessage, (msg) => {
        if (onChunk) onChunk(msg);
      });
      return response;
    } catch (error) {
      console.error("Error fetching chat bot response:", error);
      setIsLoadingTyping(false);
      return "Lỗi khi gọi API";
    } finally {
      setLoading(false);
      setIsLoadingTyping(false);
    }
  };
  const typingEffect = (
    fullText: string,
    setMessages: React.Dispatch<React.SetStateAction<{ role: Role; content: string }[]>>
  ) => {
    if (!fullText) return;
    setMessages((prev) => [...prev, { role: Role.Bot, content: "" }]);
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
    if (isLoadingTyping || isCreatingChat) return;
    let currentChatId = chatId;
    if (!currentChatId || currentChatId === "0") {
      try {
        isCreatingChat = true;

        const res = await ChatAPI.creatNewChat({
          message: value,
        });
        if (res?.data) {
          currentChatId = res.data.id;
          router.push(`/c/${currentChatId}`);
          window.dispatchEvent(new CustomEvent("chat-created", { detail: { chat: res.data } }));
        }
      } catch (error) {
        console.error("❌ Failed to create new chat:", error);
        isCreatingChat = false;
        return;
      } finally {
        isCreatingChat = false;
      }
    }
    const userMsg = { role: Role.User, content: value };
    setMessages((prev) => [...prev, userMsg]);
    await msgDAO.create(
      { chat: currentChatId, role: Role.User, content: value },
      new Date().toISOString()
    );
    setMessages((prev) => [...prev, { role: Role.Bot, content: "" }]);
    let chunksString = "";
    const botContent = await fetchChatBotAPIResponse(value, (chunk: string) => {
      chunksString += chunk;
      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMsg = newMessages[newMessages.length - 1];
        if (lastMsg && lastMsg.role === Role.Bot) {
          newMessages[newMessages.length - 1] = {
            ...lastMsg,
            content: lastMsg.content + chunk,
          };
        }
        return newMessages;
      });
    });
    await msgDAO.create(
      { chat: currentChatId, role: Role.Bot, content: chunksString },
      new Date().toISOString()
    );
    if (botContent) {
      typingEffect(botContent, setMessages);

      setTimeout(
        async () => {
          await msgDAO.create(
            { chat: currentChatId, role: Role.Bot, content: botContent },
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
  console.log("🔑 chatId in HomeView:", chatId);
  useEffect(() => {
    if (!chatId) return;
    const fetchMessages = async () => {
      try {
        const res = await MessageAPI.getMessages({ chatId, size: 20 });
        const items = res?.data?.data || [];
        console.log("📩 Messages from API:", items);
        if (items.length > 0) {
          setMessages(
            items.map((item: { role: any; content: any }) => ({
              role: item.role,
              content: item.content,
            }))
          );
        } else {
          const data = await msgDAO.findAll();
          setMessages(
            data
              .filter((item) => item._data.chat === chatId)
              .map((item) => ({
                role: item._data.role,
                content: item._data.content,
              }))
          );
        }
      } catch (error) {
        setAlertMessage("Đã xảy ra lỗi khi tải tin nhắn.");

        // 3 giây sau tự động ẩn alert và chuyển trang
        setTimeout(() => {
          setAlertMessage("");
          router.push("/");
        }, 2000);

        console.error("❌ Error fetching messages:", error);
      }
    };
    fetchMessages();
  }, [chatId]);
  const hasMessages = messages.length > 0;
  return (
    <div className="flex-1 relative flex flex-col">
      <Header />
      <div className="w-full overflow-y-auto h-[90vh]">
        <div className="px-2 flex flex-col items-center justify-center w-full mx-auto">
          <div
            ref={containerRef}
            className="pt-12 pb-32 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-3xl"
          >
            {messages.map((msg, index) => (
              <ChatMessage key={index} label={msg.content} role={msg.role} />
            ))}

            {loading && <LoadingView />}

            <div ref={bottomRef} />
          </div>
          <div
            className={`flex flex-col items-center justify-center w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-3xl 
              ${
                hasMessages ? "absolute bottom-0 z-10" : "flex justify-center items-center h-[60vh]"
              }`}
          >
            <div className="w-full text-center">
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
      </div>
      <div>
        {/* Custom Alert màu xanh ở góc dưới phải */}
        {alertMessage && (
          <div className="fixed top-5 right-5 bg-red-500 text-white px-4 py-3 rounded shadow-lg animate-slide-in">
            {alertMessage}
          </div>
        )}
      </div>
    </div>
  );
}
