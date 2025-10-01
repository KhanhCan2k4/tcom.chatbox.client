import { ChatAPI } from "@/apis/AChat";
import UserApi from "@/apis/AUser";
import ModalCustom from "@/components/modal-custom";
import Icons from "@/constants/icons";
import { IModal } from "@/constants/interface";
import MODAL_TYPES from "@/constants/modal-type";
import SIZE from "@/constants/size";
import { TUserFilter } from "@/constants/types";
import { CreateChatDTO } from "@/models/chat";
import { User } from "@/models/user";
import { useChat } from "@/providers/chat-provider";
import { cn, getFirstAndLast } from "@/utils/util";
// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import UserListSkeleton from "./user-list-skeleton";
import { LoadingTime } from "@/constants/enum";

type TUserModalProps = {
  modal: IModal | null;
  setModal: React.Dispatch<React.SetStateAction<IModal | null>>;
};

export default function UserModal({ modal, setModal }: TUserModalProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState({
    create: false,
    fetch: false,
    more: false,
  });
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const router = useNavigate();
  const { setCurrentChat } = useChat();

  const setLoadingState = (key: keyof typeof loading, value: boolean) => {
    setLoading((prev) => ({ ...prev, [key]: value }));
  };

  const fetchUsers = async (pageNumber: number, keyword?: string) => {
    if (pageNumber === 1) {
      setLoadingState("fetch", true);
    } else {
      setLoadingState("more", true);
    }
    const filters: TUserFilter = {
      page: pageNumber,
      size: SIZE.USER,
      search: keyword,
    };

    const start = Date.now();
    const res = await UserApi.getUsers(filters);
    const elapsed = Date.now() - start;
    if (elapsed < LoadingTime.MinTime && keyword) {
      await new Promise((resolve) => setTimeout(resolve, LoadingTime.MinTime - elapsed));
    }

    const userData = res.data;
    const { totalPage } = res;
    if (pageNumber === 1) {
      setUsers(userData);
    } else {
      if (userData.length > 0) {
        setUsers((prev) => [...prev, ...userData]);
      }
    }

    if (pageNumber >= totalPage) {
      setHasMore(false);
    } else {
      setHasMore(true);
    }

    if (pageNumber === 1) {
      setLoadingState("fetch", false);
    } else {
      setLoadingState("more", false);
    }
  };

  const handleCreateNewChat = async (userId: string) => {
    setLoadingState("create", true);
    const newChat: CreateChatDTO = {
      receiverId: userId,
      message: "Hello message auto",
    };
    const res = await ChatAPI.creatNewChat(newChat);
    setLoadingState("create", false);
    setModal(null);

    if (res.data) {
      setCurrentChat(res.data);
      router(`/messages/${res.data.id}`);
    }
  };

  useEffect(() => {
    if (modal?.type === MODAL_TYPES.VIEW) {
      setUsers([]);
      setPage(1);
      setHasMore(true);
      fetchUsers(1);
    }
  }, [modal]);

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
    fetchUsers(1, debouncedSearch);
  }, [debouncedSearch]);

  // Load more chats when page state increases
  useEffect(() => {
    if (page > 1) {
      fetchUsers(page, debouncedSearch);
    }
  }, [page, debouncedSearch]);

  const handleLoadMore = () => {
    if (hasMore && !loading.more) {
      setPage((prev) => prev + 1);
    }
  };
  return (
    <>
      {modal?.type === MODAL_TYPES.VIEW && (
        <ModalCustom
          title="New Chat"
          size="lg"
          open
          onClose={() => setModal(null)}
          isLoading={loading.create}
        >
          <div
            className={`relative w-full pb-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 transition-colors`}
          >
            <input
              type="text"
              placeholder="Search chat..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-9 py-2 rounded-full border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500
        focus:border-blue-500 outline-none transition-all"
            />
            <Icons.SearchIcon className="absolute left-3 top-1/3 -translate-y-1/3 w-5 h-5 text-gray-400 " />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/3 -translate-y-1/3 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <Icons.IoIosClose className="w-5 h-5" />
              </button>
            )}
          </div>
          <div
            className="h-[350px] overflow-y-auto"
            onScroll={(e) => {
              const target = e.currentTarget;
              if (target.scrollTop + target.clientHeight >= target.scrollHeight - 20) {
                handleLoadMore();
              }
            }}
          >
            {loading.fetch ? (
              <UserListSkeleton count={5} />
            ) : (
              <>
                {users.map((user) => (
                  <a
                    key={user.id}
                    href={"#"}
                    onClick={(e) => {
                      e.preventDefault();
                      if (user.chatId) {
                        router(`/messages/${user.chatId}`);
                        setModal(null);
                      } else {
                        handleCreateNewChat(user.id);
                      }
                    }}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                    )}
                  >
                    <div className="relative w-10 h-10">
                      {/* <Image
                        src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(user.fullname) || "U"}`}
                        alt={user.fullname}
                        width={36}
                        height={36}
                        className="rounded-full"
                      /> */}
                    </div>

                    <div className="flex-1 overflow-hidden">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                          {user.fullname}
                        </span>
                        <span className="text-sm text-gray-500">{user.email}</span>
                      </div>
                    </div>
                    <div className="bg-blue-200 px-3 rounded-full flex items-center py-1">
                      <span className="text-xs text-blue-900 font-semibold">{user.role}</span>
                    </div>
                  </a>
                ))}
              </>
            )}

            {loading.more && <p className="text-center py-2">Loading...</p>}
          </div>
        </ModalCustom>
      )}
    </>
  );
}
