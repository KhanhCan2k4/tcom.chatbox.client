import React from "react";
import logo from "@assets/message.png";
import Image from "next/image";
import HistoryItem from "@/components/history-item";
import { useEffect, useRef, useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { IoIosCloseCircle } from "react-icons/io";

type TSearchModalProps = {
  historyList: string[];
  onClose: () => void;
};

export default function SearchModal({ historyList, onClose }: TSearchModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);
  return (
    <div
      ref={modalRef}
      className="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 bg-gray-200
               dark:bg-gray-900 border border-gray-600 shadow-lg rounded-lg w-220 p-4 z-50"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold dark:text-white">Search Conversation</h2>
        <button onClick={onClose} className="dark:text-white text-2xl">
          <IoIosCloseCircle />
        </button>
      </div>
      <div className="relative w-full mb-2">
        <input
          type="text"
          placeholder="Search..."
          className="w-full p-2 pr-12 border rounded-md  border-gray-600 dark:text-white dark:placeholder-white bg-white dark:bg-gray-700"
        />
        <button className="absolute right-1 top-1/2 -translate-y-1/2 dark:text-white text-xl p-1">
          <IoSearchSharp />
        </button>
      </div>
      <div className="result space-y-1 dark:text-white overflow-y-auto max-h-[calc(250px-80px)]">
        {!historyList || historyList.length === 0 ? (
          <div className="noResult flex flex-col items-center justify-center">
            <label className="mb-2 mt-12 dark:text-white font-medium">No result</label>
            <div className="flex items-center justify-center h-20 w-20">
              <Image src={logo} alt="logo" className="rounded-full object-contain" />
            </div>
          </div>
        ) : (
          <div>
            {historyList.map((title, index) => (
              <HistoryItem key={index} title={title} isSelected={false} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
