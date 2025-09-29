"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChatAPI } from "@/apis/AChat";
import { useRouter } from "next/navigation";
import ModalCustom from "@/components/modal-custom";
import { IChatHistoryItem } from "@/constants/interface";
import { BiConversation } from "react-icons/bi";
import { IoCloseOutline } from "react-icons/io5";
import dayjs from "dayjs";
import isToday from "dayjs/plugin/isToday";
import { HighlightText } from "@/components/highlight-text";
import HistorySearchListSkeleton from "../skeletons/history-search-skeleton-list";

dayjs.extend(isToday);
type TSearchModalProps = {
  onClose: () => void;
  isOpen: boolean;
};

export default function SearchModal({ onClose, isOpen }: TSearchModalProps) {
  const [searchText, setSearchText] = useState("");
  const [historyList, setHistoryList] = useState<IChatHistoryItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  const FETCH_HISTORY_SIZE = 5;

  const fetchHistory = useCallback(
    async (reset = false) => {
      try {
        const items = await ChatAPI.search(reset ? 1 : page, searchText, FETCH_HISTORY_SIZE, 0);
        setHistoryList((prev) => (reset ? items : [...prev, ...items]));
        setHasMore(items.length > 0);
        setIsLoading(false);
      } catch (error) {
        console.log("Fetch history error", error);
        setIsLoading(false);
      }
    },
    [page, searchText]
  );

  const handleClickHistoryItem = async (id: string) => {
    onClose();
    router.push(`/c/${id}`);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (hasMore && target.scrollTop + target.clientHeight >= target.scrollHeight - 5) {
      setPage((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (page > 1) fetchHistory();
  }, [page]);

  useEffect(() => {
    if (!isOpen) return;
    setIsLoading(true);
    setHistoryList([]);
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      setPage(1);
      fetchHistory(true);
    }, 500);

    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [searchText, isOpen]);

  return (
    <ModalCustom
      size="2xl"
      title=""
      backgroundOverlay="bg-black/40"
      onClose={onClose}
      open={isOpen}
      backdrop="blur-2xl"
      modalBackground="bg-transparent"
    >
      <div className="w-full bg-white dark:bg-[#353535] rounded-2xl shadow-3xl border-1 border-gray-300 dark:border-gray-400 relative z-[1000] py-5">
        {/* seach bar header*/}
        <div className="flex gap-2 items-center px-5 pb-5 border-b-1 border-gray-400 mb-3">
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Search Conversation..."
            className="outline-0 w-full"
          />
          <button
            onClick={onClose}
            className="w-6 h-6 cursor-pointer rounded-full flex items-center justify-center dark:hover:bg-[#424242]"
          >
            <IoCloseOutline size={20} />
          </button>
        </div>

        <div className="px-2 h-60 overflow-y-auto" onScroll={handleScroll}>
          <div className="flex flex-col">
            {historyList.map((item, index) => {
              const date = dayjs(item.createdAt);
              return (
                <div
                  onClick={() => handleClickHistoryItem(item.id)}
                  key={index}
                  className="px-3 py-2 hover:bg-gray-300 dark:hover:bg-[#424242] flex items-center justify-start gap-3 rounded-xl cursor-pointer mb-2"
                >
                  <div className="w-8 h-8">
                    <BiConversation size={20} />
                  </div>

                  <div>
                    <h5 className="text-[14px] break-all">
                      {HighlightText(item.title || "", searchText)}
                    </h5>
                    <span className="text-[10px] dark:text-gray-300 text-gray-500">
                      {date.isToday()
                        ? `Hôm nay lúc ${date.format("HH:mm")}`
                        : date.format("DD/MM/YYYY HH:mm")}{" "}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          {isLoading && <HistorySearchListSkeleton />}
          {!isLoading && !hasMore && (
            <p className="text-[14px] text-gray-400 text-center">
              {page === 1 && historyList.length === 0
                ? searchText
                  ? "No results found."
                  : "You don't have any chat history yet."
                : ""}
            </p>
          )}
        </div>
      </div>
    </ModalCustom>
  );
}
