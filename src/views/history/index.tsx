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
      className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2
             bg-black not-first-of-type:border border-gray-600 shadow-lg rounded-lg w-220 p-4 z-50"
    >
      <button onClick={onClose} className="absolute top-2 right-2 text-white text-2xl">
        <IoIosCloseCircle />
      </button>
      <h2 className="font-bold text-white mb-3">Search Conversation</h2>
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
        <HistoryItem title="ket qua tim kiem 1" />
        <HistoryItem title="ket qua tim kiem 2" />
        <HistoryItem title="ket qua tim kiem 3" />
        <HistoryItem title="ket qua tim kiem 4" />
        <HistoryItem title="ket qua tim kiem 5" />
        <HistoryItem title="ket qua tim kiem 6" />
        <HistoryItem title="ket qua tim kiem 7" />
        <HistoryItem title="ket qua tim kiem" />
        <HistoryItem title="ket qua tim kiem" />
        <HistoryItem title="ket qua tim kiem" />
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
      className="absolute bg-gray-800 shadow-lg rounded-lg w-40 p-0.5 z-50 space-y-0.5"
    >
      <MenuItem icon={<MdDriveFileRenameOutline />} name="Rename"></MenuItem>
      <MenuItem icon={<MdDelete />} name="Delete"></MenuItem>
      <MenuItem icon={<FaShare />} name="share"></MenuItem>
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
  return (
    <div className="bg-black flex flex-col h-screen sticky left-0 top-0">
      <div className="menu px-2 py-1">
        <div className="logo pt-1 w-full h-[40px] rounded-lg flex items-center gap-2 px-2 py-0.5">
          <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
          <span className="flex-1 text-left font-bold">AskTcom</span>
        </div>

        <div className="ListItem space-y-0.5 p-1">
          <MenuItem
            icon={<FaQuestionCircle />}
            name="About Us"
            onClick={() => handleClick("About us")}
          />
          <MenuItem
            icon={<TbMessageChatbotFilled />}
            name="New Chat With TCOM"
            onClick={() => handleClick("TbMessageChatbotFilled")}
          />
          <MenuItem
            icon={<FaHistory />}
            name="Search Conversation"
            onClick={() => setIsModalOpen(true)}
          />
          <MenuItem
            icon={<BsFillPeopleFill />}
            name="Chat With Others"
            onClick={() => handleClick("Chat With Others")}
          />
        </div>
      </div>
      <div className="history flex-1 overflow-y-auto px-2 py-1">
        <div className="name pt-1 w-full h-[5%] rounded-lg flex items-center gap-2 px-2 py-0.5">
          <span className="flex-1 text-left font-bold">Chat History</span>
        </div>
        <div className="listItem overflow-y-auto max-h-[95%]  ">
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
          <HistoryItem
            title="Đây là nội  nacbacsacsac ácbjashcjkascjbsajhcbasjkcnkajsncjkascjasncas..."
            onClick={() => handleClick("Chat item clicked")}
            onMore={(event) => {
              const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
              setMorePosition({ x: rect.right + 5, y: rect.top });
              setIsMoreOpen(true);
            }}
          />
        </div>
      </div>
      <div className="profile h-[60px] border-t border-gray-600 flex items-center px-2">
        <li
          className={`flex items-center w-full h-full px-2.5 text-left 
        whitespace-nowrap overflow-hidden overflow-ellipsis
        transition-colors duration-150 ease-in-out
        bg-black text-white
        hover:bg-gray-300/80 hover:text-gray-900 hover:shadow-md`}
        >
          <span className="flex-shrink-0 h-full aspect-square rounded-full overflow-hidden flex items-center justify-center">
            <Image src={logo} alt="logo" className="rounded-full object-contain w-5 h-full" />
          </span>
          <div className="flex flex-col justify-center ml-2 w-4/5 h-full">
            <span className="font-bold">ABC</span>
            <span className="text-sm text-gray-400 hover:text-gray-800">online</span>
          </div>
        </li>
      </div>
      {isModalOpen && <SearchModal onClose={() => setIsModalOpen(false)} />}
      {isMoreOpen && <MoreModal position={morePosition} onClose={() => setIsMoreOpen(false)} />}
    </div>
  );
}
