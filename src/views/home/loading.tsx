import React from "react";

export default function LoadingView() {
  return (
    <div className="flex flex-row gap-2 px-4">
      <div className="w-3 h-3 rounded-full bg-black dark:bg-white animate-bounce"></div>
      <div className="w-3 h-3 rounded-full bg-black dark:bg-white animate-bounce [animation-delay:-.3s]"></div>
      <div className="w-3 h-3 rounded-full bg-black dark:bg-white animate-bounce [animation-delay:-.5s]"></div>
    </div>
  );
}
