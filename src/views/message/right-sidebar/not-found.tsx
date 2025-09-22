import Icons from "@/constants/icons";
import React from "react";

export default function Notfound() {
  return (
    <div className="flex flex-col items-center justify-center text-center mt-20 px-4">
      <Icons.SearchIcon className="text-blue-400 mb-4 size-40" />
      <p className="text-gray-500 dark:text-gray-400 text-sm">
        Enter keywords to start searching for messages and files in the conversation
      </p>
    </div>
  );
}
