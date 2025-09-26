"use client";
import { usePathname } from "next/navigation";
import React from "react";
import { MessageSidebarContainer } from "./sidebar";

export default function MessagesContainer({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isDetailPage = /^\/messages\/[^/]+$/.test(pathname);

  return (
    <div className="flex h-full">
      <aside
        className={`
      w-full md:w-[300px] shrink-0
      h-full md:min-h-screen
      ${isDetailPage ? "hidden md:block" : ""}
    `}
      >
        <MessageSidebarContainer />
      </aside>

      <main
        className={`
          flex-1 
          ${isDetailPage ? "block" : "hidden md:block"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
