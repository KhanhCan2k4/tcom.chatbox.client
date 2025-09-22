import { IChatHistoryItem } from "@/constants/interface";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react";

interface ChatBoxHistoryContextType {
  historyList: IChatHistoryItem[];
  setHistoryList: Dispatch<SetStateAction<IChatHistoryItem[]>>;
}
const ChatBoxHistoryContext = createContext<ChatBoxHistoryContextType | undefined>(undefined);

export const ChatBoxHistoryProvider = ({ children }: { children: ReactNode }) => {
  const [historyList, setHistoryList] = useState<IChatHistoryItem[]>([]);

  return (
    <ChatBoxHistoryContext.Provider
      value={{
        historyList,
        setHistoryList,
      }}
    >
      {children}
    </ChatBoxHistoryContext.Provider>
  );
};

export const useChatBoxHistory = () => {
  const context = useContext(ChatBoxHistoryContext);
  if (!context) {
    throw new Error("useChatBoxHistory must be used within ChatBoxHistoryProvider");
  }
  return context;
};
