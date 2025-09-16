"use client";
import { ToggleSidebar } from "@/components/toggle-sidebar";
import URLS from "@/constants/urls";
import Link from "next/link";
import Image from "next/image";
import { cn, getFirstAndLast } from "@/utils/util";
import Icons from "@/constants/icons";
import ButtonCustom from "@/components/button";
import { ChatAPI } from "@/apis/Achat";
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
import dayjs from "@/utils/dayjs";
import ChatTime from "./chat-time";

export function MessageSidebarContainer() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [urMessages, setUrMessages] = useState<Message[] | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [modal, setModal] = useState<IModal | null>(null);
  const { currentChat } = useChat();
  const { setUnreadMessages } = useMessage();

  const containerRef = useRef<HTMLDivElement>(null);

  const socket = useSocket();
  const { setCurrentChat } = useChat();
  const userId = useUser().user?.sub;

  // Fetch chat list with pagination
  const fetchChat = async (pageNumber: number) => {
    setLoading(true);
    const res = await ChatAPI.getChats({
      page: pageNumber,
      size: SIZE.CHAT,
      type: 1,
    });

    const chatData = res.data.data;

    if (pageNumber === 1) {
      setChats(chatData);
    } else {
      if (chatData.length > 0) {
        setChats((prev) => [...prev, ...chatData]);
      }
    }

    if (!chatData || chatData.length < SIZE.CHAT) {
      setHasMore(false);
    }

    setLoading(false);
  };

  // Handle infinite scroll to load more chats
  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || !hasMore) return;

    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) {
      setPage((prev) => prev + 1);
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
  const openModal = (type: string, extra?: Partial<IModal>) => {
    setModal(null);
    setTimeout(() => {
      setModal({
        type,
        ...extra,
      });
    }, 0);
  };

  const openUserModal = () => openModal(MODAL_TYPES.VIEW);

  const updateChatList = (chats: Chat[], chatId: string, messages: Message[]): Chat[] => {
    if (!messages || messages.length === 0) return chats;

    const latestMessage = messages[0];

    return chats.map((chat) =>
      chat.id === chatId ? { ...chat, lastMessage: latestMessage } : chat
    );
  };

  // Handle socket events for chat notifications
  useEffect(() => {
    if (!socket) return;
    const handleChatNotification = (data: any) => {
      // console.log("data handleChatNotification:", data.data);
      const { chatId, unreadMessages } = data.data;
      setUrMessages(unreadMessages);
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

  // Initial load of chat list (first page)
  useEffect(() => {
    fetchChat(1);
  }, []);

  // Load more chats when page state increases
  useEffect(() => {
    if (page > 1) {
      fetchChat(page);
    }
  }, [page]);

  useEffect(() => {
    if (currentChat) {
      setChats((prev) => {
        const exists = prev.some((c) => c.id === currentChat.id);
        if (exists) return prev;
        return [currentChat, ...prev];
      });
    }
  }, [currentChat]);

  useEffect(() => {
    if (!currentChat?.lastMessage) return;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === currentChat.id
          ? {
              ...chat,
              lastMessage: {
                ...(currentChat.lastMessage as Message),
                isRead: true,
              },
            }
          : chat
      )
    );
  }, [currentChat]);

  return (
    <div className="flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700">
      <div className="p-3 flex flex-col justify-between items-start gap-3 border-b border-gray-200 dark:border-gray-700">
        <ToggleSidebar />
        <ButtonCustom
          variant="pill"
          icon={<Icons.AddIcon className="size-5" />}
          label="New Chat"
          size="sm"
          color="blue"
          onClick={() => openUserModal()}
        />
      </div>

      <div className="relative w-full p-3 border-b border-gray-200 dark:border-gray-700">
        <input
          type="text"
          placeholder="Search documents..."
          className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
        focus:border-blue-500 outline-none transition-all"
        />
        <Icons.SearchIcon
          className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-blue-500 cursor-pointer"
          onClick={() => {
            console.log(1);
          }}
        />
      </div>

      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto p-3 space-y-3"
      >
        {loading ? (
          <MessageSidebarSkeleton count={5} />
        ) : (
          <>
            {chats.map((chat) => {
              const isActive = chat.id === currentChat?.id;
              return (
                <Link
                  key={chat.id}
                  href={URLS.MAIN.MESSAGE_DETAIL(chat.id)}
                  onClick={() => handleChatRegister(chat)}
                  className={cn(
                    "flex justify-between gap-3 p-3 transition rounded-lg",
                    isActive
                      ? "bg-gray-100 dark:bg-gray-800"
                      : "hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <div className="relative w-10 h-10">
                    <Image
                      src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(chat.receiver?.fullname) || "U"}`}
                      alt={chat.title}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                  </div>

                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {chat.receiver?.fullname}
                      </span>
                      <ChatTime date={chat.lastMessage?.createdAt!} />
                    </div>
                    <div className="flex justify-between items-center">
                      <LastMessagePreview
                        message={chat.lastMessage}
                        currentUserId={userId!}
                        isActive={isActive}
                      />
                      {!chat.lastMessage?.isRead &&
                        chat.lastMessage?.createdByUserId !== userId && (
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </>
        )}
      </div>

      <UserModal modal={modal} setModal={setModal} />
    </div>
  );
}
