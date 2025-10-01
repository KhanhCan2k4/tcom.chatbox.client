import { Message } from "./message";
import { User } from "./user";

export interface Chat {
  id: string;
  title: string;
  createdAt: string;
  type: number;
  receiver?: User;
  lastMessage?: Message;
  isAccepted?: boolean;
}

export type CreateChatDTO = {
  receiverId?: string;
  message: string;
};

export type SupportChatDTO = {
  message: string;
};
