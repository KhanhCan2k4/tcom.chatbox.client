import React, { ReactNode } from "react";
import Link from "next/link";

export default function MessageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      <section className="w-80 bg-white border-r flex flex-col">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="font-bold">Chats</h2>
          <button className="bg-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-blue-600">
            + New Chat
          </button>
        </div>
        <div className="p-4 border-b flex items-center gap-2">
          <input
            type="text"
            placeholder="Search..."
            className="flex-1 border rounded-lg px-3 py-1 text-sm focus:outline-blue-500"
          />
          <button className="text-gray-500">🔍</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <Link href="/message/luy" className="block p-3 rounded-lg border hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Luy Robin</span>
              <span className="text-xs text-gray-400">1m ago</span>
            </div>
            <p className="text-sm text-gray-600 truncate">
              Most of its text is made up from sections...
            </p>
          </Link>
          <Link href="/message/jared" className="block p-3 rounded-lg border hover:bg-gray-50">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Jared Sunn</span>
              <span className="text-xs text-gray-400">1m ago</span>
            </div>
            <p className="text-sm text-gray-600">Voice message (0:15)</p>
          </Link>
          <Link
            href="/message/nika"
            className="block p-3 rounded-lg border bg-blue-50 hover:bg-blue-100"
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">Nika Jerardo</span>
              <span className="text-xs text-gray-400">3d ago</span>
            </div>
            <p className="text-sm text-gray-600 truncate">
              Cicero famously orated against his political opponent...
            </p>
          </Link>
        </div>
      </section>
      <section className="flex-1 flex flex-col">{children}</section>
    </div>
  );
}
