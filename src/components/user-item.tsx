import React from "react";

type Item = {
  avatar: React.ReactNode;
  name: string;
  status?: string;
};

const UserItem: React.FC<Item> = ({ avatar, name, status }) => {
  return (
    <div
      className={`flex items-center w-full mx-3 py-2.5   text-left rounded-xl 
        whitespace-nowrap overflow-hidden overflow-ellipsis 
        transition-colors duration-150 ease-in-out 
        cursor-pointer`}
    >
      <span className="  aspect-square rounded-full overflow-hidden flex ">
        {avatar}
      </span>
      <div className="flex flex-col justify-center ml-2 w-4/5 h-full">
        <span className="font-bold text-black dark:text-white">{name}</span>
        {status && <span className="text-sm text-gray-400 dark:text-white">{status}</span>}
      </div>
    </div>
  );
};
export default UserItem;
