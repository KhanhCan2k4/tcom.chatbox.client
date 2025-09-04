import { ReactNode } from "react";
import HistoryView from "../history";

export default function MainContainer({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full h-screen">
      <div className=" w-1/2 h-full border-2">
        <HistoryView />
      </div>
      <main className="w-1/2 h-full bg-white">
        <div
          className="h-full w-full text-gray-900 dark:text-gray-100 
        transition-colors duration-300"
        >
          {children}
        </div>
      </main>
    </div>
  );
}
