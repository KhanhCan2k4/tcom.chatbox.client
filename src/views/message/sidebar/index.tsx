"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import URLS from "@/constants/urls";
import { SidebarMode } from "@/global/types";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/util";
import { v4 } from "uuid";

export function MessageSidebar({
  mode,
  setMode,
}: {
  mode: SidebarMode;
  setMode: (m: SidebarMode) => void;
}) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <ToggleSidebar mode={mode} setMode={setMode} />
        <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-lg text-sm shadow hover:from-blue-600 hover:to-blue-700 transition">
          + New Chat
        </button>
      </div>

      {/* Search */}
      <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="text-gray-500 dark:text-gray-400">🔍</button>
      </div>

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {[
          {
            id: v4(),
            name: "Luy Robin",
            avatar: "/avatar1.png",
            lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
            time: "1m ago",
            unread: 2,
          },
          {
            id: v4(),
            name: "Jared Sunn",
            avatar: "/avatar2.png",
            lastMsg: "🎤 Voice message (01:15)",
            time: "1m ago",
            unread: 1,
          },
          {
            id: v4(),
            name: "Nika Jerrardo",
            avatar: "/avatar3.png",
            lastMsg: "Cicero famously orated against his political opponent Lucius...",
            time: "3d ago",
            unread: 0,
          },
          {
            id: v4(),
            name: "Luy Robin",
            avatar: "/avatar1.png",
            lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
            time: "1m ago",
            unread: 2,
          },
          {
            id: v4(),
            name: "Jared Sunn",
            avatar: "/avatar2.png",
            lastMsg: "🎤 Voice message (01:15)",
            time: "1m ago",
            unread: 1,
          },
          {
            id: v4(),
            name: "Nika Jerrardo",
            avatar: "/avatar3.png",
            lastMsg: "Cicero famously orated against his political opponent Lucius...",
            time: "3d ago",
            unread: 0,
          },
          {
            id: v4(),
            name: "Luy Robin",
            avatar: "/avatar1.png",
            lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
            time: "1m ago",
            unread: 2,
          },
          {
            id: v4(),
            name: "Jared Sunn",
            avatar: "/avatar2.png",
            lastMsg: "🎤 Voice message (01:15)",
            time: "1m ago",
            unread: 1,
          },
          {
            id: v4(),
            name: "Nika Jerrardo",
            avatar: "/avatar3.png",
            lastMsg: "Cicero famously orated against his political opponent Lucius...",
            time: "3d ago",
            unread: 0,
          },
          {
            id: v4(),
            name: "Luy Robin",
            avatar: "/avatar1.png",
            lastMsg: "Most of its text is made up from sections of Cicero's De finibus...",
            time: "1m ago",
            unread: 2,
          },
          {
            id: v4(),
            name: "Jared Sunn",
            avatar: "/avatar2.png",
            lastMsg: "🎤 Voice message (01:15)",
            time: "1m ago",
            unread: 1,
          },
          {
            id: v4(),
            name: "Nika Jerrardo",
            avatar: "/avatar3.png",
            lastMsg: "Cicero famously orated against his political opponent Lucius...",
            time: "3d ago",
            unread: 0,
          },
        ].map((chat) => (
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
                src={`https://i.pravatar.cc/150?img=3`}
                alt=""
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
