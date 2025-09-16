import { ReactNode } from "react";
import HistoryView from "../history";
import { useUser } from "@/providers/user-provider";

export default function MainContainer({ children }: { children: ReactNode }) {
  const userId = useUser().user?.sub;
  console.log("userId", userId);
  return (
    <div className="flex w-full h-screen">
      <div className="w-1/2 h-full border-2">
        {userId ? (
          <HistoryView />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Vui lòng đăng nhập
          </div>
        )}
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
