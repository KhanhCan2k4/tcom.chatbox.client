"use client";
import React, { useState, ReactNode } from "react";
import { IoChevronForward } from "react-icons/io5";

type MenuItemProps = {
  icon: ReactNode;
  name: string;
  onClick?: () => void;
  active?: boolean;
  submenu?: ReactNode;
  type?: "primary" | "danger";
};

export default function MenuItem({
  icon,
  name,
  onClick,
  active = false,
  submenu,
  type = "primary",
}: MenuItemProps) {
  const [open, setOpen] = useState(false);
  const hasSubmenu = Boolean(submenu);
  const typeMap = {
    danger: "text-red-400 hover:bg-[#8d3a3a42]",
    primary: "dark:text-white text-black dark:hover:bg-[#424242] hover:bg-gray-200",
  };
  return (
    <div
      className="relative group"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={`flex items-center w-full text-left rounded-lg
          whitespace-nowrap overflow-hidden overflow-ellipsis
          transition-colors duration-150 ease-in-out cursor-pointer
           text-sm px-3 py-3
          ${typeMap[type]}
          ${active ? "dark:bg-[#424242] bg-gray-200" : ""}`}
        onClick={!hasSubmenu ? onClick : undefined}
      >
        <div className="flex items-center text-lg">{icon}</div>
        <div className="flex-1 ml-2">{name}</div>
        {hasSubmenu && <IoChevronForward size={14} />}
      </div>

      {hasSubmenu && open && (
        <div className="absolute bottom-0 left-[98%] text-[14px]">
          <div className="bg-white dark:bg-[#353535] shadow-2xl rounded-2xl z-50 border-1 border-[#323232]">
            {submenu}
          </div>
        </div>
      )}
    </div>
  );
}
