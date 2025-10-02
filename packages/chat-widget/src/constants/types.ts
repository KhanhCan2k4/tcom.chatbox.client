import { Mode, Role } from "@chat-widget/constants/enum";
import React from "react";
import { Socket } from "socket.io-client";

export type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default" | "outline" | "icon" | "submit" | "color";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
  size?: "sm" | "md" | "lg";
};

export type TChatMessageProps = {
  role: Role;
  label: string;
  isComplated: boolean;
  error?: string;
  isLoading?: boolean;
};

export type TPost = {
  id: string;
  author: string;
  content: string;
  isDeleted?: boolean;
  isRead?: boolean;
};

export type TPostProps = {
  postId: string;
  socket: Socket;
  author: string;
  content: string;
  isLast: boolean;
  createdAt: string;
  deletedAt?: string;
  isLastRead?: boolean;
};

export type TChat = {
  id: string;
  title: string;
  type: Role;
  created_at: string;
  updated_at: string;
};

export type TMessage = {
  id: string;
  content: string;
  creator_id?: string;
  status?: number;
  created_at?: string;
};

export type TRole = {
  role: Role;
  setRole: React.Dispatch<React.SetStateAction<Role>>;
};

export type TMode = {
  mode: Mode;
  setMode: React.Dispatch<React.SetStateAction<Mode>>;
};

export type TChatFilter = {
  page: number;
  size: number;
  type: number;
  searchKeyword?: string;
};

export type TMessageFilter = {
  chatId: string;
  cursor?: string;
  direction?: string;
  size: number;
  search?: string;
};

export type TUserFilter = {
  page: number;
  size: number;
  isAdmin?: boolean;
  search?: string;
};

export type TSearchConversationFilter = {
  size: number;
  page: number;
  keyword?: string;
  senderId?: string;
  startedDate?: string;
  endedDate?: string;
};

export type TRangeOption = "today" | "7d" | "30d" | "custom" | "clear";

export type TDateRange = {
  startDate: string;
  endDate: string;
};

export type TFetchChatBotCallbacks = {
  onCreated?: (chatId: string) => void;
  onDelta?: (delta: { chatId: string | null; content: string }) => void;
  onCompleted?: (final: { chatId: string | null; content: string }) => void;
  onError?: (error: string) => void;
};
