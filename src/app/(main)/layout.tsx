import HistoryView from "@/views/history";
import React, { ReactNode } from "react";

function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="w-full flex">
      <div className="flex">
        <HistoryView />
      </div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export default MainLayout;
