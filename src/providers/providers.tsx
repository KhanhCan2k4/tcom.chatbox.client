"use client";
import React, { ReactNode, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SocketProvider } from "./socket-provider";
import AppProvider from "./app-provider";
import { ChatProvider } from "./chat-provider";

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

const CustomProviders = combineProviders(SocketProvider, AppProvider, ChatProvider);

export default function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={queryClient}>
      <CustomProviders>{children}</CustomProviders>
    </QueryClientProvider>
  );
}
