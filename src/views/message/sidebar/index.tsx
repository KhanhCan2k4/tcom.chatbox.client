"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import URLS from "@/constants/urls";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/util";
import Icons from "@/constants/icons";
import ButtonCustom from "@/components/button";

export function MessageSidebarContainer() {
  const chatList = [
    {
      id: "1",
      name: "Luy Robin",
      avatar: "https://i.pravatar.cc/150?img=1",
      lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
      time: "1m ago",
      unread: 2,
    },
    {
      id: "2",
      name: "Jared Sunn",
      avatar: "https://i.pravatar.cc/150?img=2",
      lastMsg: "🎤 Voice message (01:15)",
      time: "1m ago",
      unread: 1,
    },
    {
      id: "3",
      name: "Nika Jerrardo",
      avatar: "https://i.pravatar.cc/150?img=3",
      lastMsg: "Cicero famously orated against his political opponent Lucius...",
      time: "3d ago",
      unread: 0,
    },
    {
      id: "4",
      name: "Luy Robin",
      avatar: "https://i.pravatar.cc/150?img=4",
      lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
      time: "1m ago",
      unread: 2,
    },
    {
      id: "5",
      name: "Jared Sunn",
      avatar: "https://i.pravatar.cc/150?img=5",
      lastMsg: "🎤 Voice message (01:15)",
      time: "1m ago",
      unread: 1,
    },
    {
      id: "6",
      name: "Nika Jerrardo",
      avatar: "/https://i.pravatar.cc/150?img=5",
      lastMsg: "Cicero famously orated against his political opponent Lucius...",
      time: "3d ago",
      unread: 0,
    },
    {
      id: "7",
      name: "Luy Robin",
      avatar: "https://i.pravatar.cc/150?img=7",
      lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
      time: "1m ago",
      unread: 2,
    },
    {
      id: "8",
      name: "Jared Sunn",
      avatar: "/https://i.pravatar.cc/150?img=8",
      lastMsg: "🎤 Voice message (01:15)",
      time: "1m ago",
      unread: 1,
    },
    {
      id: "9",
      name: "Nika Jerrardo",
      avatar: "/https://i.pravatar.cc/150?img=4",
      lastMsg: "Cicero famously orated against his political opponent Lucius...",
      time: "3d ago",
      unread: 0,
    },
    {
      id: "10",
      name: "Luy Robin",
      avatar: "https://i.pravatar.cc/150?img=10",
      lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
      time: "1m ago",
      unread: 2,
    },
    {
      id: "11",
      name: "Jared Sunn",
      avatar: "https://i.pravatar.cc/150?img=11",
      lastMsg: "🎤 Voice message (01:15)",
      time: "1m ago",
      unread: 1,
    },
    {
      id: "12",
      name: "Nika Jerrardo",
      avatar: "https://i.pravatar.cc/150?img=12",
      lastMsg: "Cicero famously orated against his political opponent Lucius...",
      time: "3d ago",
      unread: 0,
    },
  ];

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="p-3 flex justify-between items-center border-b border-gray-200 dark:border-gray-700">
        <ToggleSidebar />
        <ButtonCustom
          variant="outline"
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

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {chatList.map((chat) => (
          <Link
            key={chat.id}
            href={URLS.MAIN.MESSAGE_DETAIL(chat.id)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition",
              chat.unread > 0 && "bg-blue-50 dark:bg-blue-900/20"
            )}
          >
            <div className="relative w-10 h-10">
              <Image
                src="https://i.pravatar.cc/150?img=12"
                alt={chat.name}
                width={40}
                height={40}
                className="rounded-full"
              />
              {chat.unread > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {chat.unread}
                </span>
              )}
            </div>

            <div className="flex-1 overflow-hidden">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-900 dark:text-gray-100">{chat.name}</span>
                <span className="text-xs text-gray-400">{chat.time}</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{chat.lastMsg}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
