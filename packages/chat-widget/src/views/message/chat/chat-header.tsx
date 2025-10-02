"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useChat } from "@chat-widget/providers/chat-provider";
import { useState } from "react";
import SearchSidebar from "@chat-widget/views/message/right-sidebar";
import ButtonCustom from "@chat-widget//components/button";
import Icons from "@chat-widget//constants/icons";
import { MdMailOutline, MdOutlineContactSupport, MdOutlineMailOutline } from "react-icons/md";
import { useScope } from "@chat-widget/providers/scope-provider";
import dayjs from "dayjs";

export default function ChatHeader() {
  const [open, setOpen] = useState(false);
  const { scope } = useScope();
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
      <button className="w-10 h-10 flex justify-center items-center mr-2 cursor-pointer group relative">
        <MdOutlineContactSupport size={20} />

        <div
          className="absolute top-full left-0 mt-2 shadow bg-white border border-gray-300 w-[250px] h-[200px] flex flex-col rounded-xl overflow-hidden 
                        opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10"
        >
          <div className="h-30 w-full bg-gradient-to-r from-violet-200 to-pink-200 relative">
            <img
              src={`https://avatar.iran.liara.run/username?username=${currentChat?.receiver?.fullname}`}
              className="w-15 h-15 object-cover rounded-full absolute top-[50%] translate-y-0.5 left-2 border-2 border-white"
            />
          </div>
          <div className="h-full w-full pt-[calc(3.75rem/2)] px-3">
            <h5 className="text-black font-medium mb-2 text-start">
              {currentChat?.receiver?.fullname}
            </h5>
            <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
              <MdOutlineMailOutline size={20} />
              <span>{currentChat?.receiver?.email}</span>
            </div>
          </div>
        </div>
      </button>

      {scope === "external" ? (
        <div className="flex items-center gap-3 flex-1">
          <img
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
            <img
              src={`https://avatar.iran.liara.run/username?username=${currentChat?.receiver?.fullname}`}
              alt={currentChat?.receiver?.fullname || ""}
              width={35}
              height={35}
              className="rounded-full"
              loading="eager"
            />
          </div>
          <div>
            <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100 block">
              {currentChat.receiver?.fullname}
            </span>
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
