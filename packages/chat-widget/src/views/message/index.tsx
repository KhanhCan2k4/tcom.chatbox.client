"use client";
import React from "react";
import { MessageSidebarContainer } from "@views/message/sidebar";
import { useChat } from "@/providers/chat-provider";
import { Scope, useScope } from "../../providers/scope-provider";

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
          ${currentChat ? "block" : "hidden md:block"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
