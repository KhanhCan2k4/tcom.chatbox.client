"use client";
import { IoMdMore } from "react-icons/io";

type HistoryItem = {
  title: string;
  onClick?: () => void;
  onMore?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void; // nhận event
};
export default function HistoryItem({ title, onClick, onMore }: HistoryItem) {
  return (
    <div className="item group w-full flex items-center hover:bg-gray-500 rounded-lg ">
    
      <button
        className="flex-1 h-[40px] rounded-lg px-2 py-0.5 text-left font-medium truncate"
        onClick={() => onClick?.()}   
      >
        {title}
      </button>
      <button
        className="h-[40px] w-[20px] flex items-center justify-center rounded-lg
                   opacity-0 pointer-events-none
                   group-hover:opacity-100 group-hover:pointer-events-auto
                   transition-opacity duration-200"
        onClick={(e) => onMore?.(e)}  
      >
        <IoMdMore />
      </button>
    </div>
  );
}
