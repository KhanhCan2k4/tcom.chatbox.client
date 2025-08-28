import { Mode, Role } from "@/constants/enum";
import React from "react";
import { Socket } from "socket.io-client";

export type TButton = {
  label?: string;
  onClick?: () => void;
  variant?: "circle" | "pill" | "default" | "outline" | "icon";
  icon?: React.ReactNode;
  disabled?: boolean;
  color?: "green" | "red" | "blue" | "yellow" | "gray";
  size?: "sm" | "md" | "lg";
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

export type TRole = {
  role: Role;
  setRole: React.Dispatch<React.SetStateAction<Role>>;
};

export type TMode = {
  mode: Mode;
  setMode: React.Dispatch<React.SetStateAction<Mode>>;
};
