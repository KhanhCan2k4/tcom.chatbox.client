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
import SettingModal from "@/views/home/setting-modal";

type TProfileModalProps = {
  onClose: () => void;
  isOpen: boolean;
  position: { x: number; y: number };
};

export default function ProfileModal({ onClose, position, isOpen }: TProfileModalProps) {
  const router = useRouter();
  const [isOpenSettingModal, setIsOpenSettingModal] = useState<boolean>(false);

  const handleLogout = async () => {
    Cookies.remove(TOKEN.ACCESS);
    router.push(URLS.AUTH.LOGIN);
  };
  const handleSetting = () => {
    onClose();
    setIsOpenSettingModal((prev) => !prev);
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
          <div className="w-full px-0.5 bg-white border-gray-200 border-1 dark:border-none dark:bg-[#353535] rounded-2xl p-2 shadow-3xl">
            <MenuItem
              icon={<Icons.MdLockReset />}
              name="Change Password"
              onClick={() => router.push(URLS.AUTH.CHANGE_PASSWORD)}
            />
            <MenuItem icon={<Icons.IoSettingsSharp />} name="Setting" onClick={handleSetting} />
            <MenuItem icon={<Icons.MdSupportAgent />} name="Support" />
            <MenuItem icon={<IoIosLogOut />} onClick={handleLogout} name="Logout" />
          </div>
        </div>
      </ModalCustom>
      <SettingModal onClose={handleSetting} isOpen={isOpenSettingModal} />
    </>
  );
}
