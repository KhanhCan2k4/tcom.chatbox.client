"use client";
import { ILinkProps } from "@/global/interfaces";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function LinkCustom({ href, icon, label, color = "blue" }: ILinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const activeClass = isActive
    ? `font-semibold text-${color}-600 hover:text-${color}-600`
    : "font-normal ";

  return (
    <Link
      href={href}
      className={`flex items-center gap-2 px-2 py-1 rounded transition text-blue-700`}
    >
      {icon && <span>{icon}</span>}
      <span className="underline">{label}</span>
    </Link>
  );
}
