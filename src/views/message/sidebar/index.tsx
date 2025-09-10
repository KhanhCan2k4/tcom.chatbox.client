"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import URLS from "@/constants/urls";
import Link from "next/link";
import Image from "next/image";
import { cn, getFirstAndLast } from "@/utils/util";
import Icons from "@/constants/icons";
import ButtonCustom from "@/components/button";
import { ChatAPI } from "@/apis/Achat";
import SIZE from "@/constants/size";
import { useEffect, useRef, useState } from "react";
import { Chat } from "@/models/chat";
import { useChat } from "@/providers/chat-provider";
import { useSocket } from "@/providers/socket-provider";
import { useUser } from "@/providers/user-provider";
import MessageSidebarSkeleton from "./skeleton";

export function MessageSidebarContainer() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const socket = useSocket();
  const { setCurrentChat } = useChat();
  const userId = useUser().user?.sub;

  const fetchChat = async (pageNumber: number) => {
    setLoading(true);
    const res = await ChatAPI.getChats({
      page: pageNumber,
      size: SIZE.CHAT,
      type: 1,
    });

    const chatData = res.data.data;

    if (pageNumber === 1) {
      setChats(chatData);
    } else {
      if (chatData.length > 0) {
        setChats((prev) => [...prev, ...chatData]);
      }
    }

    if (!chatData || chatData.length < SIZE.CHAT) {
      setHasMore(false);
    }

    setLoading(false);
  };

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || !hasMore) return;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) {
      setPage((prev) => prev + 1);
    }
  };

  const handleChatRegister = (chat: Chat) => {
    setCurrentChat(chat);
    socket.emit("register", { userId: userId });
  };

  useEffect(() => {
    fetchChat(1);
  }, []);

  useEffect(() => {
    if (page > 1) {
      fetchChat(page);
    }
  }, [page]);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="p-3 flex flex-col justify-between items-start gap-3 border-b border-gray-200 dark:border-gray-700">
        <ToggleSidebar />
        <ButtonCustom
          variant="pill"
          icon={<Icons.AddIcon className="size-5" />}
          label="New Chat"
          size="sm"
          color="blue"
        />
      </div>

      <div className="relative w-full p-3 border-b border-gray-200 dark:border-gray-700">
        <input
          type="text"
          placeholder="Search documents..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
        focus:border-blue-500 outline-none transition-all"
        />
        <Icons.SearchIcon
          className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-blue-500 cursor-pointer"
          onClick={() => {
            console.log(1);
          }}
        />
      </div>

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-3 space-y-3"
      >
        {loading ? (
          <MessageSidebarSkeleton count={5} />
        ) : (
          <>
            {chats.map((chat) => {
              return (
                <Link
                  key={chat.id}
                  href={URLS.MAIN.MESSAGE_DETAIL(chat.id)}
                  onClick={() => handleChatRegister(chat)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                  )}
                >
                  <div className="relative w-10 h-10">
                    <Image
                      src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(chat.receiver?.fullname) || "U"}`}
                      alt={chat.title}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {chat.receiver?.fullname}
                      </span>
                      {/* <span className="text-xs text-gray-400">{chat.createdAt}</span> */}
                    </div>
                    {/* <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{chat.lastMsg}</p> */}
                  </div>
                </Link>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
