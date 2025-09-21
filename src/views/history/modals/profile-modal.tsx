"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import MenuItem from "@/components/menu-item";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";
import { IoIosLogOut } from "react-icons/io";
import Cookies from "js-cookie";
import { TOKEN } from "@/constants/token";
import ModalCustom from "@/components/modal-custom";
import { ModeTheme } from "@/constants/mode-themes";
import { useTheme } from "next-themes";

type TProfileModalProps = {
  onClose: () => void;
  isOpen: boolean;
  position: { x: number; y: number };
};

export default function ProfileModal({ onClose, position, isOpen }: TProfileModalProps) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const handleLogout = async () => {
    Cookies.remove(TOKEN.ACCESS);
    router.push(URLS.AUTH.LOGIN);
  };
  const handleTheme = (value: string) => {
    setTheme(value);
  };

  return (
    <>
      <ModalCustom
        backgroundOverlay=""
        padding={0}
        modalBackground="bg-transparent"
        width={260}
        title=""
        onClose={onClose}
        open={isOpen}
        top={position.y + 20}
      >
        <div className="px-2">
          <div className="w-full px-2 bg-white border-gray-200 border-1 dark:border-none dark:bg-[#353535] rounded-2xl p-2 shadow-3xl">
            <MenuItem
              icon={<Icons.MdLockReset />}
              name="Change Password"
              onClick={() => router.push(URLS.AUTH.CHANGE_PASSWORD)}
            />
            <MenuItem
              icon={<Icons.IoSettingsSharp />}
              name="Theme"
              submenu={
                <ul className=" p-2 dark:border-[#2b2b2b] border-1 border-gray-200 rounded-2xl shadow z-10 max-h-60 overflow-auto">
                  {Object.values(ModeTheme).map((option, index) => (
                    <li
                      key={index}
                      onClick={() => handleTheme(option)}
                      className={`px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2b2b2b] rounded-xl mb-1
                         ${option === theme ? "bg-gray-200 dark:bg-[#2b2b2b] font-medium" : ""}
                      `}
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              }
            />
            <MenuItem icon={<Icons.MdSupportAgent />} name="Support" />
            <MenuItem type="danger" icon={<IoIosLogOut />} onClick={handleLogout} name="Logout" />
          </div>
        </div>
      </ModalCustom>
    </>
  );
}
