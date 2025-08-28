"use client";
import { Mode } from "@/constants/enum";
import { TMode } from "@/constants/types";
import URLS from "@/constants/urls";
import { usePathname } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext<TMode | undefined>(undefined);

const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [mode, setMode] = useState<Mode>(Mode.User);
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem("sidebarMode") as Mode | null;
    if (saved === Mode.Bot || saved === Mode.User) {
      setMode(saved);
    }
  }, []);

  useEffect(() => {
    if (!pathname) return;
    const newMode: Mode = pathname.startsWith(URLS.MAIN.MESSAGES) ? Mode.User : Mode.Bot;
    setMode(newMode);
  }, [pathname]);

  useEffect(() => {
    localStorage.setItem("sidebarMode", mode);
  }, [mode]);

  return <AppContext.Provider value={{ mode, setMode }}>{children}</AppContext.Provider>;
};

export default AppProvider;

export const useAppProvider = (): TMode => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppProvider must be used within an AppProvider");
  }
  return context;
};
