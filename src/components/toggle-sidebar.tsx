import { Mode } from "@/constants/enum";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";
import { useAppProvider } from "@/providers/app-provider";
import { useUser } from "@/providers/user-provider";
import { cn, getFirstAndLast } from "@/utils/util";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export function ToggleSidebar() {
  const { mode, setMode } = useAppProvider();
  const { user } = useUser();
  const router = useRouter();
  const toggle = () => {
    if (mode === Mode.Bot) {
      setMode(Mode.User);
      router.push(URLS.MAIN.MESSAGES);
    } else {
      setMode(Mode.Bot);
      router.push(URLS.MAIN.HOME);
    }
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
          mode === Mode.Bot ? "left-1" : "right-1"
        )}
      >
        {mode === Mode.Bot ? (
          <Icons.TbMessageChatbot className="w-4 h-4 text-black" />
        ) : (
          <img
            src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(user?.fullname) || "U"}`}
            alt={user?.fullname}
            width={40}
            height={40}
            className="rounded-full"
          />
        )}
      </motion.div>

      <div className="flex justify-between w-full text-xs font-semibold px-2 select-none">
        <span className={"text-gray-500"}>{mode !== Mode.Bot && "Bot"}</span>
        <span className={"text-gray-500"}>{mode !== Mode.User && "User"}</span>
      </div>
    </div>
  );
}
