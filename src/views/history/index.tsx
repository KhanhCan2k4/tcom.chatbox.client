"use client";
import logo from "@assets/message.png";
import Image from "next/image";
import { FaQuestionCircle } from "react-icons/fa";
import { TbMessageChatbotFilled } from "react-icons/tb";
import { FaHistory } from "react-icons/fa";
import { BsFillPeopleFill } from "react-icons/bs";
import HistoryItem from "@/components/history-item";
import { useEffect, useRef, useState } from "react";
import MenuItem from "@/components/menu-item";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FaShare } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { LuPanelLeftClose, LuPanelRightClose } from "react-icons/lu";
import UserItem from "@/components/user-item";
import { IoIosArrowUp } from "react-icons/io";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";

export default function HistoryView({}) {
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
      icon: <LuPanelRightClose />,
      name: "Open",
      action: () => setIsHistoryOpen(true),
    },
    {
      icon: <FaQuestionCircle />,
      name: "About us",
      action: () => handleClick("About us"),
    },
    {
      icon: <TbMessageChatbotFilled />,
      name: "New Chat",
      action: () => handleClick("TbMessageChatbotFilled"),
    },
    {
      icon: <FaHistory />,
      name: "Search Conversation",
      action: () => setIsModalOpen(true),
    },
    {
      icon: <BsFillPeopleFill />,
      name: "Chat With Others",
      action: () => handleClick("Chat With Others"),
    },
  ];
  const historyList = [
    "kết quả tìm kiếm 1 test độ dài của slidebar bên phải",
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
    setIsProfileModalOpen(true);
  };
  return (
    <div>
      {isHistoryOpen ? (
        <div
          className="dark:bg-black bg-gray-100 flex flex-col sticky top-0 h-screen z-50
      transition-all duration-300 ease-in-out w-64"
        >
          <div className="menu px-2 py-1">
            <div className="logo pt-1 ml-1 w-full h-[40px] rounded-lg flex items-center gap-2 px-2 py-0.5 justify-between">
              <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
              <button
                className="h-full w-[35px] p-1 rounded-[4px] hover:bg-gray-200 dark:hover:bg-gray-700 
             transition-colors flex items-center justify-center"
                onClick={() => setIsHistoryOpen(false)}
              >
                <LuPanelLeftClose className="w-5 h-5" />
              </button>
            </div>
            <div className="ListItem space-y-0.5 transition-all duration-300 ease-in-out">
              {sidebarActionsItem
                .filter((_, index) => index !== 0)
                .map((item, index) => (
                  <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
                ))}
            </div>
          </div>
          <div className="history flex-1 overflow-y-auto px-2 py-1 mt-2">
            <div className="name pt-1 w-full rounded-lg flex items-center gap-2 py-0.5">
              <span className=" text-left font-bold ml-2 cursor-pointer py-2">Chat History</span>
            </div>
            <div className="listItem overflow-y-auto max-h-[95%]">
              {historyList.map((title, index) => (
                <HistoryItem
                  key={index}
                  title={title}
                  isSelected={selectedIndex === index}
                  isActive={activeIndex === index}
                  onClick={() => handleActive(index)}
                  onMore={(event) => handleMoreClick(event, index)}
                />
              ))}
            </div>
          </div>
          <button
            className={`profile h-[60px] border-t dark:border-gray-300/20 border-gray-300 
             flex items-center px-1 transition-all duration-300 ease-in-out
             hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer
             ${isProfileModalOpen ? "bg-gray-300 dark:bg-gray-900" : ""}`}
            onClick={handleProfileClick}
          >
            <UserItem
              avatar={
                <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
              }
              name="Doraemon"
              status="online"
            />
            <div className="mr-2 text-2xl text-black dark:text-white">
              <IoIosArrowUp />
            </div>
          </button>
        </div>
      ) : (
        <div className="smailSidebar sticky top-0 h-screen w-12 bg-gray-100 dark:bg-black flex flex-col items-center py-1 transition-all duration-300 ease-in-out">
          {sidebarActionsItem.map((item, index) => (
            <div key={index} className="relative group w-full flex justify-center">
              <button
                className="p-2 rounded mt-2 w-[95%] hover:bg-gray-200 dark:hover:bg-gray-600 
             flex items-center justify-center transition-all duration-300 dark:text-white"
                onClick={item.action}
              >
                {item.icon}
              </button>
              <span
                className="absolute top-1/2 left-[110%] -translate-y-1/2 
             whitespace-nowrap bg-gray-200 dark:bg-gray-800 dark:text-white 
             text-sm px-2 py-1 rounded shadow
             opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                {item.name}
              </span>
            </div>
          ))}
          <button
            className="mt-auto mb-2  dark:bg-black
         w-7 h-7 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out 
          hover:bg-gray-300/80 hover:text-gray-900 hover:dark:bg-gray-900 hover:shadow-md"
            onClick={handleProfileClick}
          >
            <Image src={logo} alt="profile" className="rounded-full object-contain w-8 h-8" />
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
