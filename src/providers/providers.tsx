"use client";
import React, { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SocketProvider } from "./socket-provider";
import AppProvider from "./app-provider";
import { ChatProvider } from "./chat-provider";
import { UserProvider } from "./user-provider";
import { MessageProvider } from "./unread-messages";
import { ChatBoxHistoryProvider } from "./chatbox-history-provider";
import { ToastProvider } from "./toast-provider";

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
  AppProvider,
  ChatBoxHistoryProvider,
  ToastProvider
);

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <CustomProviders>{children}</CustomProviders>
    </QueryClientProvider>
  );
}
