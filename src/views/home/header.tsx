"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import { useUser } from "@/providers/user-provider";

export default function Header() {
  const { user } = useUser();
  return (
    <header className="flex justify-between p-3 sticky top-0 z-30 bg-white shadow-xs dark:border-gray-700/40 dark:border-b dark:bg-[#212121]">
      <div>ask TCOM</div>
      {!user && (
        <Link
          href="/login"
          className="bg-[#f9f9f9] rounded-2xl text-[#0d0d0d] text-[14px] font-semibold px-3 py-2"
        >
          Log in
        </Link>
      )}
    </header>
  );
}
