import React, { ReactNode } from "react";
import { SidebarLeftContainer } from "@/views/sidebarleft";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex">
      <SidebarLeftContainer />
      <main className="flex-1">
        <div
          className="h-full flex-1
       text-gray-900 dark:text-gray-100 
       transition-colors duration-300"
        >
          {children}
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
