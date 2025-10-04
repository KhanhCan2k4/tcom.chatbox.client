import { ChatAPI } from "@/apis/AChat";
import HistoryItem from "@/components/history-item";
import { useChatBoxHistory } from "@/providers/chatbox-history-provider";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import DeleteChatModal from "../modals/delete-chat-modal";
import MoreModal from "../modals/more-modal";
import ChatsSkeleton from "../skeletons/chats-skeleton";

type ChatListProps = {
  isShown?: boolean;
};

export default function ChatList({ isShown = true }: ChatListProps) {
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const { historyList, setHistoryList } = useChatBoxHistory();
  const [cSelected, setCSelected] = useState<string | null>(null);
  const referenceEl = useRef<HTMLButtonElement | null>(null);
  const [selectedChatAction, setSelectdChatAction] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const chatId = params?.slug as string;
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const FETCH_HISTORY_SIZE = 20;
  const [isLoading, setIsLoading] = useState(true);
  const handleActive = (index: number) => {
    const chatId = historyList[index].id;
    setSelectdChatAction(chatId);
    router.push(`/c/${chatId}`);
  };

  const handleMoreClick = (e: React.MouseEvent<HTMLButtonElement>, index: number) => {
    setSelectdChatAction(historyList[index].id);
    referenceEl.current = e.currentTarget;
    setIsMoreOpen(true);
  };

  const handleRenameDone = async (id: string, newTitle: string) => {
    try {
      await ChatAPI.renameChat(id, newTitle);
      setHistoryList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, title: newTitle } : item))
      );
    } catch (error) {
      console.error("❌ Rename failed:", error);
    } finally {
      setSelectdChatAction(null);
      setRenamingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!isModalDeleteOpen) {
      setIsModalDeleteOpen(true);
      setIsMoreOpen(false);
      return;
    }
    try {
      await ChatAPI.deleteChat(id);
      setHistoryList((prev) => prev.filter((item) => item.id !== id));
      if (chatId && chatId === id) {
        router.replace("/");
      }
    } catch (error) {
      console.error("❌ Delete failed in component:", error);
    } finally {
      setIsModalDeleteOpen(false);
      setSelectdChatAction(null);
    }
  };

  const fetchHistory = useCallback(
    async (reset = false) => {
      try {
        const items = await ChatAPI.search(reset ? 1 : page, "", FETCH_HISTORY_SIZE, 0);
        setHistoryList((prev) => (reset ? items : [...prev, ...items]));
        setHasMore(items.length > 0);
        setIsLoading(false);
      } catch (error) {
        console.log("Fetch history error", error);
        setIsLoading(false);
      }
    },
    [page]
  );

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (hasMore && target.scrollTop + target.clientHeight >= target.scrollHeight - 5) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    fetchHistory(page == 1);
  }, [page]);

  useEffect(() => {
    if (page == 1) {
      setIsLoading(true);
    }
  }, []);

  useEffect(() => {
    if (chatId) {
      setCSelected(chatId);
      return;
    }
    setCSelected(null);
    setSelectdChatAction(null);
  }, [chatId]);

  useEffect(() => {
    let timeId = undefined;
    if (isShown) {
      setIsLoading(true);
      timeId = setTimeout(() => setIsLoading(false), 1000);
    }

    return () => {
      clearTimeout(timeId);
    };
  }, [isShown]);

  if (!isShown) {
    return <></>;
  }

  return (
    <>
      <span className="font-bold mx-6">Conversation History</span>
      <span className="font-bold mx-6">Conversation History</span>
      <div className="history flex-1 overflow-y-auto py-1 px-3" onScroll={handleScroll}>
        <div className="name w-full rounded-lg flex items-center py-0.5 mb-2"></div>
        <div className="listItem space-y-1 cursor-pointer">
          {historyList.map((item, index) => {
            return (
              <HistoryItem
                key={item.id}
                title={item.title || ""}
                isSelected={cSelected === item.id}
                isActive={item.id === selectedChatAction || item.id == renamingId}
                onClick={() => handleActive(index)}
                onMore={(e: React.MouseEvent<HTMLButtonElement>) => handleMoreClick(e, index)}
                isRenaming={renamingId === item.id}
                onRenameDone={(newTitle) => handleRenameDone(item.id, newTitle + "")}
              />
            );
          })}

          {isLoading ? (
            <ChatsSkeleton />
          ) : (
            !hasMore && (
              <p className="text-[14px] text-gray-400 text-center">
                <i>
                  {page === 1 && historyList.length === 0
                    ? "There is no conversations to display"
                    : historyList.length > FETCH_HISTORY_SIZE && "Nothing more to load"}
                </i>
              </p>
            )
          )}
        </div>
      </div>

      {/* modals */}
      {selectedChatAction && (
        <>
          <MoreModal
            onClose={() => {
              setSelectdChatAction(null);
              setIsMoreOpen(false);
              referenceEl.current = null;
            }}
            isOpen={isMoreOpen}
            x={
              (referenceEl && referenceEl.current?.getBoundingClientRect().left) ||
              0 + window.scrollX
            }
            y={
              (referenceEl && referenceEl.current?.getBoundingClientRect().top) ||
              0 + window.scrollY
            }
            historyId={selectedChatAction}
            onRename={(id) => setRenamingId(id)}
            onDelete={handleDelete}
          />
          <DeleteChatModal
            historyId={selectedChatAction}
            onDelete={handleDelete}
            isOpen={isModalDeleteOpen}
            onClose={() => {
              setIsModalDeleteOpen(false);
            }}
          />
        </>
      )}
    </>
  );
}
