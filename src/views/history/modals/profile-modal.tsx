"use client";

import React from "react";
import { useRouter } from "next/navigation";
import MenuItem from "@/components/menu-item";
import Icons from "@/constants/icons";
import URLS from "@/constants/urls";
import { IoIosLogOut } from "react-icons/io";
import ModalCustom from "@/components/modal-custom";
import { useUser } from "@/providers/user-provider";

type TProfileModalProps = {
  onClose: () => void;
  isOpen: boolean;
  position: { x: number; y: number };
};

export default function ProfileModal({ onClose, position, isOpen }: TProfileModalProps) {
  const router = useRouter();
  const { logout } = useUser();
  const handleLogout = () => {
    logout();
    router.push(URLS.AUTH.LOGIN);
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
        top={position.y + 100}
      >
        <div className="px-2">
          <div className="w-full px-2 bg-white border-gray-200 border-1 dark:border-none dark:bg-[#353535] rounded-2xl p-2 shadow-3xl">
            <MenuItem
              icon={<Icons.MdLockReset className="w-5 h-5" />}
              name="Change Password"
              onClick={() => router.push(URLS.AUTH.CHANGE_PASSWORD)}
            />

            <MenuItem
              type="danger"
              icon={<IoIosLogOut className="w-5 h-5" />}
              onClick={handleLogout}
              name="Logout"
            />
          </div>
        </div>
      </ModalCustom>
    </>
  );
}
