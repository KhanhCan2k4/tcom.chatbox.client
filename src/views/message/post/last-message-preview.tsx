import { Message } from "@/models/message";
import React from "react";

type TLastMessagePreviewProps = {
  message?: Message | null;
  currentUserId: string;
  isActive: boolean;
};
export default function LastMessagePreview({
  message,
  currentUserId,
  isActive,
}: TLastMessagePreviewProps) {
  if (!message) return null;

  if (message.deletedAt) {
    return (
      <p className="text-xs text-gray-500 dark:text-gray-400 truncate italic">
        This message was deleted
      </p>
    );
  }

  return (
    <p
      className={`text-xs ${message.createdByUserId === currentUserId || message.isRead || isActive ? "text-gray-500" : "text-black font-bold"} dark:text-gray-400 truncate`}
    >
      {message.createdByUserId === currentUserId ? <>You: {message.content}</> : message.content}
    </p>
  );
}
