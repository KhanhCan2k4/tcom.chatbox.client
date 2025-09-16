"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import MenuItem from "@/components/menu-item";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";

type TProfileModalProps = {
  onClose: () => void;
  position: { x: number; y: number };
};

export default function ProfileModal({ onClose, position }: TProfileModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={modalRef}
      style={{ top: position.y - 5, left: position.x }}
      className="fixed h-[240px] w-[260px] px-0.5 mb-5 ml-1.5 
                 bg-gray-100 dark:bg-gray-900 rounded-2xl p-2 shadow-2xl
                 border border-gray-900/20 z-[100]"
    >
      <MenuItem
        icon={<Icons.MdLockReset />}
        name="Change Password"
        onClick={() => router.push(URLS.AUTH.CHANGE_PASSWORD)}
      />
      <MenuItem icon={<Icons.IoSettingsSharp />} name="Setting" />
      <MenuItem icon={<Icons.MdSupportAgent />} name="Support" />
    </div>
  );
}
