"use client";
import logo from "@assets/message.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import HistoryItem from "@/components/history-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";
import Icons from "@/constants/icons";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import { ChatAPI } from "@/apis/AChat";
import { useParams } from "next/navigation";

import { useUser } from "@/providers/user-provider";
import { TChatFilter } from "@/constants/types";

interface TChatHistoryItem {
  id: string;
  title?: string;
  createdAt?: string;
  [key: string]: any;
}

const SIZE = 20;

export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const [historyList, setHistoryList] = useState<TChatHistoryItem[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalPage, setTotalPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [referenceEl, setReferenceEl] = useState<HTMLElement | null>(null);
  const params = useParams();
  const chatId = params?.slug as string;
  const router = useRouter();
  const userId = useUser().user?.sub;
  const user = useUser().user;
  useEffect(() => {
    const handleResize = () => setIsHistoryOpen(window.innerWidth >= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    const handleChatCreated = (e: Event) => {
      const newChat = (e as CustomEvent).detail.chat as TChatHistoryItem;
      setHistoryList((prev) => [newChat, ...prev]);
      setActiveIndex(0);
      setSelectedHistoryId(newChat.id);
    };
    window.addEventListener("chat-created", handleChatCreated);
    return () => window.removeEventListener("chat-created", handleChatCreated);
  }, []);
  useEffect(() => {
    const handleChatSelected = (e: Event) => {
      const chatId = (e as CustomEvent).detail.chatId as string;
      const index = historyList.findIndex((item) => item.id === chatId);
      if (index !== -1) {
        setActiveIndex(index);
        setSelectedHistoryId(chatId);
      }
    };
    window.addEventListener("chat-selected", handleChatSelected);
    return () => window.removeEventListener("chat-selected", handleChatSelected);
  }, [historyList]);
  useEffect(() => {
    if (!userId) return;
    fetchHistory(1, true);
  }, [userId]);
  console.log("day laf user", user);
  const fetchHistory = async (page: number, reset = false) => {
    try {
      setIsLoading(true);
      const filters: TChatFilter = { page, size: SIZE, type: 0 };
      const res = await ChatAPI.getChats(filters);

      const items = res?.data?.data || [];
      const totalPage = res?.data?.totalPage || 1;

      setHistoryList((prev) => {
        const merged = reset ? items : [...prev, ...items];
        return merged.sort(
          (a, b) => new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime()
        );
      });
      setTotalPage(totalPage);
      setHasMore(page < totalPage);
      setPage(page);
    } catch (error) {
      console.error("❌ Error fetching chat history:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (hasMore && target.scrollTop + target.clientHeight >= target.scrollHeight - 20) {
      fetchHistory(page + 1);
    }
  };
  const isActiveItem = (itemId: string) => {
    return chatId === itemId;
  };
  const isSelectedItem = (itemId: string) => {
    return selectedHistoryId === itemId;
  };
  const handleActive = (index: number) => {
    const chatId = historyList[index].id;
    setActiveIndex(index);
    // setSelectedHistoryId(chatId);
    router.push(`/c/${chatId}`);
  };
  const handleMoreClick = (event: React.MouseEvent<HTMLButtonElement>, index: number) => {
    event.stopPropagation();
    setSelectedHistoryId(historyList[index].id);
    setReferenceEl(event.currentTarget as HTMLElement);
    setIsMoreOpen(true);
  };
  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
    setIsProfileModalOpen((prev) => !prev);
  };
  const handleRenameDone = async (id: string, newTitle: string) => {
    try {
      await ChatAPI.renameChat(id, newTitle);
      setHistoryList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, title: newTitle } : item))
      );
      setRenamingId(null);
    } catch (error) {
      console.error("❌ Rename failed:", error);
    }
  };
  const handleDelete = async (id: string) => {
    try {
      await ChatAPI.deleteChat(id);
      setHistoryList((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error("❌ Delete failed in component:", error);
    }
  };
  const sidebarActionsItem = [
    { icon: <Icons.LuPanelRightClose />, name: "Open", action: () => setIsHistoryOpen(true) },
    { icon: <Icons.FaQuestionCircle />, name: "About us", action: () => alert("About us") },
    {
      icon: <Icons.TbMessageChatbotFilled />,
      name: "New Chat",
      action: () => {
        setActiveIndex(null);
        setSelectedHistoryId(null);
        router.push("/");
      },
    },
    { icon: <Icons.FaHistory />, name: "Search Conversation", action: () => setIsModalOpen(true) },
  ];
  if (!userId) {
    return null;
  }
  return (
    <div
      className={`h-screen flex flex-col transition-all duration-300 ease-in-out 
        ${isHistoryOpen ? "w-1/5" : "w-12"} 
        bg-gray-100 `}
    >
      <div className="menu px-3 py-1 pt-3 flex items-center justify-between">
        {isHistoryOpen && (
          <>
            <ToggleSidebar />
            <button
              className="h-9 w-9 p-1 rounded hover:bg-gray-200 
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
          {sidebarActionsItem.slice(1).map((item, index) => (
            <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-1 space-y-2">
          {sidebarActionsItem.map((item, index) => (
            <div key={index} className="relative group flex justify-center">
              <button
                className="p-2 rounded hover:bg-gray-200 
                 transition-colors flex items-center justify-center"
                onClick={item.action}
              >
                {item.icon}
              </button>
              <span
                className="absolute left-full ml-2 top-1/2 -translate-y-1/2 whitespace-nowrap 
                bg-gray-200   text-sm px-1 py-1.5 rounded shadow 
                opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50"
              >
                {item.name}
              </span>
            </div>
          ))}
        </div>
      )}
      {isHistoryOpen && (
        <div className="history flex-1 overflow-y-auto py-1 mx-3" onScroll={handleScroll}>
          <div className="name w-full rounded-lg flex items-center py-0.5 mb-2">
            <span className=" cursor-pointer mx-3">Chat History</span>
          </div>
          {isLoading && historyList.length === 0 ? (
            <div className="flex gap-2 px-3">
              {["red", "yellow", "blue", "green"].map((color, i) => (
                <div key={i} className={`w-2 h-2 rounded-full bg-${color}-500 animate-bounce`} />
              ))}
            </div>
          ) : (
            <div className="listItem space-y-1">
              {historyList.map((item, index) => (
                <HistoryItem
                  key={item.id}
                  title={item.title || ""}
                  isSelected={isSelectedItem(item.id)}
                  isActive={isActiveItem(item.id)}
                  onClick={() => handleActive(index)}
                  onMore={(event) => handleMoreClick(event, index)}
                  isRenaming={renamingId === item.id}
                  onRenameDone={(newTitle) => handleRenameDone(item.id, newTitle)}
                />
              ))}
              {isLoading && historyList.length > 0 && (
                <div className="flex gap-2 px-3">
                  {["red", "yellow", "blue", "green"].map((color, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full bg-${color}-500 animate-bounce`}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
      <div className="px-3 py-2 border-t  border-gray-300 mt-auto">
        <button
          className={`profile w-full flex items-center justify-center rounded-xl py-2 
          transition-all duration-300 hover:bg-gray-200  
          cursor-pointer ${isProfileModalOpen ? "bg-gray-300 " : ""}`}
          onClick={handleProfileClick}
        >
          {isHistoryOpen ? (
            <>
              <UserItem
                avatar={<Image src={logo} alt="logo" className="rounded-full w-7 h-7" />}
                name={user?.fullname + ""}
              />
              <Icons.IoIosArrowUp className="mr-2 text-xl text-black " />
            </>
          ) : (
            <Image src={logo} alt="logo" className="rounded-full w-7 h-7" />
          )}
        </button>
      </div>

      {isModalOpen && <SearchModal onClose={() => setIsModalOpen(false)} />}
      {isMoreOpen && selectedHistoryId && (
        <MoreModal
          onClose={() => {
            setIsMoreOpen(false);
            setSelectedHistoryId(null);
            setReferenceEl(null);
          }}
          referenceEl={referenceEl}
          historyId={selectedHistoryId}
          onRename={(id) => setRenamingId(id)}
          onDelete={handleDelete}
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
