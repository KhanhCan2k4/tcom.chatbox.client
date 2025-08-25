import React, { ReactNode } from "react";
import { SidebarLeftContainer } from "@/views/sidebarleft";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex h-screen">
      <SidebarLeftContainer />
      <main className="flex-1 overflow-hidden">
        <div
          className="h-full flex-1 overflow-hidden
       bg-gray-50 dark:bg-gray-800 
       text-gray-900 dark:text-gray-100 
       transition-colors duration-300 p-6"
        >
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
