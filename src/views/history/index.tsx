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
      className="fixed left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2
           bg-black border border-gray-600 shadow-lg rounded-lg w-220 p-4 z-50"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-white">Search Conversation</h2>
        <button onClick={onClose} className="text-white text-2xl">
          <IoIosCloseCircle />
        </button>
      </div>
      <div className="relative w-full mb-2">
        <input
          type="text"
          placeholder="Search..."
          className="w-full p-2 pr-12 border rounded-md  border-gray-600 text-white placeholder-white bg-gray-700"
        />
        <button
          onClick={() => alert("Search clicked")}
          className="absolute right-1 top-1/2 -translate-y-1/2 text-white text-xl p-1"
        >
          <IoSearchSharp />
        </button>
      </div>
      <label className="text-white font-medium mb-1 block">Result</label>
      <div className=" result space-y-1 text-white  overflow-y-auto max-h-[calc(250px-80px)]">
        <div className="noResult flex flex-col items-center justify-center">
          <label className="mb-2 text-white font-medium">No result</label>
          <div className="flex items-center justify-center h-20 w-20">
            <Image src={logo} alt="logo" className="rounded-full object-contain" />
          </div>
        </div>
        <div>
          {historyList.map((title, index) => (
            <HistoryItem key={index} title={title} />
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
      className="absolute bg-gray-800 shadow-lg rounded-lg w-40 p-1 z-50 space-y-1"
    >
      <div className="menu-list">
        {menuOpenMoreItems.map((item, index) => (
          <MenuItem key={index} icon={item.icon} name={item.name} />
        ))}
      </div>
    </div>
  );
};
export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [morePosition, setMorePosition] = useState({ x: 0, y: 0 });
  const handleClick = (msg: string) => {
    alert(`Đã nhấn nút: ${msg}`);
  };
  const menuItems = [
    {
      icon: <FaQuestionCircle />,
      name: "About Us",
      onClick: () => handleClick("About us"),
    },
    {
      icon: <TbMessageChatbotFilled />,
      name: "New Chat With TCOM",
      onClick: () => handleClick("TbMessageChatbotFilled"),
    },
    {
      icon: <FaHistory />,
      name: "Search Conversation",
      onClick: () => setIsModalOpen(true),
    },
    {
      icon: <BsFillPeopleFill />,
      name: "Chat With Others",
      onClick: () => handleClick("Chat With Others"),
    },
  ];
  return (
    <div className="bg-black flex flex-col h-screen sticky left-0 top-0 z-100">
      <div className="menu px-2 py-1">
        <div className="logo pt-1 ml-2  w-full h-[40px] rounded-lg flex items-center gap-2 px-2 py-0.5">
          <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
          <span className="flex-1 text-left font-bold">AskTcom</span>
        </div>
        <div className="ListItem space-y-0.5 ">
          {menuItems.map((item, index) => (
            <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.onClick} />
          ))}
        </div>
      </div>
      <div className="history flex-1 overflow-y-auto px-2 py-1">
        <div className="name pt-1 w-full h-[5%] rounded-lg flex items-center gap-2 px-2 py-0.5">
          <span className="flex-1 text-left font-bold ml-2">Chat History</span>
        </div>
        <div className="listItem overflow-y-auto max-h-[95%] ml-2 ">
          {historyList.map((title, index) => (
            <HistoryItem
              key={index}
              title={title}
              onClick={() => handleClick(`Chat item ${index + 1} clicked`)}
              onMore={(event) => {
                const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
                setMorePosition({ x: rect.right + 5, y: rect.top });
                setIsMoreOpen(true);
              }}
            />
          ))}
        </div>
      </div>
      <div className="profile h-[60px] border-t border-gray-600 flex items-center px-2">
        <li
          className={`flex items-center w-full  px-2.5 text-left 
    whitespace-nowrap overflow-hidden overflow-ellipsis
    transition-colors duration-150 ease-in-out rounded-2xl
    bg-black text-white
    hover:bg-gray-500 hover:text-gray-900 hover:shadow-md
    mt-1`}
        >
          <span className="flex-shrink-0 h-full aspect-square rounded-full overflow-hidden flex items-center justify-center">
            <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
          </span>
          <div className="flex flex-col justify-center ml-2 w-4/5 h-full">
            <span className="font-bold">Doraemon</span>
            <span className="text-sm hover:text-gray-800">online</span>
          </div>
        </li>
      </div>
      {isModalOpen && <SearchModal onClose={() => setIsModalOpen(false)} />}
      {isMoreOpen && <MoreModal position={morePosition} onClose={() => setIsMoreOpen(false)} />}
    </div>
  );
}
