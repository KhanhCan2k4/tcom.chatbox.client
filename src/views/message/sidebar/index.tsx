"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import URLS from "@/constants/urls";
import Link from "next/link";
import Image from "next/image";
import { cn, getFirstAndLast } from "@/utils/util";
import Icons from "@/constants/icons";
import ButtonCustom from "@/components/button";
import { ChatAPI } from "@/apis/AChat";
import SIZE from "@/constants/size";
import { useEffect, useRef, useState } from "react";
import { Chat } from "@/models/chat";
import { useChat } from "@/providers/chat-provider";
import { useSocket } from "@/providers/socket-provider";
import { useUser } from "@/providers/user-provider";
import MessageSidebarSkeleton from "./skeleton";
import { IModal } from "@/constants/interface";
import MODAL_TYPES from "@/constants/modal-type";
import UserModal from "../modal/user-modal";
import LastMessagePreview from "../post/last-message-preview";
import { useMessage } from "@/providers/unread-messages";
import { Message } from "@/models/message";
import { SOCKET_EVENTS } from "@/constants/socket-events";
import ChatTime from "./chat-time";
import ChatMenu from "./chat-menu";
import DeleteChatModal from "../modal/delete-chat-modal";
import { usePathname, useRouter } from "next/navigation";
import { LoadingTime } from "@/constants/enum";
import { MdMailOutline } from "react-icons/md";

