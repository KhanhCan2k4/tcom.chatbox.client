import { Mode } from "@/constants/enum";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";
import { useAppProvider } from "@/providers/app-provider";
import { cn } from "@/utils/util";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ToggleSidebar() {
  const { mode, setMode } = useAppProvider();
  const router = useRouter();
  useEffect(() => {
    if (mode === Mode.User) {
      router.push(URLS.MAIN.MESSAGES);
    } else {
      router.push(URLS.MAIN.HOME);
    }
  }, [mode, router]);

  const toggle = () => {
    setMode(mode === Mode.Bot ? Mode.User : Mode.Bot);
  };

  return (
    <div
      onClick={toggle}
      className="relative flex items-center w-20 h-9 rounded-full cursor-pointer 
                 bg-gradient-to-r from-gray-100 to-gray-200 
                 dark:from-gray-800 dark:to-gray-700 p-1 shadow-inner"
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={cn(
          "absolute w-7 h-7 rounded-full shadow-md flex items-center justify-center",
          mode === Mode.Bot
            ? "left-1 bg-gradient-to-r from-blue-500 to-blue-600"
            : "right-1 bg-gradient-to-r from-emerald-500 to-emerald-600"
        )}
      >
        {mode === Mode.Bot ? (
          <Icons.Bot className="w-4 h-4 text-white" />
        ) : (
          <Icons.User className="w-4 h-4 text-white" />
        )}
      </motion.div>

      <div className="flex justify-between w-full text-xs font-semibold px-2 select-none">
        <span
          className={cn(
            "transition-colors",
            mode === Mode.Bot
              ? "text-blue-600 dark:text-blue-400"
              : "text-gray-500 dark:text-gray-400"
          )}
        >
          {mode !== Mode.Bot && "Bot"}
        </span>
        <span
          className={cn(
            "transition-colors",
            mode === Mode.Bot
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-gray-500 dark:text-gray-400"
          )}
        >
          {mode !== Mode.User && "User"}
        </span>
      </div>
    </div>
  );
}
