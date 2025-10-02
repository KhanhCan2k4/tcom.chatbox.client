"use client";
import React, { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SocketProvider } from "@chat-widget/providers/socket-provider";
import { ChatProvider } from "@chat-widget/providers/chat-provider";
import { UserProvider } from "@chat-widget/providers/user-provider";
import { MessageProvider } from "@chat-widget/providers/unread-messages";
import { ToastProvider } from "@chat-widget/providers/toast-provider";
import MessagesProvider from "@chat-widget/providers/messages-provider";
import { ScopeProvider } from "@chat-widget/providers/scope-provider";

const combineProviders = (...providers: React.ComponentType<{ children: ReactNode }>[]) =>
  providers.reduce(
    (Combined, Provider) =>
      ({ children }: { children: ReactNode }) => (
        <Combined>
          <Provider>{children}</Provider>
        </Combined>
      ),
    ({ children }: { children: ReactNode }) => <>{children}</>
  );

const CustomProviders = combineProviders(
  UserProvider,
  SocketProvider,
  MessageProvider,
  ChatProvider,
  ToastProvider,
  MessagesProvider,
  ScopeProvider
);

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <CustomProviders>{children}</CustomProviders>
    </QueryClientProvider>
  );
}