export function MessageSidebarContainer() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [urMessages, setUrMessages] = useState<Message[] | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [modal, setModal] = useState<IModal | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [unreadMap, setUnreadMap] = useState<Record<string, number>>({});
  const [totalUnread, setTotalUnread] = useState(0);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { currentChat } = useChat();
  const { setUnreadMessages, setChatId } = useMessage();
  const router = useRouter();
  const pathname = usePathname();

  const containerRef = useRef<HTMLDivElement>(null);
  const originalTitleRef = useRef<string>("");

  const socket = useSocket();
  const { setCurrentChat } = useChat();
  const userId = useUser().user?.sub;

  // Fetch chat list with pagination
  const fetchChat = async (pageNumber: number, keyword?: string) => {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    const start = Date.now();
    const res = await ChatAPI.getChats({
      page: pageNumber,
      size: SIZE.CHAT,
      type: 1,
      searchKeyword: keyword,
    });

    const elapsed = Date.now() - start;
    if (elapsed < LoadingTime.MinTime && keyword) {
      await new Promise((resolve) => setTimeout(resolve, LoadingTime.MinTime - elapsed));
    }

    const chatData = res.data.data;
    const { total, totalPage, totalInPage } = res.data;

    if (pageNumber === 1) {
      setChats(chatData);
    } else {
      if (chatData.length > 0) {
        setChats((prev) => [...prev, ...chatData]);
      }
    }

    if (pageNumber >= totalPage) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }

    if (pageNumber === 1) {
      setLoading(false);
    } else {
      setLoadingMore(false);
    }
  };

  // Handle infinite scroll to load more chats
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || !hasMore) return;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) {
      setPage((prev) => prev + 1);
    }
  };

  // Handle delete chat
  const handleDeleteChat = async (chatId: string) => {
    try {
      await ChatAPI.deleteChat(chatId);
      setChats((prev) => prev.filter((c) => c.id !== chatId));
      setModal(null);

      if (pathname === `/messages/${chatId}`) {
        router.push("/messages");
      }
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  // Register (join) a specific chat room
  const handleChatRegister = (chat: Chat) => {
    setCurrentChat(chat);
    const messageIds = urMessages?.map((msg) => msg.id) ?? [];

    socket.emit(SOCKET_EVENTS.JOIN_CHAT, {
      userId,
      chatId: chat.id,
      messageIds: messageIds,
    });
  };

  // Open a modal with given type and extra data
  const openModal = (type: string, data?: any, extra?: Partial<IModal>) => {
    setModal(null);
    setTimeout(() => {
      setModal({
        type,
        data,
        ...extra,
      });
    }, 0);
  };

  const openUserModal = () => openModal(MODAL_TYPES.VIEW);
  const openConfirmDeleteChat = (chatId: string) => {
    openModal(MODAL_TYPES.DELETE, chatId, {
      content: {
        title: "Delete Chat",
        description:
          "You cannot complete the operation after deleting a copy of this conversation.",
      },
      onConfirm: () => handleDeleteChat(chatId),
    });
  };

  const updateChatList = (chats: Chat[], chatId: string, messages: Message[]): Chat[] => {
    if (!messages || messages.length === 0) return chats;

    const latestMessage = messages[0];
    console.log("latestMessage: ", latestMessage);

    const updatedChats = chats.map((chat) =>
      chat.id === chatId ? { ...chat, lastMessage: latestMessage } : chat
    );

    const target = updatedChats.find((chat) => chat.id === chatId);
    if (!target) return updatedChats;

    // Set this chat in first
    const others = updatedChats.filter((chat) => chat.id !== chatId);
    return [target, ...others];
  };

  // Handle search after 500 ms
  useEffect(() => {
    const delay = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  // Initial load of chat list (first page)
  useEffect(() => {
    setPage(1);
    fetchChat(1, debouncedSearch);
    if (typeof document !== "undefined") {
      originalTitleRef.current = document.title;
    }
  }, [debouncedSearch]);

  // Load more chats when page state increases
  useEffect(() => {
    if (page > 1) {
      fetchChat(page, debouncedSearch);
    }
  }, [page, debouncedSearch]);

  // Handle socket events for chat notifications
  useEffect(() => {
    if (!socket) return;
    const handleChatNotification = (data: any) => {
      // console.log("data handleChatNotification:", data.data);
      const { chatId, unreadMessages, unreadCount } = data.data;

      setUnreadMap((prev) => {
        const updated = { ...prev, [chatId]: unreadCount };
        const total = Object.values(updated).reduce((sum: number, c) => sum + (c as number), 0);
        setTotalUnread(total);
        return updated;
      });

      setUrMessages(unreadMessages);
      setChatId(chatId);

      if (!chatId || !unreadMessages || unreadMessages.length === 0) return;
      setChats((prev) => updateChatList(prev, chatId, unreadMessages));
    };

    const handleReadMessage = (data: any) => {
      // console.log("sidebar: handleResponseReadMessage", data);
      setUnreadMessages(data.data);
    };

    socket.on(SOCKET_EVENTS.CHAT_NOTIFICATION, handleChatNotification);
    socket.on(SOCKET_EVENTS.RESPONSE_READ_MESSAGE, handleReadMessage);
    return () => {
      socket.off(SOCKET_EVENTS.CHAT_NOTIFICATION, handleChatNotification);
      socket.off(SOCKET_EVENTS.RESPONSE_READ_MESSAGE, handleReadMessage);
    };
  }, [socket]);

  useEffect(() => {
    if (currentChat) {
      setChats((prev) => {
        const exists = prev.some((c) => c.id === currentChat.id);
        if (exists) return prev;
        return [currentChat, ...prev];
      });
    }
  }, [currentChat]);

  // update chats list when there is a change in currentChat
  useEffect(() => {
    if (!currentChat?.lastMessage) return;

    setChats((prev) => {
      const existing = prev.find((c) => c.id === currentChat.id);
      if (!existing) return prev;

      const isSameMessage = existing.lastMessage?.id === currentChat.lastMessage?.id;

      const updated = prev.map((chat) =>
        chat.id === currentChat.id
          ? {
              ...chat,
              lastMessage: {
                ...(currentChat.lastMessage as Message),
                isRead: true,
              },
            }
          : chat
      );

      // if it is a new message → push to the top
      if (!isSameMessage) {
        const target = updated.find((c) => c.id === currentChat.id)!;
        const others = updated.filter((c) => c.id !== currentChat.id);
        return [target, ...others];
      }

      // if it's just an update (edit/delete) → keep the same position
      return updated;
    });
  }, [currentChat]);

  // update tab title and manage status when user leaves/re-tabs chat
  useEffect(() => {
    if (currentChat) {
      document.title = `${currentChat.receiver?.fullname ?? "Chat"} | ${originalTitleRef.current}`;
    } else {
      document.title = originalTitleRef.current;
    }
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        if (currentChat) {
          const messageIds = urMessages?.map((msg) => msg.id) ?? [];

          socket.emit(SOCKET_EVENTS.JOIN_CHAT, {
            userId,
            chatId: currentChat.id,
            messageIds: messageIds,
          });
        }
      } else {
        socket.emit(SOCKET_EVENTS.LEAVE_CHAT, { userId, chatId: currentChat?.id });
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [currentChat, urMessages, socket]);

  // show number of unread messages on title when user leaves tab
  useEffect(() => {
    const originalTitle = document.title;
    if (document.hidden && totalUnread > 0) {
      document.title = `(${totalUnread}) | ${originalTitleRef.current}`;
    } else {
      document.title = originalTitle;
    }
  }, [totalUnread]);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="p-3 flex  justify-between items-start gap-3 border-b border-gray-200 dark:border-gray-700">
        <ToggleSidebar />
        <div>
          <ButtonCustom
            variant="pill"
            icon={<Icons.AddIcon className="size-4" />}
            label="New Chat"
            size="sm"
            color="blue"
            onClick={() => openUserModal()}
          />
        </div>
      </div>

      <div className="relative w-full p-3 border-b border-gray-200 dark:border-gray-700">
        <input
          type="text"
          placeholder="Search chat..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-9 py-2 rounded-full border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
        focus:border-blue-500 outline-none transition-all"
        />
        <Icons.SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 " />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            <Icons.IoIosClose className="w-5 h-5" />
          </button>
        )}
      </div>

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-3 space-y-2"
      >
        {loading ? (
          <MessageSidebarSkeleton count={5} />
        ) : (
          <>
            {chats.length === 0 && !loading && (
              <p className="text-center text-gray-500 py-4">No results found</p>
            )}
            {chats.map((chat) => {
              const isActive = chat.id === currentChat?.id;

              return (
                <Link
                  key={chat.id}
                  href={URLS.MAIN.MESSAGE_DETAIL(chat.id)}
                  onClick={() => handleChatRegister(chat)}
                  className={cn(
                    "flex justify-between gap-3 p-3 transition rounded-lg group",
                    isActive
                      ? "bg-gray-100 dark:bg-gray-800"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <div className="relative w-9 h-9">
                    {chat.title === "default" ? (
                      <Image
                        src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(chat.receiver?.fullname) || "U"}`}
                        alt={chat.title}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                        <MdMailOutline size={24} />
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex-1 ${!chat.lastMessage ? "flex items-center" : ""} overflow-hidden`}
                  >
                    <div
                      className={`flex justify-between items-center ${!chat.lastMessage ? "flex-1" : ""}`}
                    >
                      {chat.title == "default" ? (
                        <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100">
                          {chat.receiver?.fullname}
                        </span>
                      ) : (
                        <span className="text-[15px] font-semibold  text-gray-900 dark:text-gray-100 block">
                          {chat.title}
                        </span>
                      )}

                      <div className="flex items-center h-4">
                        <div
                          className={`${openMenuId === chat.id ? "block" : "hidden group-hover:block"} `}
                        >
                          <ChatMenu
                            chatId={chat.id}
                            openMenuId={openMenuId}
                            setOpenMenuId={setOpenMenuId}
                            onDelete={(chatId) => openConfirmDeleteChat(chatId)}
                          />
                        </div>
                        <div
                          className={`${openMenuId === chat.id ? "hidden" : "block group-hover:hidden"} `}
                        >
                          {chat.lastMessage?.createdAt && (
                            <ChatTime date={chat.lastMessage?.createdAt} />
                          )}
                        </div>
                      </div>
                    </div>
                    {chat.lastMessage && (
                      <div className="flex justify-between items-center">
                        <LastMessagePreview
                          message={chat.lastMessage}
                          currentUserId={userId!}
                          isActive={isActive}
                        />
                        {chat.id !== currentChat?.id &&
                          chat.lastMessage &&
                          !chat.lastMessage?.isRead &&
                          chat.lastMessage?.createdByUserId !== userId && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          )}
                      </div>
                    )}
                  </div>
                </Link>
              );
            })}
            {loadingMore && (
              <div className="flex justify-center">
                <div className="w-5 h-5 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
              </div>
            )}
          </>
        )}
      </div>

      <UserModal modal={modal} setModal={setModal} />
      <DeleteChatModal modal={modal} setModal={setModal} />
    </div>
  );
}
