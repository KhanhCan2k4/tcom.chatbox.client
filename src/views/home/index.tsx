"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/views/home/header";
import ChatMessage from "@/components/chat-message";
import { ChatBotAPIResponse } from "@/apis/AChatBot";
import { Role } from "@/constants/enum";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import MessageInput from "@/components/message-input";
import { MessageAPI } from "@/apis/AMessage";
import { ChatAPI } from "@/apis/AChat";
import RequiredLoginModal from "./modals/required-login-modal";
import { CustomError } from "@/utils/custom-error";
import HttpStatusCode from "@/utils/http-status-code";
import { useChatBoxHistory } from "@/providers/chatbox-history-provider";
import { IChatHistoryItem } from "@/constants/interface";
import ToastCustom from "@/components/toast-custom";
import { useToast } from "@/providers/toast-provider";
import { TFetchChatBotCallbacks } from "@/constants/types";
import Greeting from "../home/greeting";
import ModeItem from "./mode-item";
import { useUser } from "@/providers/user-provider";
import { AnimatePresence, motion } from "framer-motion";

interface IMessage {
  role: Role;
  content: string;
  error?: string;
}

export default function HomeView() {
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [isLoadingTyping, setIsLoadingTyping] = useState(false);
  const router = useRouter();
  const params = useParams();
  const chatId = params?.slug as string;
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [queueResponseMessage, setQueueResponseMessage] = useState<string[]>([]);
  const [currentDisplayResponse, setCurrentDisplayResponse] = useState("");
  const [isOpenLoginModal, setIsOpenLoginModal] = useState<boolean>(false);
  const { setHistoryList } = useChatBoxHistory();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  const { user } = useUser();
  const { addToast } = useToast();
  const DURATION_CHAT_NOT_EXTITS = 3000;
  const DELAY_TO_MESSAGES = 1000;
  const TYPING_SPEED = 5;
  const MODES = [
    {
      key: "chatbot",
      name: "TCOM chatbot AI",
      description: "Quick support with available resources",
    },
    {
      key: "admin-support",
      name: "TCOM Admin Support",
      description: " Detailed answers to questions",
    },
  ];
  const [seletedMode, setSelectedMode] = useState<string | null>(null);
  const [isNewSupport, setIsNewSupport] = useState<boolean>(false);
  const fetchChatBotAPIResponse = async (
    userMessage: string,
    callbacks: TFetchChatBotCallbacks
  ) => {
    setLoading(true);
    setIsLoadingTyping(true);
    try {
      const response = await ChatBotAPIResponse(userMessage, chatId, {
        onCreated: callbacks.onCreated,
        onDelta: callbacks.onDelta,
        onCompleted: (final) => {
          callbacks.onCompleted?.(final);
        },
        onError: (err) => {
          setLoading(false);
          setIsLoadingTyping(false);
          callbacks.onError?.(err);
        },
      });
      return response;
    } catch (error) {
      setLoading(false);
      setIsLoadingTyping(false);
      if (error instanceof CustomError) {
        callbacks.onError?.(error.message);
        if (error.code === HttpStatusCode.UNAUTHORIZED) {
          setIsOpenLoginModal(true);
        }
      }
    }
  };
  const handleSend = async (value: string) => {
    if (isLoadingTyping) return;
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    const userMsg = { role: Role.User, content: value };
    setMessages((prev) => [...prev, userMsg]);
    setCurrentDisplayResponse("");
    if (seletedMode === MODES[1].key) {
      setMessages((prev) => [...prev, { role: Role.Bot, content: "Connecting you to admin ..." }]);
      await createNewChatSupport(value);
      return;
    }
    setMessages((prev) => [...prev, { role: Role.Bot, content: "" }]);
    let chunksString = "";
    await fetchChatBotAPIResponse(value, {
      onCreated: (newChatChatId) => {
        if (!chatId && newChatChatId) {
          const newUrl = `/c/${newChatChatId}`;
          router.push(newUrl);
          const newChatItem = {
            id: newChatChatId,
            title: value.slice(0, 50),
          } as IChatHistoryItem;
          setHistoryList((prev) => [newChatItem, ...prev]);
        }
      },
      onDelta: ({ chatId, content }) => {
        chunksString += content;
        if (content.length < 100) {
          setQueueResponseMessage((prev) => [...prev, content]);
        } else if (content.length < 300) {
          const parts: string[] = [];
          for (let i = 0; i < content.length; i += 3) {
            parts.push(content.slice(i, i + 3));
          }
          setQueueResponseMessage((prev) => [...prev, ...parts]);
        } else {
          setQueueResponseMessage((prev) => [...prev, ...content]);
        }
      },
      onCompleted: ({ chatId, content }) => {
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg && lastMsg.role === Role.Bot) {
            newMessages[newMessages.length - 1] = {
              ...lastMsg,
              content: chunksString,
            };
          }
          return newMessages;
        });
      },
      onError: (error) => {
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg && lastMsg.role === Role.Bot) {
            newMessages[newMessages.length - 1] = {
              ...lastMsg,
              content: error,
              error: error,
            };
          }
          return newMessages;
        });
      },
    });
  };

  useEffect(() => {
    if (queueResponseMessage.length === 0) {
      setLoading(false);
      setIsLoadingTyping(false);
      return;
    }
    const interval = setInterval(() => {
      setCurrentDisplayResponse((prev) => prev + queueResponseMessage[0]);
      setQueueResponseMessage((prev) => prev.slice(1));
    }, TYPING_SPEED);
    return () => clearInterval(interval);
  }, [queueResponseMessage]);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (!mode || !MODES.find((m) => m.key === mode)) {
      setSelectedMode(MODES[0].key);
    } else {
      setSelectedMode(mode);
    }
  }, [mode]);

  const handleSelectMode = (mode: string) => {
    const params = new URLSearchParams(searchParams.toString());
    setSelectedMode(mode);
    params.set("mode", mode);
    router.push("?" + params.toString());
  };

  const checkExitsChat = async (chatId: string) => {
    try {
      await ChatAPI.getChat(chatId);
      await getMessages(chatId);
    } catch (error) {
      addToast({
        message: `Unable to load conversation ${chatId}`,
        position: "top-center",
        type: "error",
        duration: DURATION_CHAT_NOT_EXTITS,
      });
      router.replace("/");
    }
  };

  const getMessages = async (chatId: string) => {
    try {
      const res = await MessageAPI.getMessages({ chatId, size: 20 });
      const items = res.data.messages
        ?.map((item) => {
          return {
            content: item.content,
            role: item.createdByUserId ? Role.User : Role.Bot,
          };
        })
        .reverse();
      setMessages(items);
    } catch (error) {
      console.error("❌ Error fetching messages:", error);
    }
  };

  const createNewChatSupport = async (value: string) => {
    try {
      const data = await ChatAPI.createNewSupportChat({
        message: value,
      });

      setTimeout(() => {
        setMessages((prev) => {
          const newMessages = [...prev];
          const lastMsg = newMessages[newMessages.length - 1];
          if (lastMsg && lastMsg.role === Role.Bot) {
            newMessages[newMessages.length - 1] = {
              ...lastMsg,
              content: "Navigate to support page ...",
            };
          }
          return newMessages;
        });
      }, DELAY_TO_MESSAGES);

      setTimeout(() => {
        router.push(`/messages/${data.id}`);
      }, DELAY_TO_MESSAGES);
    } catch (error) {
      console.log("error", error);
      addToast({
        message: "Try again",
        position: "top-center",
        type: "error",
      });
    }
  };

  useEffect(() => {
    if (!chatId) {
      setMessages([]);
    }
    if (chatId && !loading) {
      checkExitsChat(chatId);
    }
  }, [chatId]);

  const hasMessages = messages.length > 0;
  return (
    <div className="h-screen relative flex flex-col dark:bg-[#212121]">
      <Header />
      <div className="w-full">
        <div className="px-2 flex flex-col items-center justify-center w-full mx-auto">
          <div className="relative pt-12 h-[calc(90vh-80px)] flex flex-col w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-3xl">
            <div ref={containerRef} className="scrollbar-hidden pb-10 overflow-auto">
              {messages.map((msg, index) => {
                return (
                  <ChatMessage
                    error={msg.error}
                    isComplated={!loading || index < messages.length - 1}
                    key={index}
                    isLoading={seletedMode === MODES[1].key}
                    label={
                      !loading || index < messages.length - 1 ? msg.content : currentDisplayResponse
                    }
                    role={msg.role}
                  />
                );
              })}
              <div ref={bottomRef} />
            </div>
            {hasMessages && (
              <div
                className={`absolute bottom-[-1px] left-0 w-full h-32 bg-gradient-to-t from-white/80 dark:from-[#212121]/80 to-transparent pointer-events-none`}
              ></div>
            )}
          </div>
          <div
            className={`flex flex-col absolute items-center justify-center w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-3xl 
              transition-all duration-500 ease-in-out transform pb-5
                  ${chatId || hasMessages ? "bottom-0 z-10 top-auto left-1/2 -translate-x-1/2 translate-y-0" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}`}
          >
            <div className="w-full text-center">
              {!chatId && !hasMessages && <Greeting />}
              <AnimatePresence>
                {!chatId && !hasMessages && user && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="rounded-xl shadow-xl mb-5 text-start bg-[#f0f4f9] overflow-hidden border-1 border-gray-300"
                  >
                    <h4 className="text-gray-500 font-bold mb-3 px-4 pt-3">
                      Choose mode conversation
                    </h4>
                    {MODES.map((mode, index) => (
                      <ModeItem
                        key={index}
                        isActice={seletedMode === mode.key}
                        onClick={() => handleSelectMode(mode.key)}
                        name={mode.name}
                        description={mode.description}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
              {seletedMode && (
                <MessageInput
                  disabled={isNewSupport}
                  placeholder="Ask me something..."
                  onSend={handleSend}
                  isLoadingTyping={isLoadingTyping}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <RequiredLoginModal isOpen={isOpenLoginModal} />
      <ToastCustom />
    </div>
  );
}
