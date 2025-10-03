"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import UserItem from "@/components/user-item";
import Icons from "@/constants/icons";
import { useUser } from "@/providers/user-provider";
import ProfileModal from "@/views/history/modals/profile-modal";
import { ChatWidget } from "@chat-widget/index";
import { useCallback, useState } from "react";

export default function MessagePage() {
  const { user } = useUser();
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const handleProfileClick = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
    setIsProfileModalOpen((prev) => !prev);
  }, []);

  return (
    <ChatWidget
      topSideBar={
        <div className="pt-3">
          <ToggleSidebar />
        </div>
      }
      bottomSideBar={
        <>
          <div className={`py-2 mt-auto  border-gray-300 border-t`}>
            <button
              className={`profile w-full flex items-center justify-center rounded-xl py-2
        transition-all duration-300 hover:bg-gray-300 dark:hover:bg-[#e9e4e4] cursor-pointer  bg-gray-200`}
              onClick={handleProfileClick}
            >
              <UserItem name={user?.fullname + ""} />
              <Icons.IoIosArrowUp className="mr-2 text-xl text-black dark:text-white" />
            </button>
          </div>

          <ProfileModal
            isOpen={isProfileModalOpen}
            position={profileModalPosition}
            onClose={() => setIsProfileModalOpen(false)}
          />
        </>
      }
    />
  );
}
