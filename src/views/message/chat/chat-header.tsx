"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Image from "next/image";
import { useChat } from "@/providers/chat-provider";
import { useState } from "react";
import SearchSidebar from "../right-sidebar";
import ButtonCustom from "@/components/button";
import Icons from "@/constants/icons";
import { MdMailOutline } from "react-icons/md";

export default function ChatHeader() {
  const [open, setOpen] = useState(false);
  const { currentChat } = useChat();
  if (!currentChat) {
    return (
      <div className="flex items-center gap-3">
        <Skeleton circle width={35} height={35} />
        <Skeleton width={200} height={18} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 justify-between w-full">
      {currentChat.title == "default" ? (
        <div className="flex items-center gap-3 flex-1">
          <Image
            src={`https://avatar.iran.liara.run/username?username=${currentChat?.receiver?.fullname}`}
            alt={currentChat?.receiver?.fullname || ""}
            width={35}
            height={35}
            className="rounded-full"
            loading="eager"
          />
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {currentChat?.receiver?.fullname}
          </span>
        </div>
      ) : (
        <div className="flex gap-2 items-center">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white relative">
            <MdMailOutline size={24} />
            <div
              className={`w-3 h-3 ${currentChat?.isAccepted ? "bg-blue-500" : "bg-amber-300"} rounded-full absolute bottom-0 right-0 border-1 border-white`}
            ></div>
          </div>
          <div>
            <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100 block">
              {currentChat.title}
            </span>
            <span className="text-xs text-gray-500">ID:{currentChat.id}</span>
          </div>
        </div>
      )}
      <ButtonCustom
        icon={<Icons.SearchIcon className="size-5" />}
        onClick={() => setOpen(true)}
        variant="icon"
        color="gray"
      />
      <SearchSidebar open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
