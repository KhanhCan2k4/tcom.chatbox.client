"use client";
import { useState, useEffect, useRef } from "react";
import Icons from "@/constants/icons";
import { useToast } from "@/providers/toast-provider";

type THistoryItemProps = {
  title: string;
  onClick?: () => void;
  onMore?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  isSelected: boolean;
  isActive?: boolean;
  isRenaming?: boolean;
  onRenameDone?: (newTitle: string | null) => void;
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
  const { addToast } = useToast();
  const TITLE_MAX_LENGHT = 100;

  useEffect(() => {
    if (isRenaming && inputRef.current) {
      setValue(title);
      inputRef.current.focus();
    }
  }, [isRenaming, title]);

  const finishRename = (validValue: string | null) => {
    if (!validValue) {
      setValue(title); // giữ lại tên cũ
      onRenameDone?.(title); // báo về callback bằng tên cũ thay vì null
    } else {
      setValue(validValue);
      onRenameDone?.(validValue);
    }
  };

  const handleSave = () => {
    const trimmed = value.trim();
    if (!trimmed || trimmed.length > TITLE_MAX_LENGHT) {
      addToast({
        message: "The new title must be between 1 and 100 characters",
        type: "error",
        position: "top-center",
      });
      finishRename(null); // ❌ invalid thì quay lại tên cũ
      return;
    }
    finishRename(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      finishRename(null);
    }
  };

  return (
    <div
      className={`group flex items-center w-full py-3 rounded-lg text-sm transition-colors duration-200 hover:bg-gray-200 dark:hover:bg-[#424242]
      ${isSelected || isActive ? "dark:bg-[#212121] bg-gray-300" : ""} 
    `}
      onClick={onClick} // ✅ click vào bất kỳ chỗ nào trong vùng xanh lá đều gọi onClick
    >
      {isRenaming ? (
        <div className="relative flex-1">
          <input
            ref={inputRef}
            className="w-full rounded-lg text-sm outline-none transition-all px-2"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
          />
        </div>
      ) : (
        <div className="flex-1 h-full text-left font-medium truncate px-3">{title}</div>
      )}

      {!isRenaming && (
        <button
          className={`w-5 flex items-center justify-center rounded-lg cursor-pointer transition-opacity duration-200
          ${isSelected || isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}
        `}
          onClick={(e) => {
            e.stopPropagation(); // ✅ chặn click lan ra div cha
            onMore?.(e);
          }}
        >
          <Icons.IoMdMore />
        </button>
      )}
    </div>
  );
}
