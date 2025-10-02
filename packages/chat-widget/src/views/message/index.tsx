"use client";
import React from "react";
import { MessageSidebarContainer } from "@chat-widget/views/message/sidebar";
import { useChat } from "@chat-widget/providers/chat-provider";
import { Scope, useScope } from "@chat-widget/providers/scope-provider";

export default function MessagesContainer({
  children,
  scope = "intenal",
}: {
  children: React.ReactNode;
  scope?: Scope;
}) {
  const pathname = window.location.pathname;
  const isDetailPage = /^\/messages\/[^/]+$/.test(pathname);
  const { currentChat } = useChat();
  const { setScope } = useScope();
  setScope(scope);

  return (
    <div className="flex h-full">
      <aside
        className={`
          shrink-0 h-full 
          ${
            scope === "external"
              ? "w-[300px]"
              : `w-full md:w-[300px] ${isDetailPage ? "hidden md:block" : ""}`
          }
        `}
      >
        <MessageSidebarContainer />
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
