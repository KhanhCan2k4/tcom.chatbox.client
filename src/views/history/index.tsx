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
import { IoSearchSharp } from "react-icons/io5";
import { IoIosCloseCircle } from "react-icons/io";
import { MdDriveFileRenameOutline } from "react-icons/md";
import { FaShare } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { LuPanelLeftClose, LuPanelRightClose } from "react-icons/lu";
import { IoSettingsSharp } from "react-icons/io5";
import { LuLogOut } from "react-icons/lu";
import { MdSupportAgent } from "react-icons/md";

const historyList = [
  "kết quả tìm kiếm 1 test độ dài của slidebar bên phải",
  "kết quả tìm kiếm 2",
  "kết quả tìm kiếm 3",
  "kết quả tìm kiếm 4",
  "kết quả tìm kiếm 5",
];

const menuOpenMoreItems = [
  { icon: <MdDriveFileRenameOutline />, name: "Rename" },
  { icon: <MdDelete />, name: "Delete" },
  { icon: <FaShare />, name: "Share" },
];

const SearchModal = ({ onClose }: { onClose: () => void }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);
  return (
    <div
      ref={modalRef}
      className="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 bg-gray-200
           dark:bg-gray-900 border border-gray-600 shadow-lg rounded-lg w-220 p-4 z-50"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold dark:text-white">Search Conversation</h2>
        <button onClick={onClose} className="dark:text-white text-2xl">
          <IoIosCloseCircle />
        </button>
      </div>
      <div className="relative w-full mb-2">
        <input
          type="text"
          placeholder="Search..."
          className="w-full p-2 pr-12 border rounded-md  border-gray-600 dark:text-white dark:placeholder-white bg-white dark:bg-gray-700"
        />
        <button
          onClick={() => alert("Search clicked")}
          className="absolute right-1 top-1/2 -translate-y-1/2 darK:text-white text-xl p-1"
        >
          <IoSearchSharp />
        </button>
      </div>
      <label className="dark:text-white font-bold mb-1 block">Result</label>
      <div className=" result space-y-1 dark:text-white  overflow-y-auto max-h-[calc(250px-80px)]">
        <div className="noResult flex flex-col items-center justify-center">
          <label className="mb-2 mt-12 dark:text-white font-medium">No result</label>
          <div className="flex items-center justify-center h-20 w-20">
            <Image src={logo} alt="logo" className="rounded-full object-contain" />
          </div>
        </div>
        <div>
          {historyList.map((title, index) => (
            <HistoryItem key={index} title={title} isSelected={false} />
          ))}
        </div>
      </div>
    </div>
  );
};
const MoreModal = ({
  onClose,
  position,
}: {
  onClose: () => void;
  position: { x: number; y: number };
}) => {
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
      className="fixed bg-gray-100 dark:bg-gray-900 shadow-lg rounded-lg w-30 p-1 z-50 space-y-1"
    >
      <div className="menu-list">
        {menuOpenMoreItems.map((item, index) => (
          <MenuItem key={index} icon={item.icon} name={item.name} />
        ))}
      </div>
    </div>
  );
};
const ProfileModal = ({
  onClose,
  position,
}: {
  onClose: () => void;
  position: { x: number; y: number };
}) => {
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
      className="h-[240px] fixed bg-gray-100 dark:bg-gray-900 shadow-lg p-2 z-100 right-0 w-64"
    >
      <MenuItem icon={<LuLogOut />} name="Logout" />
      <MenuItem icon={<IoSettingsSharp />} name="Setting" />
      <MenuItem icon={<MdSupportAgent />} name="Support" />
    </div>
  );
};
export default function HistoryView({
  isHistoryOpen,
  setIsHistoryOpen,
}: {
  isHistoryOpen: boolean;
  setIsHistoryOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [morePosition, setMorePosition] = useState({ x: 0, y: 0 });
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const handleClick = (msg: string) => {
    alert(`Đã nhấn nút: ${msg}`);
  };
  const handleCloseMore = () => {
    setIsMoreOpen(false);
    setSelectedIndex(null);
  };
  const sidebarActions = [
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
  return (
    <div>
      {isHistoryOpen ? (
        <div
          className="dark:bg-black bg-gray-100 flex flex-col sticky top-0 h-screen z-50
      transition-all duration-300 ease-in-out w-64"
        >
          <div className="menu px-2 py-1">
            <div className="logo pt-1 ml-1 w-full h-[40px] rounded-lg flex items-center gap-2 px-2 py-0.5">
              <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
              <span className="flex-1 text-left font-bold cursor-pointer">AskTcom</span>
              <button
                className="h-full w-[35px] p-1 rounded-[4px] hover:bg-gray-200 dark:hover:bg-gray-700 
             transition-colors flex items-center justify-center"
                onClick={() => setIsHistoryOpen(false)}
              >
                <LuPanelLeftClose className="w-5 h-5" />
              </button>
            </div>
            <div className="ListItem space-y-0.5 transition-all duration-300 ease-in-out">
              {sidebarActions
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
                  onClick={() => handleClick(`Chat item ${index + 1} clicked`)}
                  onMore={(event) => {
                    setSelectedIndex(index); 
                    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
                    setMorePosition({ x: rect.right + 5, y: rect.top });
                    setIsMoreOpen(true);
                  }}
                />
              ))}
            </div>
          </div>
          <button
            className="profile h-[60px] border-t dark:border-gray-300/20 border-gray-300 
        flex items-center px-1 transition-all duration-300 ease-in-out"
            onClick={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
              setIsProfileModalOpen(true);
            }}
          >
            <li
              className={`flex items-center w-full px-2.5 text-left 
          whitespace-nowrap overflow-hidden overflow-ellipsis
          transition-colors duration-150 ease-in-out rounded-xl
          dark:bg-black text-white hover:bg-gray-200
          dark:hover:bg-gray-500 hover:text-gray-900`}
            >
              <span className="flex-shrink-0 h-full aspect-square rounded-full overflow-hidden flex items-center justify-center">
                <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
              </span>
              <div className="flex flex-col justify-center ml-2 w-4/5 h-full">
                <span className="font-bold text-black dark:text-white">Doraemon</span>
                <span className="text-sm text-black dark:text-white">online</span>
              </div>
            </li>
          </button>
        </div>
      ) : (
        <div className="smailSidebar sticky top-0 h-screen w-12 bg-gray-100 dark:bg-black flex flex-col items-center py-1 transition-all duration-300 ease-in-out">
          {sidebarActions.map((item, index) => (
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
            className="mt-auto mb-2 hover:bg-gray-300 dark:bg-black dark:hover:bg-gray-600 
         w-10 h-10 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out"
            onClick={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              const modalHeight = 120;
              setProfileModalPosition({
                x: rect.left + rect.width / 2,
                y: rect.top - modalHeight - 120,
              });
              setIsProfileModalOpen(true);
            }}
          >
            <Image src={logo} alt="profile" className="rounded-full object-contain w-8 h-8" />
          </button>
        </div>
      )}
      {isModalOpen && <SearchModal onClose={() => setIsModalOpen(false)} />}
      {isMoreOpen && <MoreModal position={morePosition} onClose={handleCloseMore} />}
      {isProfileModalOpen && (
        <ProfileModal position={profileModalPosition} onClose={() => setIsProfileModalOpen(false)} />
      )}
    </div>
  );
}
