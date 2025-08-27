"use client";
import logo from "@assets/message.png";
import Image from "next/image";

import { useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import HistoryItem from "@/components/history-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";
import Icons from "@/constants/icons";
import { TMode } from "@/constants/types";
import { ToggleSidebar } from "@/components/toggle-sidebar";

export default function HistoryView({ mode, setMode }: TMode) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [morePosition, setMorePosition] = useState({ x: 0, y: 0 });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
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
    "kết quả tìm kiếm 1 test độ dài của slidebar bên phải 1234567890-0987654321",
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
    <div>
      {isHistoryOpen ? (
        <div
          className="dark:bg-black bg-gray-100 flex flex-col sticky top-0 min-h-screen z-50
      transition-all duration-300 ease-in-out"
        >
          <div className="menu mx-3 py-1 mt-2">
            <div className="logo pt-1 ml-1 w-full h-[40px] rounded-lg flex items-center gap-2  py-0.5 justify-between">
              <ToggleSidebar mode={mode} setMode={setMode} />
              <button
                className="h-full w-[35px] p-1 rounded-[4px] hover:bg-gray-200 dark:hover:bg-gray-700 
             transition-colors flex items-center justify-center"
                onClick={() => setIsHistoryOpen(false)}
              >
                <Icons.LuPanelLeftClose className="w-5 h-5" />
              </button>
            </div>
            <div className="ListItem  transition-all duration-300 ease-in-out">
              {sidebarActionsItem
                .filter((_, index) => index !== 0)
                .map((item, index) => (
                  <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
                ))}
            </div>
          </div>
          <div className="history flex-1 overflow-y-auto  py-1 mt-2 mx-3">
            <div className="name w-full rounded-lg flex items-center gap-2 py-0.5">
              <span className="text-left font-bold cursor-pointer py-2 mx-3">Chat History</span>
            </div>
            <div className="listItem overflow-y-auto max-h-[95%] ">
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
          <div className="px-2 py-2 border-t dark:border-gray-300/20 border-gray-300 w-full">
            <button
              className={`profile  w-[98%]
             flex justify-between items-center  transition-all duration-300 ease-in-out rounded-xl py-2 px-1 
             hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer 
             ${isProfileModalOpen ? "bg-gray-300 dark:bg-gray-900" : ""}`}
              onClick={handleProfileClick}
            >
              <UserItem
                avatar={
                  <Image src={logo} alt="logo" className="rounded-full object-contain w-7 h-full" />
                }
                name="Doraemon Doraemon Doraemon Doraemon "
              />
              <div className="mr-1 text-xl text-black dark:text-white">
                <Icons.IoIosArrowUp />
              </div>
            </button>
          </div>
        </div>
        
      ) : (
        <div className="smallSidebar sticky top-0 h-screen w-12 bg-gray-100 dark:bg-black flex flex-col items-center py-1 transition-all duration-300 ease-in-out">
          {sidebarActionsItem.map((item, index) => (
            <div key={index} className="relative group flex flex-col items-center w-full">
              <button
                className="p-2 mt-2 w-full rounded flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600 
         dark:text-white transition-all duration-300"
                onClick={item.action}
              >
                {item.icon}
              </button>
              <span
                className="absolute left-full ml-2 top-4/7 -translate-y-1/2 whitespace-nowrap 
         bg-gray-200 dark:bg-gray-800 dark:text-white text-sm px-2 py-1.5 rounded shadow 
         opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
              >
                {item.name}
              </span>
            </div>
          ))}
          <button
            className="mt-auto mb-2 w-full flex items-center justify-center rounded-full dark:bg-black
     hover:bg-gray-300/80 hover:text-gray-900 hover:dark:bg-gray-900 hover:shadow-md transition-all duration-300 ease-in-out"
            onClick={handleProfileClick}
          >
            <Image src={logo} alt="profile" className="rounded-full object-contain w-7 h-7" />
          </button>
        </div>
      )}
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
