import React from "react";
import Image from "next/image";
import chat from "@/views/message/chat";
type Item = {
  name: string;
  status?: string;
};

const UserItem: React.FC<Item> = ({  name, status }) => {


  return (
    <div className="flex items-center w-full px-1 ">
     <div className="relative w-9 h-9">
                         <Image
                           src={`https://avatar.iran.liara.run/username?username=${ name || "U"}`}
                           alt={""}
                           width={40}
                           height={40}
                           className="rounded-full"
                         />
                       </div>
      <div className="flex flex-col justify-center ml-2 ">
        <span className="font-bold text-black  truncate max-w-[190px] ">{name}</span>
        {status && <span className="text-sm text-gray-400  truncate max-w-[120px]">{status}</span>}
      </div>
    </div>
  );
};

export default UserItem;
