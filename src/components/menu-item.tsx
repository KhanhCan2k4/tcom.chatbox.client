"use client";
import React from "react";

type MenuItemProps = {
  icon: React.ReactNode;
  name: string;
  onClick?: () => void;
};

export default function MenuItem({ icon, name, onClick }: MenuItemProps) {
  return (
    <ul className="p-0">
      <li
        className={`flex items-center w-full h-12  text-left rounded-lg 
          whitespace-nowrap overflow-hidden overflow-ellipsis
          transition-colors duration-150 ease-in-out cursor-pointer
           dark:text-white text-black
           text-sm
          dark:hover:bg-gray-500  hover:bg-gray-200 `}
        onClick={onClick}
      >
        <span className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center">
          {icon}
        </span>
        <span className="w-4/5 pl-.5 cursor-pointer">{name}</span>
      </li>
    </ul>
  );
}
