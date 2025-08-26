import React from "react";
import { useEffect, useRef, useState } from "react";
import MenuItem from "@/components/menu-item";
import { IoSettingsSharp } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";
import { MdSupportAgent } from "react-icons/md";
type TProfileModalProps = {
  onClose: () => void;
  position: { x: number; y: number };
};
export default function ProfileModal({ onClose, position }: TProfileModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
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
      className="fixed h-[240px] w-[240px] px-0.5 mb-5 ml-1.5 
                 bg-gray-100 dark:bg-gray-900 rounded-2xl p-2 shadow-2xl
                 border border-gray-900/20 z-[100]"
    >
      <MenuItem icon={<LuLogOut />} name="Logout" />
      <MenuItem icon={<IoSettingsSharp />} name="Setting" />
      <MenuItem icon={<MdSupportAgent />} name="Support" />
    </div>
  );
}
