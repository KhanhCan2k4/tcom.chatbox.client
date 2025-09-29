"use client";
import logo from "@assets/message.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import Icons from "@/constants/icons";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import { useUser } from "@/providers/user-provider";
import ChatList from "./chat/chat-list";
import Button from "@/components/button";

export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const router = useRouter();
  const { isAuthenticated, user } = useUser();
  useEffect(() => {
    const handleResize = () => setIsHistoryOpen(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
    setIsProfileModalOpen((prev) => !prev);
  };
  const sidebarActionsItem = [
    {
      icon: (
        <div className="cursor-e-resize">
          <Icons.LuPanelRightClose />
        </div>
      ),
      name: "Open",
      action: () => setIsHistoryOpen(true),
    },
    {
      icon: (
        <div className="cursor-pointer">
          <Icons.RiChatNewLine />
        </div>
      ),
      name: "Create New Conversation",
      action: () => {
        router.replace("/");
      },
    },
    {
      icon: (
        <div className="cursor-pointer">
          <Icons.BsSearch />
        </div>
      ),
      name: "Search Conversation",
      action: () => setIsModalOpen(true),
    },
  ];

  if (!isAuthenticated) {
    return null;
  }
  return (
    <div
      className={`h-screen relative flex flex-col transition-all duration-300 ease-in-out
    ${isHistoryOpen ? "w-full sm:w-[260px]" : "w-0 sm:w-12"} 
    bg-gray-100 dark:bg-[#181818] z-50`}
    >
      {/* Header toggle */}
      <div className="menu pt-3 px-3 flex items-center justify-between">
        {isHistoryOpen && (
          <>
            <ToggleSidebar />
            <button
              className="h-9 w-9 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 
            flex items-center justify-center transition-colors cursor-e-resize"
              onClick={() => setIsHistoryOpen(false)}
            >
              <Icons.LuPanelLeftClose className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Sidebar content */}
      {isHistoryOpen ? (
        <>
          <div className="ListItem px-3 py-2 space-y-1 ">
            {sidebarActionsItem.slice(1).map((item, index) => (
              <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
            ))}
          </div>
          <ChatList />
        </>
      ) : (
        <>
          <button
            className="sm:hidden absolute top-4 left-3 z-50 w-10 h-10 
             flex items-center justify-center
            "
            onClick={() => setIsHistoryOpen(true)}
          >
            <Icons.RxHamburgerMenu className="w-5 h-5" />
          </button>

          <div className="hidden sm:flex flex-col items-center py-1 space-y-2">
            {sidebarActionsItem.map((item, index) => (
              <div key={index} className="relative group flex justify-center">
                <button
                  className="p-2 rounded hover:bg-gray-200 dark:hover:bg-[#424242] 
                dark:text-white transition-colors flex items-center justify-center"
                  onClick={item.action}
                >
                  {item.icon}
                </button>
                <span
                  className="absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap 
                bg-gray-200 dark:bg-[#424242] dark:text-white text-sm px-1 py-1.5 rounded shadow 
                opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
                >
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      <div
        className={`px-3 py-2 mt-auto
    ${isHistoryOpen ? "border-t dark:border-gray-300/20 border-gray-300" : ""}
  `}
      >
        <button
          className={
            isHistoryOpen
              ? `profile w-full flex items-center justify-center rounded-xl py-2
        transition-all duration-300 hover:bg-gray-300 dark:hover:bg-[#e9e4e4]
        cursor-pointer ${isProfileModalOpen ? "bg-gray-200 dark:bg-[#232323]" : ""}`
              : `rounded-full cursor-pointer`
          }
          onClick={handleProfileClick}
        >
          {isHistoryOpen ? (
            <>
              <UserItem name={user?.fullname + ""} />
              <Icons.IoIosArrowUp className="mr-2 text-xl text-black dark:text-white" />
            </>
          ) : (
            <Image
              src={`https://avatar.iran.liara.run/username?username=${user?.fullname + "" || "U"}`}
              alt="avatar"
              width={36}
              height={36}
              className="rounded-full"
            />
          )}
        </button>
      </div>

      {/* Modals */}
      <SearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <ProfileModal
        isOpen={isProfileModalOpen}
        position={profileModalPosition}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}
