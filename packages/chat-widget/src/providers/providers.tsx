"use client";
import React, { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SocketProvider } from "./socket-provider";
import { ChatProvider } from "./chat-provider";
import { UserProvider } from "./user-provider";
import { MessageProvider } from "./unread-messages";
import { ToastProvider } from "./toast-provider";
import MessagesProvider from "./messages-provider";
import { ScopeProvider } from "./scope-provider";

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
