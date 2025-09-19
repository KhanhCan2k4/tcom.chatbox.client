"use client";
import { useState, useEffect, useRef } from "react";
import Icons from "@/constants/icons";

type THistoryItemProps = {
  title: string;
  onClick?: () => void;
  onMore?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  isSelected: boolean;
  isActive?: boolean;
  isRenaming?: boolean;
  onRenameDone?: (newTitle: string) => void;
};
export default function HistoryItem({
  title,
  onClick,
  onMore,
  isActive,
  isSelected,
  isRenaming = false,
  onRenameDone,
}: THistoryItemProps) {
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (isRenaming && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isRenaming]);
  const handleBlur = () => {
    const trimmed = value.trim();
    if (!trimmed) {
      setValue(title);
      return;
    }
    onRenameDone?.(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmed = value.trim();
      if (!trimmed) {
        setValue(title);
        return;
      }
      onRenameDone?.(trimmed);
    }
  };
  return (
    <div
      className={`group flex items-center w-full py-3 rounded-lg text-sm transition-colors duration-200 text-black
        ${
          isActive
            ? "bg-gray-200   hover:bg-gray-300 "
            : isSelected
              ? "  bg-gray-200 hover:bg-gray-200"
              : " hover:bg-gray-200"
        }
        ${isActive && isSelected ? " bg-gray-200" : ""} `}
    >
      {isRenaming ? (
        <input
          ref={inputRef}
          className="flex-1 rounded-lg text-sm outline-none transition-all px-2"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <button
          className="flex-1 h-full text-left font-medium truncate cursor-pointer px-3"
          onClick={onClick}
        >
          {title}
        </button>
      )}
      {onMore && !isRenaming && (
        <button
          className={`w-5 flex items-center justify-center rounded-lg cursor-pointer transition-opacity duration-200
            ${isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
          `}
          onClick={onMore}
        >
          <Icons.IoMdMore />
        </button>
      )}
    </div>
  );
}
