"use client";
import { IoMdMore } from "react-icons/io";

type HistoryItem = {
  title: string;
  onClick?: () => void;
  onMore?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
};
export default function HistoryItem({ title, onClick, onMore }: HistoryItem) {
  return (
    <div className="group flex items-center w-full h-12 rounded-lg dark:hover:bg-gray-500 hover:bg-gray-200 text-sm ">
      <button
        className="flex-1 h-full px-2 text-left font-medium truncate cursor-pointer "
        onClick={() => onClick?.()}
      >
        {title}
      </button>
      <button
        className="h-12 w-8 flex items-center justify-center rounded-lg
                   opacity-0 pointer-events-none cursor-pointer
                   group-hover:opacity-100 group-hover:pointer-events-auto
                   transition-opacity duration-200"
        onClick={(e) => onMore?.(e)}
      >
        <IoMdMore />
      </button>
    </div>
  );
}
