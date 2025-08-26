"use client";
import { Mode } from "@/constants/enum";
import URLS from "@/constants/urls";
import HistoryView from "@/views/history";
import { MessageSidebarContainer } from "@/views/message/sidebar";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export function SidebarLeftContainer() {
  const [sidebarMode, setSidebarMode] = useState<Mode>(Mode.BOT);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("sidebarMode") as Mode | null;
    if (saved) setSidebarMode(saved);
  }, []);

  useEffect(() => {
    let newMode: Mode = pathname.startsWith(URLS.MAIN.MESSAGES) ? Mode.USER : Mode.BOT;
    setSidebarMode(newMode);
    localStorage.setItem("sidebarMode", newMode);
  }, [pathname]);

  const handleSwitch = (newMode: Mode) => {
    setSidebarMode(newMode);
    if (newMode === Mode.BOT) router.push(URLS.MAIN.HOME);
    else router.push(URLS.MAIN.MESSAGES);
  };
  return (
    <aside className="flex flex-col">
      {sidebarMode === Mode.USER ? (
        <MessageSidebarContainer mode={sidebarMode} setMode={handleSwitch} />
      ) : (
        <HistoryView mode={sidebarMode} setMode={handleSwitch} />
      )}
    </aside>
  );
}
