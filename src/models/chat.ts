import { User } from "./user";

export interface Chat {
  id: string;
  title: string;
  createdAt: string;
  type: number;
  receiver?: User;
}

export type CreateChatDTO = {
  receiverId?: string;
  message: string;
};
