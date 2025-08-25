"use client";
import { useEffect, useRef } from "react";
import MenuItem from "@/components/menu-item";
import Icons from "@/constants/icons";


type TMoreModalProps = {
  onClose: () => void;
  position: { x: number; y: number };
};
  const menuOpenMoreItems = [
    { icon: <Icons.MdDriveFileRenameOutline />, name: "Rename" },
    { icon: <Icons.MdDelete />, name: "Delete" },
    { icon: <Icons.FaShare />, name: "Share" },
  ];
export default function MoreModal({ onClose, position }: TMoreModalProps) {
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
      style={{ top: position.y, left: position.x }}
      className="fixed bg-gray-100 dark:bg-gray-900 shadow-lg 
                 rounded-lg w-30 p-1 z-[50] space-y-1"
    >
      <div className="menu-list">
        {menuOpenMoreItems.map((item, index) => (
          <MenuItem key={index} icon={item.icon} name={item.name} />
        ))}
      </div>
    </div>
  );
}
