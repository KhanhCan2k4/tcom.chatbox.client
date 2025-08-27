"use client";

import Icons from "@/constants/icons";

type HistoryItemProps = {
  title: string;
  onClick?: () => void;
  onMore?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  isSelected: boolean;
  isActive?: boolean;
};
export default function HistoryItem({
  title,
  onClick,
  onMore,
  isActive,
  isSelected,
}: HistoryItemProps) {
  return (
    <div
      className={`group flex items-center w-full py-3 rounded-lg text-sm transition-colors duration-200 max-w-[270px]
        ${
          isActive
            ? "bg-gray-300 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-400 "
            : isSelected
              ? "dark:bg-gray-900 dark:hover:bg-gray-700 bg-gray-300 hover:bg-gray-300"
              : "dark:hover:bg-gray-500 hover:bg-gray-200"
        }
        ${isActive && isSelected ? " bg-gray-400" : ""} `}
    >
      <button
        className="flex-1 h-full  text-left font-medium truncate cursor-pointer px-3"
        onClick={onClick}
      >
        {title}
      </button>
      {onMore && (
        <button
          className={` w-5 flex items-center justify-center rounded-lg cursor-pointer transition-opacity duration-200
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
