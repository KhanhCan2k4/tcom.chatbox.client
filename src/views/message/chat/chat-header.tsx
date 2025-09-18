"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Image from "next/image";
import { getFirstAndLast } from "@/utils/util";
import { useChat } from "@/providers/chat-provider";

export default function ChatHeader() {
  const currentChat = useChat().currentChat;
  if (!currentChat) {
    return (
      <div className="flex items-center gap-3">
        <Skeleton circle width={35} height={35} />
        <Skeleton width={200} height={18} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Image
        src={`https://avatar.iran.liara.run/username?username=${
          getFirstAndLast(currentChat?.receiver?.fullname) || "U"
        }`}
        alt=""
        width={35}
        height={35}
        className="rounded-full"
      />
      <div className="flex flex-col">
        <span className="font-semibold text-gray-900 dark:text-gray-100">
          {currentChat?.receiver?.fullname}
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-100">
          {currentChat?.receiver?.email}
        </span>
      </div>
    </div>
  );
}
