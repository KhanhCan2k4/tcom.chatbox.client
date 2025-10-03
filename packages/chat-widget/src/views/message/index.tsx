"use client";
import React, { useEffect } from "react";
import { MessageSidebarContainer } from "@chat-widget/views/message/sidebar";
import { useChat } from "@chat-widget/providers/chat-provider";
import { Scope, useScope } from "@chat-widget/providers/scope-provider";
import { ChatWidgetProps } from "@chat-widget/app/main";

export default function MessagesContainer({
  children,
  scope = "intenal",
  topSideBar,
  bottomSideBar,
}: {
  children: React.ReactNode;
} & ChatWidgetProps) {
  const pathname = window.location.pathname;
  const isDetailPage = /^\/messages\/[^/]+$/.test(pathname);
  const { currentChat } = useChat();
  const { setScope } = useScope();

  useEffect(() => setScope(scope), [scope]);

  return (
    <div className="flex h-full">
      <aside
        className={`
          shrink-0 h-full 
          ${
            scope === "external"
              ? "w-[400px]"
              : `w-full md:w-[400px] ${isDetailPage ? "hidden md:block" : ""}`
          }
        `}
      >
        <MessageSidebarContainer topSideBar={topSideBar} bottomSideBar={bottomSideBar} />
      </aside>

      <main
        className={`
          flex-1
          ${scope === "external" ? "block" : currentChat ? "block" : "hidden md:block"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
