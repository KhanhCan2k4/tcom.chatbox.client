"use client";
import { Role } from "@/constants/enum";
import URLS from "@/constants/urls";
import HistoryView from "@/views/history";
import { MessageSidebarContainer } from "@/views/message/sidebar";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export function SidebarLeftContainer() {
  const [sidebarMode, setSidebarMode] = useState<Role>(Role.BOT);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("sidebarMode") as Role | null;
    if (saved) setSidebarMode(saved);
  }, []);

  useEffect(() => {
    let newMode: Role = pathname.startsWith(URLS.MAIN.MESSAGES) ? Role.USER : Role.BOT;
    setSidebarMode(newMode);
    localStorage.setItem("sidebarMode", newMode);
  }, [pathname]);

  const handleSwitch = (newMode: Role) => {
    setSidebarMode(newMode);
    if (newMode === Role.BOT) router.push(URLS.MAIN.HOME);
    else router.push(URLS.MAIN.MESSAGES);
  };
  return (
    <aside className="flex flex-col">
      {sidebarMode === Role.USER ? (
        <MessageSidebarContainer mode={sidebarMode} setMode={handleSwitch} />
      ) : (
        <HistoryView mode={sidebarMode} setMode={handleSwitch} />
      )}
    </aside>
  );
}
