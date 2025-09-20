"use client";
import React from "react";

type MenuItemProps = {
  icon: React.ReactNode;
  name: string;
  onClick?: () => void;
  active?: boolean;
};

export default function MenuItem({ icon, name, onClick, active = false }: MenuItemProps) {
  return (
    <div
      className={`flex items-center w-full  text-left rounded-lg 
        whitespace-nowrap overflow-hidden overflow-ellipsis
        transition-colors duration-150 ease-in-out cursor-pointer
        dark:text-white text-black text-sm px-3 py-3
        ${active ? "dark:bg-[#424242]" : ""}
        dark:hover:bg-[#424242] hover:bg-gray-200`}
      onClick={onClick}
    >
      <div className=" flex items-center ">{icon}</div>
      <div className="flex-1 ml-2">{name}</div>
    </div>
  );
}
