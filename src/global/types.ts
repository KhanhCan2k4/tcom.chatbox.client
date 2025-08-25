import { Role } from "@/constants/enum";
import { Socket } from "socket.io-client";

export type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
};

export type TChatMessageProps = {
  role: Role;
  label: string;
};

export type TPost = {
  id: string;
  author: string;
  content: string;
};

export type TPostProps = {
  postId: string;
  socket: Socket;
  author: string;
  content: string;
  isLast: boolean;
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
  creator_id: string;
  status?: number;
  created_at?: string;
};

export type TMode = {
  mode: Role;
  setMode: (m: Role) => void;
};
