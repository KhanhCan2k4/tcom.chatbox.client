import Button from "@/components/button";
import React from "react";

export default function Header() {
  return (
    <header className="flex justify-between p-3 sticky top-0 z-30 bg-white shadow-xs dark:border-gray-700/40 dark:border-b dark:bg-[#181818]">
      <div>ask TCOM</div>
      <div className="flex gap-5">login</div>
    </header>
  );
}
