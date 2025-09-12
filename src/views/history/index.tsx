"use client";
import logo from "@assets/message.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import HistoryItem from "@/components/history-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";
import Icons from "@/constants/icons";
import { TMode } from "@/constants/types";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import axios from "axios";
import { ChatAPI } from "@/apis/Achat";
import { TChatFilter } from "@/utils/chat";
import { useUser } from "@/providers/user-provider";
interface TChatHistoryItem {
  id: string;
  title?: string;
  [key: string]: any;
}
const SIZE = 20;
export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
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
  const router = useRouter();
  const userId = useUser().user?.sub;
  console.log("userId", userId);
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsHistoryOpen(false);
      } else {
        setIsHistoryOpen(true);
      }
    };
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
    return () => {
      window.removeEventListener("chat-created", handleChatCreated);
    };
  }, []);
  useEffect(() => {
    fetchHistory(page);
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
    return () => {
      window.removeEventListener("chat-selected", handleChatSelected);
    };
  }, [historyList]);
  const fetchHistory = async (page: number) => {
    try {
      setIsLoading(true);
      const filters: TChatFilter = {
        page,
        size: SIZE,
        type: 0,
      };
      const res = await ChatAPI.getChats(filters);
      const items = res?.data?.data || [];
      const totalPage = res?.data?.totalPage || 1;

      setHistoryList((prev) => {
        const merged = [...prev, ...items];
        return merged.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      setTotalPage(totalPage);
      setHasMore(page < totalPage);
    } catch (error) {
      console.error("❌ Error fetching chat history:", error);
    } finally {
      setIsLoading(false);
    }
  };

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
      action: () => {
        setActiveIndex(null);
        setSelectedHistoryId(null);
        router.push("/");
      },
    },
    {
      icon: <Icons.FaHistory />,
      name: "Search Conversation",
      action: () => setIsModalOpen(true),
    },
  ];
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    if (hasMore && target.scrollTop + target.clientHeight >= target.scrollHeight - 20) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchHistory(nextPage);
    }
  };
  const handleClick = (msg: string) => {
    alert(`Đã nhấn nút: ${msg}`);
  };
  const handleActive = (index: number) => {
    const chatId = historyList[index].id;
    setActiveIndex(index);
    setSelectedHistoryId(chatId);

    // 👉 Chuyển URL để HomeView đọc chatId
    router.push(`/c/${chatId}`);
  };
  const handleMoreClick = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    index: number
  ) => {
    event.stopPropagation();
    setSelectedHistoryId(historyList[index].id);
    setReferenceEl(event.currentTarget as HTMLElement);
    setIsMoreOpen(true);
  };
  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    setProfileModalPosition({ x: rect.left, y: rect.top - 240 });
    setIsProfileModalOpen((prev) => !prev);
  };
  const handleRenameDone = async (id: string, newTitle: string) => {
    try {
      const data = await ChatAPI.renameChat(id, newTitle);
      setHistoryList((prev) =>
        prev.map((item) => (item.id === id ? { ...item, title: newTitle } : item))
      );
      setRenamingId(null);
      console.log("✅ Rename success:", data);
    } catch (error) {
      console.error("❌ Rename failed:", error);
    }
  };
  const handleDelete = async (id: string) => {
    try {
      await ChatAPI.deleteChat(id);
      setHistoryList((prev) => prev.filter((item) => item.id !== id));
      console.log("✅ Delete success");
    } catch (error) {
      console.error("❌ Delete failed in component:", error);
    }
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
        <div className="history flex-1 overflow-y-auto py-1 mx-3" onScroll={handleScroll}>
          <div className="name w-full rounded-lg flex items-center py-0.5 mb-2">
            <span className="font-bold cursor-pointer mx-3">Chat History</span>
          </div>
          {isLoading && hasMore && historyList.length === 0 ? (
            <div className="flex flex-row gap-2 px-3">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-bounce"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-500 animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-.5s]"></div>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:-.7s]"></div>
            </div>
          ) : (
            <div className="listItem space-y-1">
              {historyList.map((item, index) => (
                <HistoryItem
                  key={item.id || index}
                  title={item.title + ""}
                  isSelected={selectedHistoryId === item.id}
                  isActive={activeIndex === index}
                  onClick={() => handleActive(index)}
                  onMore={(event) => handleMoreClick(event, index)}
                  isRenaming={renamingId === item.id}
                  onRenameDone={(newTitle) => handleRenameDone(item.id, newTitle)}
                />
              ))}
              {isLoading && hasMore && historyList.length > 0 && (
                <div className="flex flex-row gap-2 px-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500 animate-bounce [animation-delay:-.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-.5s]"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-bounce [animation-delay:-.7s]"></div>
                </div>
              )}
            </div>
          )}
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
      {isModalOpen && <SearchModal onClose={() => setIsModalOpen(false)} />}
      {isMoreOpen && selectedHistoryId && (
        <MoreModal
          onClose={() => {
            setIsMoreOpen(false);
            setSelectedIndex(null);
            setSelectedHistoryId(null);
            setReferenceEl(null);
          }}
          referenceEl={referenceEl}
          historyId={selectedHistoryId}
          onRename={(id) => setRenamingId(id)}
          onDelete={async (id) => await handleDelete(id)}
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
