import Icons from "@chat-widget/constants/icons";
import { TPostProps } from "@chat-widget/constants/types";
import { useUser } from "@chat-widget/providers/user-provider";
import { useEffect, useState } from "react";
import EditMessage from "./edit-message";
import { useChat } from "@chat-widget/providers/chat-provider";
import { SOCKET_EVENTS } from "@chat-widget/constants/socket-events";
import dayjs from "@chat-widget/utils/dayjs";

export default function PostContainer({
  postId,
  socket,
  author,
  content,
  isLast,
  createdAt,
  deletedAt,
  isLastRead,
}: TPostProps) {
  const userId = useUser().user?.sub;
  const chatId = useChat().currentChat?.id;

  const isMe = author === userId;
  const [isEditing, setIsEditing] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
  const [showActions, setShowActions] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const handleDeleteMessage = (messageId: string) => {
    socket.emit(SOCKET_EVENTS.RETRIEVE_MESSAGE, {
      messageId: messageId,
      chatId: chatId,
      creatorId: userId,
    });
  };

  const handleEditMessage = (messageId: string, content: string) => {
    socket.emit(SOCKET_EVENTS.EDIT_MESSAGE, {
      query: {
        id: messageId,
        content: content,
      },
      chatId: chatId,
      creatorId: userId,
    });
  };

  const handleSave = (newValue: string) => {
    handleEditMessage(postId, newValue);
    setIsEditing(false);
  };

  const handleSelectMessage = () => {
    setSelectedMessageId((prev) => (prev === postId ? null : postId));
  };

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <div className="flex flex-col">
      {selectedMessageId === postId && (
        <div className="text-xs text-gray-400 text-center mb-1">
          {dayjs(createdAt).format("HH:mm DD MMM, YYYY")}
        </div>
      )}
      <div
        className={`flex min-w-fit pb-1 items-end group ${isMe ? "justify-end" : "justify-start"}`}
      >
        <div
          onClick={() => {
            if (isMobile) setShowActions((prev) => !prev);
          }}
          className={`flex items-center ${isEditing ? "w-[80%]" : ""} ${!isMe ? "max-w-[90%]" : ""}`}
        >
          {isMe && !isEditing && !deletedAt && (
            <div
              className={`
                flex justify-center items-center mr-2 gap-2 transition-all duration-200
                ${
                  isMobile
                    ? showActions
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-2"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }
      `}
            >
              <button
                onClick={() => setIsEditing(true)}
                className="cursor-pointer p-1.5 rounded-full shadow-md border border-gray-100 hover:bg-gray-200 dark:border-gray-600 hover:border-gray-200 dark:hover:bg-gray-700 dark:hover:border-gray-700"
              >
                <Icons.LuPencil className="w-4 h-4 text-gray-500 dark:text-gray-300" />
              </button>

              <button
                onClick={() => handleDeleteMessage(postId)}
                className="cursor-pointer p-1.5 rounded-full shadow-md border border-gray-100 dark:border-gray-600 hover:bg-gray-200 hover:border-gray-200 dark:hover:bg-gray-700 dark:hover:border-gray-700"
              >
                <Icons.FiTrash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          )}

          {isEditing ? (
            <EditMessage
              initialValue={content}
              onSave={handleSave}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <div
              id={postId}
              onClick={handleSelectMessage}
              className={`relative rounded-[18px] border px-4 py-1 
            ${
              isMe
                ? "bg-blue-500 text-white border-blue-400 dark:bg-blue-600 dark:border-blue-500"
                : "bg-gray-200 text-black border-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
            }
            break-words break-all whitespace-pre-wrap
        `}
              style={{
                wordBreak: "normal",
                overflowWrap: "anywhere",
              }}
            >
              {deletedAt ? (
                <span
                  className={`italic  ${isMe ? "text-gray-100/80 dark:text-gray-100/50" : "text-gray-400"}`}
                >
                  This message has been deleted
                </span>
              ) : (
                <span>{content}</span>
              )}
            </div>
          )}
        </div>
        <div className="ml-1 w-2 h-2">
          {isMe && isLastRead && <Icons.VscEye className="text-sm" />}
        </div>
      </div>
    </div>
  );
}
