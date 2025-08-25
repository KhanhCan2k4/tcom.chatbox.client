import Icons from "@/constants/icons";
import { SidebarMode } from "@/global/types";
import { cn } from "@/utils/util";
import { motion } from "framer-motion";

export function ToggleSidebar({
  mode,
  setMode,
}: {
  mode: SidebarMode;
  setMode: (m: SidebarMode) => void;
}) {
  const toggle = () => {
    setMode(mode === "chatbot" ? "user" : "chatbot");
  };

  return (
    <div
      onClick={toggle}
      className="relative flex items-center w-24 h-11 rounded-full cursor-pointer 
                 bg-gradient-to-r from-gray-100 to-gray-200 
                 dark:from-gray-800 dark:to-gray-700 p-1 shadow-inner"
    >
      {/* Nút trượt */}
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={cn(
          "absolute w-9 h-9 rounded-full shadow-md flex items-center justify-center",
          mode === "chatbot"
            ? "left-1 bg-gradient-to-r from-blue-500 to-blue-600"
            : "right-1 bg-gradient-to-r from-emerald-500 to-emerald-600"
        )}
      >
        {mode === "chatbot" ? (
          <Icons.Bot className="w-5 h-5 text-white" />
        ) : (
          <Icons.User className="w-5 h-5 text-white" />
        )}
      </motion.div>

      {/* Label trái/phải */}
      <div className="flex justify-between w-full text-xs font-semibold px-2 select-none">
        <span
          className={cn(
            "transition-colors",
            mode === "chatbot"
              ? "text-blue-600 dark:text-blue-400"
              : "text-gray-500 dark:text-gray-400"
          )}
        >
          Bot
        </span>
        <span
          className={cn(
            "transition-colors",
            mode === "user"
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-gray-500 dark:text-gray-400"
          )}
        >
          Người
        </span>
      </div>
    </div>
  );
}
