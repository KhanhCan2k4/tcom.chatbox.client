import React from "react";
import NewChatImage from "@assets/chat.png";
import Image from "next/image";

export default function LoadContainer() {
  return (
    <>
      <div className="flex flex-col items-center justify-center gap-3 h-full text-gray-500">
        <Image src={NewChatImage} alt="ChatBox" className="w-20 animate-float" />
        <span> Select a chat to start messaging</span>
      </div>
    </>
  );
}
