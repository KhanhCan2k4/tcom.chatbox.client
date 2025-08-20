import React from "react";

type Item = {
  avatar: React.ReactNode;
  name: string;
  status?: string;
};


export default function UserItem({ avatar, name, status }: Item) {
  return (
    <li
      className={`flex items-center w-full h-full px-2.5 text-left rounded-lg 
        whitespace-nowrap overflow-hidden overflow-ellipsis
        transition-colors duration-150 ease-in-out
        bg-black text-white
        hover:bg-gray-300/80 hover:text-gray-900 hover:shadow-md`}
    >
      <span className="flex-shrink-0 h-full aspect-square rounded-full overflow-hidden flex items-center justify-center">
        {avatar}
      </span>
      <div className="flex flex-col justify-center ml-2 w-4/5 h-full">
        <span className="font-bold">{name}</span>
        {status && (
          <span className="text-sm text-gray-400 hover:text-gray-800">{status}</span>
        )}
      </div>
    </li>
  );
}



