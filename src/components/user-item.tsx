import React from "react";

type Item = {
  avatar: React.ReactNode;
  name: string;
  status?: string;
};

const UserItem: React.FC<Item> = ({ avatar, name, status }) => {
  return (
    <div className="flex items-center w-full mx-3">
      <span className="aspect-square rounded-full overflow-hidden flex shrink-0">
        {avatar}
      </span>
      <div className="flex flex-col justify-center ml-2 ">
        <span className="font-bold text-black dark:text-white truncate max-w-[190px]">
          {name}
        </span>
        {status && (
          <span className="text-sm text-gray-400 dark:text-white truncate max-w-[120px]">
            {status}
          </span>
        )}
      </div>
    </div>
  );
};

export default UserItem;
