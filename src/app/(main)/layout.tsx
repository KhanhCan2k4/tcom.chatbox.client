"use client";
import React, { ReactNode, useEffect, useState } from "react";
import HistoryView from "@/views/history";
import { MessageSidebar } from "@/views/message/sidebar";
import { motion } from "framer-motion";
import { SidebarMode } from "@/global/types";
import { usePathname, useRouter } from "next/navigation";
import URLS from "@/constants/urls";

function MainLayout({ children }: { children: ReactNode }) {
  const [sidebarMode, setSidebarMode] = useState<SidebarMode>("chatbot");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("sidebarMode") as SidebarMode | null;
    if (saved) setSidebarMode(saved);
  }, []);

  useEffect(() => {
    let newMode: SidebarMode = pathname.startsWith(URLS.MAIN.MESSAGES) ? "user" : "chatbot";
    setSidebarMode(newMode);
    localStorage.setItem("sidebarMode", newMode);
  }, [pathname]);

  const handleSwitch = (newMode: SidebarMode) => {
    setSidebarMode(newMode);
    if (newMode === "chatbot") router.push(URLS.MAIN.HOME);
    else router.push(URLS.MAIN.MESSAGES);
  };

  return (
    <div className="w-full flex h-screen">
      <aside className="flex flex-col">
        {sidebarMode === "user" ? (
          <MessageSidebar mode={sidebarMode} setMode={handleSwitch} />
        ) : (
          <HistoryView mode={sidebarMode} setMode={handleSwitch} />
        )}
      </aside>

      <motion.div
        layout
        className="flex-1 overflow-hidden
                   bg-gray-50 dark:bg-gray-800 
                   text-gray-900 dark:text-gray-100 
                   transition-colors duration-300 p-6"
      >
        {children}
      </motion.div>
    </div>
  );
}

export default MainLayout;
