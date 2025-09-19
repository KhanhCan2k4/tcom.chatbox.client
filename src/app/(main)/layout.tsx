import React, { ReactNode } from "react";
import HistoryView from "@/views/history";
import HomeView from "@/views/home";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex h-screen">
      <HistoryView />
      <main className="flex-1 overflow-hidden">
        <div
          className="h-full flex-1
       text-gray-900 dark:text-gray-100 
       transition-colors duration-300"
        >
          <HomeView />
          {/* {children} */}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
