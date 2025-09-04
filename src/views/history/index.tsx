"use client";
import logo from "@assets/message.png";
import Image from "next/image";

import { useEffect, useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import HistoryItem from "@/components/history-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";
import Icons from "@/constants/icons";
import { TMode } from "@/constants/types";
import { ToggleSidebar } from "@/components/toggle-sidebar";

export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [morePosition, setMorePosition] = useState({ x: 0, y: 0 });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsHistoryOpen(false); // mobile -> nhỏ
      } else {
        setIsHistoryOpen(true); // desktop -> mở rộng
      }
    };
    handleResize(); // chạy 1 lần khi load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebarActionsItem = [
    {
      icon: <Icons.LuPanelRightClose />,
      name: "Open",
      action: () => setIsHistoryOpen(true),
    },
    {
      icon: <Icons.FaQuestionCircle />,
      name: "About us",
      action: () => handleClick("About us"),
    },
    {
      icon: <Icons.TbMessageChatbotFilled />,
      name: "New Chat",
      action: () => handleClick("TbMessageChatbotFilled"),
    },
    {
      icon: <Icons.FaHistory />,
      name: "Search Conversation",
      action: () => setIsModalOpen(true),
    },
  ];

  const historyList = [
    "kết quả tìm kiếm 1 test độ dài của slidebar bên phải...",
    "kết quả tìm kiếm 2",
    "kết quả tìm kiếm 3",
    "kết quả tìm kiếm 4",
    "kết quả tìm kiếm 5",
  ];

  const handleClick = (msg: string) => {
    alert(`Đã nhấn nút: ${msg}`);
  };
  const handleActive = (index: number) => {
    setActiveIndex(index);
  };
  const handleMoreClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    index: number
  ) => {
    event.stopPropagation();
    setSelectedIndex(index);
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setMorePosition({ x: rect.right + 5, y: rect.top });
    setIsMoreOpen(true);
  };
  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
    setIsProfileModalOpen((prev) => !prev);
  };

  return (
    <div
      className={`h-screen flex flex-col transition-all duration-300 ease-in-out 
        ${isHistoryOpen ? "w-3/4 md:w-1/2 lg:w-1/4" : "w-12"} 
        bg-gray-100 dark:bg-black`}
    >
      <div className="menu px-3 py-1 flex items-center justify-between">
        {isHistoryOpen && (
          <>
            <ToggleSidebar />
            <button
              className="h-9 w-9 p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 
              flex items-center justify-center transition-colors"
              onClick={() => setIsHistoryOpen(false)}
            >
              <Icons.LuPanelLeftClose className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
      {isHistoryOpen ? (
        <div className="ListItem px-3 py-2 space-y-1">
          {sidebarActionsItem
            .filter((_, index) => index !== 0)
            .map((item, index) => (
              <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
            ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-1 space-y-2">
          {sidebarActionsItem.map((item, index) => (
            <div key={index} className="relative group flex justify-center">
              <button
                className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-600 
                dark:text-white transition-colors flex items-center justify-center"
                onClick={item.action}
              >
                {item.icon}
              </button>
              <span
                className="absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap 
                bg-gray-200 dark:bg-gray-800 dark:text-white text-sm px-1 py-1.5 rounded shadow 
                opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      )}
      {isHistoryOpen && (
        <div className="history flex-1 overflow-y-auto py-1 mx-3">
          <div className="name w-full rounded-lg flex items-center py-0.5 mb-2">
            <span className="font-bold cursor-pointer mx-3">Chat History</span>
          </div>
          <div className="listItem  space-y-1">
            {historyList.map((title, index) => (
              <HistoryItem
                key={index}
                title={title}
                isSelected={selectedIndex === index}
                isActive={activeIndex !== null ? activeIndex === index : index === 0}
                onClick={() => handleActive(index)}
                onMore={(event) => handleMoreClick(event, index)}
              />
            ))}
          </div>
        </div>
      )}
      <div className="px-3 py-2 border-t dark:border-gray-300/20 border-gray-300 mt-auto">
        <button
          className={`profile w-full flex items-center justify-center rounded-xl py-2 
          transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-700 
          cursor-pointer ${isProfileModalOpen ? "bg-gray-300 dark:bg-gray-900" : ""}`}
          onClick={handleProfileClick}
        >
          {isHistoryOpen ? (
            <>
              <UserItem
                avatar={
                  <Image src={logo} alt="logo" className="rounded-full object-contain w-7 h-7" />
                }
                name="Doraemon"
              />
              <div className="mr-2">
                <Icons.IoIosArrowUp className="ml-2 text-xl text-black dark:text-white" />
              </div>
            </>
          ) : (
            <Image src={logo} alt="logo" className="rounded-full object-contain w-7 h-7" />
          )}
        </button>
      </div>
      {isModalOpen && (
        <SearchModal historyList={historyList} onClose={() => setIsModalOpen(false)} />
      )}
      {isMoreOpen && (
        <MoreModal
          onClose={() => {
            setIsMoreOpen(false);
            setSelectedIndex(null);
          }}
          position={morePosition}
        />
      )}
      {isProfileModalOpen && (
        <ProfileModal
          position={profileModalPosition}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </div>
  );
}
