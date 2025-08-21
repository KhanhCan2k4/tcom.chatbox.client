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
        className={`flex items-center w-full h-[40px] px-1 text-left rounded-lg 
          whitespace-nowrap overflow-hidden overflow-ellipsis
          transition-colors duration-150 ease-in-out
          bg-black text-white
          hover:bg-gray-500 hover:text-gray-900 hover:shadow-md`}
        onClick={onClick}
      >
        <span className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center">
          {icon}
        </span>
        <span className="w-4/5 pl-.5">{name}</span>
      </li>
    </ul>
  );
}
