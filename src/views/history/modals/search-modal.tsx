"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import logo from "@assets/message.png";
import HistoryItem from "@/components/history-item";
import Icons from "@/constants/icons";
import axios from "axios";
import { ChatAPI } from "@/apis/Achat";
import { useRouter } from "next/navigation";

type TSearchModalProps = {
  onClose: () => void;
};

export default function SearchModal({ onClose }: TSearchModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [searchText, setSearchText] = useState("");
  const [historyList, setHistoryList] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const size = 6;
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);
  const fetchHistory = async (pageNum: number, searchKeyword: string) => {
    if (!hasMore && pageNum !== 1) return;
    setIsLoading(true);
    try {
      const items = await ChatAPI.search(pageNum, searchKeyword, size, 0);
      if (pageNum === 1) {
        setHistoryList(items);
      } else {
        setHistoryList((prev) => [...prev, ...items]);
      }
      setHasMore(items.length >= size);
    } catch (err) {
      console.error("❌ Fetch history failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      setPage(1);
      fetchHistory(1, searchText);
    }, 500);
    return () => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
    };
  }, [searchText]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (hasMore && target.scrollTop + target.clientHeight >= target.scrollHeight - 5) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchHistory(nextPage, searchText);
    }
  };
  return (
    <div
      ref={modalRef}
      className="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2
                 bg-gray-100 dark:bg-gray-900 border border-gray-600 shadow-lg
                 rounded-lg w-220 p-4 z-50"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold dark:text-white">Search Conversation</h2>
        <button onClick={onClose} className="dark:text-white text-2xl">
          <Icons.IoIosCloseCircle />
        </button>
      </div>
      <div className="relative w-full mb-2">
        <input
          type="text"
          placeholder="Search..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="w-full p-2 pr-12 border rounded-md border-gray-600
                     dark:text-white dark:placeholder-white bg-white dark:bg-gray-700"
        />
        <button className="absolute right-1 top-1/2 -translate-y-1/2 dark:text-white text-xl p-1">
          <Icons.IoSearchSharp />
        </button>
      </div>
      <div
        className="result space-y-1 dark:text-white overflow-y-auto max-h-60"
        onScroll={handleScroll}
      >
        {historyList.length === 0 && !isLoading ? (
          <div className="noResult flex flex-col items-center justify-center">
            <label className="mb-2 mt-12 dark:text-white font-medium">No result</label>
            <div className="flex items-center justify-center h-20 w-20">
              <Image src={logo} alt="logo" className="rounded-full object-contain" />
            </div>
          </div>
        ) : (
          <>
            {historyList.map((item, index) => (
              <HistoryItem
                key={item.id || index}
                title={item.title || `Chat ${index + 1}`}
                isSelected={false}
                onClick={() => {
                  router.push(`/c/${item.id}`);
                  window.dispatchEvent(
                    new CustomEvent("chat-selected", { detail: { chatId: item.id } })
                  );
                  onClose();
                }}
              />
            ))}
            {isLoading && hasMore && (
              <div className="flex justify-center items-center gap-2 py-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500 animate-bounce [animation-delay:-.3s]"></div>
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-.5s]"></div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
