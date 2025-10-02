"use client";
import Icons from "@chat-widget/constants/icons";
import { ChatAPI } from "@chat-widget/apis/AChat";
import SIZE from "@chat-widget/constants/size";
import { useEffect, useRef, useState } from "react";
import { Chat } from "@chat-widget/models/chat";
import { useChat } from "@chat-widget/providers/chat-provider";
import { useSocket } from "@chat-widget/providers/socket-provider";
import { useUser } from "@chat-widget/providers/user-provider";
import MessageSidebarSkeleton from "./skeleton";
import { IModal } from "@chat-widget/constants/interface";
import MODAL_TYPES from "@chat-widget/constants/modal-type";
import { useMessage } from "@chat-widget/providers/unread-messages";
import { Message } from "@chat-widget/models/message";
import { SOCKET_EVENTS } from "@chat-widget/constants/socket-events";
import DeleteChatModal from "../modal/delete-chat-modal";
import { LoadingTime } from "@chat-widget/constants/enum";
import ChatItem from "./items/chat-item";
import URLS from "@chat-widget/constants/urls";
import { useNavigate } from "react-router-dom";
import { useScope } from "@chat-widget/providers/scope-provider";
import { PaginatedResponse } from "@chat-widget/models/pagination";
import TabsFilter from "./tabs-filter";
import { ChatWidgetProps } from "@chat-widget/app/main";

export function MessageSidebarContainer({ topSideBar, bottomSideBar }: ChatWidgetProps) {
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
  const { scope } = useScope();
  const { currentChat } = useChat();
  const { setUnreadMessages, setChatId } = useMessage();
  const router = useNavigate();
  const pathname = window.location.pathname;

  const containerRef = useRef<HTMLDivElement>(null);
  const originalTitleRef = useRef<string>("");

  const socket = useSocket();
  const { setCurrentChat } = useChat();
  const userId = useUser().user?.sub;

  const [mode, setMode] = useState<"all" | "pending">("all");

  // Fetch chat list with pagination
  const fetchChat = async (pageNumber: number, keyword?: string) => {
    if (pageNumber === 1) {
      setLoading(true);
    } else {
      setLoadingMore(true);
    }
    const start = Date.now();
    let res: PaginatedResponse<Chat>;

    switch (mode) {
      case "all":
        res = await ChatAPI.getChats({
          page: pageNumber,
          size: SIZE.CHAT,
          type: 1,
          searchKeyword: keyword,
        });
        break;
      case "pending":
        res = await ChatAPI.getPendingConversations({
          page: pageNumber,
          size: SIZE.CHAT,
          type: 1,
        });
        break;
    }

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
        router("/messages");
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

    router(`${URLS.MAIN.MESSAGES}/${chat.id}`);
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
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        if (currentChat) {
          document.title = `${currentChat.receiver?.fullname ?? "Chat"} | ${originalTitleRef.current}`;
        } else {
          document.title = originalTitleRef.current;
        }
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

  useEffect(() => {
    fetchChat(page, debouncedSearch);
  }, [mode]);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 px-3">
      {topSideBar}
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
      {scope === "external" && (
        <div className="w-full p-3">
          <TabsFilter activeTab={mode} onChange={setMode} />
        </div>
      )}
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
            {chats.map((chat) => (
              <ChatItem
                key={chat.id}
                chat={chat}
                currentChatId={currentChat?.id}
                userId={userId!}
                openMenuId={openMenuId}
                setOpenMenuId={setOpenMenuId}
                onDelete={(id) => openConfirmDeleteChat(id)}
                onRegister={handleChatRegister}
              />
            ))}
            {loadingMore && (
              <div className="flex justify-center">
                <div className="w-5 h-5 border-3 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
              </div>
            )}
          </>
        )}
      </div>
      {bottomSideBar}

      <DeleteChatModal modal={modal} setModal={setModal} />
    </div>
  );
}
