"use client";
import logo from "@assets/message.png";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MenuItem from "@/components/menu-item";
import UserItem from "@/components/user-item";
import HistoryItem from "@/components/history-item";
import SearchModal from "./modals/search-modal";
import ProfileModal from "./modals/profile-modal";
import MoreModal from "./modals/more-modal";
import Icons from "@/constants/icons";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import { ChatAPI } from "@/apis/Achat";
import { useUser } from "@/providers/user-provider";
import { TChatFilter } from "@/constants/types";
import { useChatBoxHistory } from "@/providers/chatbox-history-provider";
import { IChatHistoryItem } from "@/constants/interface";
import DeleteChatModal from "./modals/delete-chat-modal";

const SIZE = 20;

export default function HistoryView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileModalPosition, setProfileModalPosition] = useState({ x: 0, y: 0 });
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);
  const { historyList, setHistoryList } = useChatBoxHistory();
  const [cSelected, setCSelected] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalPage, setTotalPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const referenceEl = useRef<HTMLButtonElement | null>(null);
  const [selectedChatAction, setSelectdChatAction] = useState<string | null>(null);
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
      const newChat = (e as CustomEvent).detail.chat as IChatHistoryItem;
      setHistoryList((prev) => [newChat, ...prev]);
      setCSelected(newChat.id);
    };
    window.addEventListener("chat-created", handleChatCreated);
    return () => window.removeEventListener("chat-created", handleChatCreated);
  }, []);

  useEffect(() => {
    if (chatId) {
      setCSelected(chatId);
    }
  }, [chatId]);
  useEffect(() => {
    if (!userId) return;
    fetchHistory(1, true);
  }, [userId]);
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
  const handleActive = (index: number) => {
    const chatId = historyList[index].id;
    setSelectdChatAction(chatId);
    router.push(`/c/${chatId}`);
  };
  const handleMoreClick = (e: React.MouseEvent<HTMLButtonElement>, index: number) => {
    setSelectdChatAction(historyList[index].id);
    referenceEl.current = e.currentTarget;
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
    } catch (error) {
      console.error("❌ Rename failed:", error);
    } finally {
      setSelectdChatAction(null);
      setRenamingId(null);
    }
  };
  const handleDelete = async (id: string) => {
    if (!isModalDeleteOpen) {
      setIsModalDeleteOpen(true);
      setIsMoreOpen(false);
      return;
    }
    try {
      await ChatAPI.deleteChat(id);
      setHistoryList((prev) => prev.filter((item) => item.id !== id));
      if (chatId && chatId === id) {
        router.replace("/");
      }
    } catch (error) {
      console.error("❌ Delete failed in component:", error);
    } finally {
      setIsModalDeleteOpen(false);
      setSelectdChatAction(null);
    }
  };
  const sidebarActionsItem = [
    {
      icon: (
        <button className="cursor-e-resize">
          <Icons.LuPanelRightClose />
        </button>
      ),
      name: "Open",
      action: () => setIsHistoryOpen(true),
    },
    {
      icon: (
        <button className="cursor-pointer">
          <Icons.FaQuestionCircle />
        </button>
      ),
      name: "About us",
      action: () => alert("About us"),
    },
    {
      icon: (
        <button className="cursor-pointer">
          {" "}
          <Icons.TbMessageChatbotFilled />
        </button>
      ),
      name: "New Chat",
      action: () => {
        setCSelected(null);
        setSelectdChatAction(null);
        router.replace("/");
      },
    },
    {
      icon: (
        <button className="cursor-pointer">
          <Icons.FaHistory />
        </button>
      ),
      name: "Search Conversation",
      action: () => setIsModalOpen(true),
    },
  ];

  if (!userId) {
    return null;
  }
  return (
    <div
      className={`h-screen relative flex flex-col transition-all duration-300 ease-in-out 
        ${isHistoryOpen ? "w-[260px]" : "w-12"} 
        bg-gray-100 dark:bg-[#181818]`}
    >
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
      {isHistoryOpen ? (
        <div className="ListItem px-3 py-2 space-y-1 ">
          {sidebarActionsItem.slice(1).map((item, index) => (
            <MenuItem key={index} icon={item.icon} name={item.name} onClick={item.action} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center py-1 space-y-2">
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
      )}
      {isHistoryOpen && (
        <div className="history flex-1 overflow-y-auto py-1 mx-3" onScroll={handleScroll}>
          <div className="name w-full rounded-lg flex items-center py-0.5 mb-2">
            <span className="font-bold cursor-pointer mx-3">Chat History</span>
          </div>
          {isLoading && historyList.length === 0 ? (
            <div className="flex gap-2 px-3">
              {["red", "yellow", "blue", "green"].map((color, i) => (
                <div key={i} className={`w-2 h-2 rounded-full bg-${color}-500 animate-bounce`} />
              ))}
            </div>
          ) : (
            <div className="listItem space-y-1 cursor-pointer">
              {historyList.map((item, index) => {
                return (
                  <HistoryItem
                    key={item.id}
                    title={item.title || ""}
                    isSelected={cSelected === item.id}
                    isActive={item.id === selectedChatAction || item.id == renamingId}
                    onClick={() => handleActive(index)}
                    onMore={(e: React.MouseEvent<HTMLButtonElement>) => handleMoreClick(e, index)}
                    isRenaming={renamingId === item.id}
                    onRenameDone={(newTitle) => handleRenameDone(item.id, newTitle + "")}
                  />
                );
              })}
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
      <div className="px-3 py-2 border-t dark:border-gray-300/20 border-gray-300 mt-auto">
        <button
          className={`profile w-full flex items-center justify-center rounded-xl py-2
          transition-all duration-300 hover:bg-gray-300 dark:hover:bg-[#e9e4e4]
          cursor-pointer ${isProfileModalOpen ? "bg-white dark:bg-[#232323]" : ""}`}
          onClick={handleProfileClick}
        >
          {isHistoryOpen ? (
            <>
              <UserItem
                avatar={<Image src={logo} alt="logo" className="rounded-full w-7 h-7" />}
                name={user?.fullname + ""}
              />
              <Icons.IoIosArrowUp className="mr-2 text-xl text-black dark:text-white" />
            </>
          ) : (
            <Image src={logo} alt="logo" className="rounded-full w-7 h-7" />
          )}
        </button>
      </div>

      {/* Modals */}
      <SearchModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      {selectedChatAction && (
        <>
          <MoreModal
            onClose={() => {
              setSelectdChatAction(null);
              setIsMoreOpen(false);
              referenceEl.current = null;
            }}
            isOpen={isMoreOpen}
            x={
              (referenceEl && referenceEl.current?.getBoundingClientRect().left) ||
              0 + window.scrollX
            }
            y={
              (referenceEl && referenceEl.current?.getBoundingClientRect().top) ||
              0 + window.scrollY
            }
            historyId={selectedChatAction}
            onRename={(id) => setRenamingId(id)}
            onDelete={handleDelete}
          />
          <DeleteChatModal
            historyId={selectedChatAction}
            onDelete={handleDelete}
            isOpen={isModalDeleteOpen}
            onClose={() => {
              setIsModalDeleteOpen(false);
            }}
          />
        </>
      )}
      <ProfileModal
        isOpen={isProfileModalOpen}
        position={profileModalPosition}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
}
