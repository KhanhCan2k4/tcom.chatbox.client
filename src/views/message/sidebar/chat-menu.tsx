"use client";

import { useRef } from "react";
import Icons from "@/constants/icons";
import { createPortal } from "react-dom";

type TChatMenuProps = {
  chatId: string;
  openMenuId: string | null;
  setOpenMenuId: (id: string | null) => void;
  onDelete: (id: string) => void;
};

export default function ChatMenu({ chatId, openMenuId, setOpenMenuId, onDelete }: TChatMenuProps) {
  const isOpen = openMenuId === chatId;
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <div className="relative inline-block">
      {/* Button */}
      <button
        ref={buttonRef}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpenMenuId(isOpen ? null : chatId);
        }}
        className="hover:bg-gray-200 p-1 rounded-md cursor-pointer"
      >
        <Icons.PiDotsThreeBold />
      </button>
      {isOpen &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: buttonRef.current?.getBoundingClientRect().bottom ?? 0,
              left: buttonRef.current?.getBoundingClientRect().left ?? 0,
            }}
            className="z-[9999] w-40 bg-white border border-gray-100 rounded-md shadow-lg mt-1"
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete(chatId);
                setOpenMenuId(null);
              }}
              className="flex items-center gap-3 cursor-pointer w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              <Icons.GoTrash />
              <span>Delete</span>
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}
