"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { TOKEN } from "@/constants/token";
import URLS from "@/constants/urls";

export default function Header() {
  const [token, setToken] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const t = Cookies.get(TOKEN.ACCESS) ?? null;
    setToken(t);
  }, []);

  const handleLogout = () => {
    Cookies.remove(TOKEN.ACCESS);
    setToken(null);
    router.push(URLS.AUTH.LOGIN);
  };

  return (
    <header className="flex justify-between p-3 sticky top-0 z-30 bg-white shadow-xs dark:border-gray-700/40 dark:border-b dark:bg-[#181818]">
      <div>ask TCOM</div>
      {token ? (
        <button
          onClick={handleLogout}
          className="text-sm px-4 py-2 rounded-md bg-red-500 text-white hover:bg-red-600"
        >
          Đăng xuất
        </button>
      ) : (
        <Link
          href="/login"
          className="text-sm px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
        >
          Đăng nhập
        </Link>
      )}
    </header>
  );
}
