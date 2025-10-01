"use client";

// import Link from "next/link";
// import Image from "next/image";
import { cn, getFirstAndLast } from "@/utils/util";
import LastMessagePreview from "../../post/last-message-preview";
import URLS from "@/constants/urls";
import ChatMenu from "./chat-menu";
import ChatTime from "./chat-time";
import { useRef } from "react";
import { MdMailOutline } from "react-icons/md";

export type ChatItemProps = {
  chat: any;
  currentChatId?: string | null;
  userId: string;
  openMenuId: string | null;
  setOpenMenuId: (id: string | null) => void;
  onDelete: (chatId: string) => void;
  onRegister: (chat: any) => void;
};

export default function ChatItem({
  chat,
  currentChatId,
  userId,
  openMenuId,
  setOpenMenuId,
  onDelete,
  onRegister,
}: ChatItemProps) {
  const isActive = chat.id === currentChatId;
  const timerRef = useRef<any | null>(null);

  const handleTouchStart = () => {
    timerRef.current = setTimeout(() => {
      setOpenMenuId(chat.id);
    }, 500);
  };

  const handleTouchEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
  };

  return (
    <div
      key={chat.id}
      onClick={() => onRegister(chat)}
      className={cn(
        "flex cursor-pointer justify-between gap-3 p-3 transition rounded-lg group",
        isActive ? "bg-gray-100 dark:bg-gray-800" : "hover:bg-gray-100 dark:hover:bg-gray-800"
      )}
    >
      <div className="relative w-9 h-9">
        {chat.title === "default" ? (
          <></>
        ) : (
          // <Image
          //   src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(chat.receiver?.fullname) || "U"}`}
          //   alt={chat.title}
          //   width={40}
          //   height={40}
          //   className="rounded-full"
          // />
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
            <MdMailOutline size={24} />
          </div>
        )}
      </div>

      <div className={`flex-1 ${!chat.lastMessage ? "flex items-center" : ""} overflow-hidden`}>
        <div className={`flex justify-between items-center ${!chat.lastMessage ? "flex-1" : ""}`}>
          {chat.title == "default" ? (
            <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100">
              {chat.receiver?.fullname}
            </span>
          ) : (
            <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100 block">
              {chat.title}
            </span>
          )}

          <div className="flex items-center h-4">
            <div className={`${openMenuId === chat.id ? "block" : "hidden group-hover:block"} `}>
              <ChatMenu
                chatId={chat.id}
                openMenuId={openMenuId}
                setOpenMenuId={setOpenMenuId}
                onDelete={onDelete}
              />
            </div>
            <div className={`${openMenuId === chat.id ? "hidden" : "block group-hover:hidden"} `}>
              {chat.lastMessage?.createdAt && <ChatTime date={chat.lastMessage?.createdAt} />}
            </div>
          </div>
        </div>
        {chat.lastMessage && (
          <div className="flex justify-between items-center">
            <LastMessagePreview
              message={chat.lastMessage}
              currentUserId={userId!}
              isActive={isActive}
            />
            {chat.id !== currentChatId &&
              chat.lastMessage &&
              !chat.lastMessage?.isRead &&
              chat.lastMessage?.createdByUserId !== userId && (
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
          </div>
        )}
      </div>
    </div>
  );
}
