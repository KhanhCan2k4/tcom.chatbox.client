import { ChatAPI } from "@/apis/Achat";
import UserApi from "@/apis/AUser";
import ModalCustom from "@/components/modal-custom";
import { IModal } from "@/constants/interface";
import MODAL_TYPES from "@/constants/modal-type";
import SIZE from "@/constants/size";
import { TUserFilter } from "@/constants/types";
import { CreateChatDTO } from "@/models/chat";
import { User } from "@/models/user";
import { useChat } from "@/providers/chat-provider";
import { cn, getFirstAndLast } from "@/utils/util";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

type TUserModalProps = {
  modal: IModal | null;
  setModal: React.Dispatch<React.SetStateAction<IModal | null>>;
};

export default function UserModal({ modal, setModal }: TUserModalProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();
  const { setCurrentChat } = useChat();

  const fetchUsers = async (pageNumber: number) => {
    setLoadingMore(true);
    const filters: TUserFilter = {
      page: pageNumber,
      size: SIZE.USER,
      status: 1,
    };
    const userData = (await UserApi.getUsers(filters)).data;

    if (pageNumber === 1) {
      setUsers(userData);
    } else {
      if (userData.length > 0) {
        setUsers((prev) => [...prev, ...userData]);
      }
    }

    if (!userData || userData.length < SIZE.USER) {
      setHasMore(false);
    }

    setLoadingMore(false);
  };

  const handleCreateNewChat = async (userId: string) => {
    setLoading(true);
    const newChat: CreateChatDTO = {
      receiverId: userId,
      message: "Hello message auto",
    };
    const res = await ChatAPI.creatNewChat(newChat);
    setLoading(false);
    setModal(null);

    if (res.data) {
      setCurrentChat(res.data);
      router.push(`/messages/${res.data.id}`);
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

  const handleLoadMore = () => {
    if (hasMore && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchUsers(nextPage);
    }
  };
  return (
    <>
      {modal?.type === MODAL_TYPES.VIEW && (
        <ModalCustom title="User" size="lg" open onClose={() => setModal(null)} isLoading={loading}>
          <div
            className="max-h-[400px] overflow-y-auto"
            onScroll={(e) => {
              const target = e.currentTarget;
              if (target.scrollTop + target.clientHeight >= target.scrollHeight - 20) {
                handleLoadMore();
              }
            }}
          >
            {users.map((user) => (
              <Link
                key={user.id}
                href={"#"}
                onClick={() => handleCreateNewChat(user.id)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                )}
              >
                <div className="relative w-10 h-10">
                  <Image
                    src={`https://avatar.iran.liara.run/username?username=${getFirstAndLast(user.fullname) || "U"}`}
                    alt={user.fullname}
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                </div>

                <div className="flex-1 overflow-hidden">
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {user.fullname}
                    </span>
                    <span className="text-sm text-gray-500">{user.email}</span>
                  </div>
                </div>
              </Link>
            ))}
            {loadingMore && <p className="text-center py-2">Loading...</p>}
          </div>
        </ModalCustom>
      )}
    </>
  );
}
