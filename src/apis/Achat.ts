import { TChatFilter } from "@/constants/types";
import api from "@/lib/api";
import { ApiResponse } from "@/models/api-response";
import { Chat, CreateChatDTO } from "@/models/chat";
import { PaginatedResponse } from "@/models/pagination";
import { buildQuery } from "@/utils/build-query";

export const ChatAPI = {
  async getChats(filters: TChatFilter) {
    const query = buildQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<Chat>>(`/chat/batched?${query}`);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching chats:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },

  async getChat(chatId: string) {
    try {
      const res = await api.get<ApiResponse<Chat>>(`/chat/${chatId}`);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching chats:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },

  async creatNewChat(newChat: CreateChatDTO) {
    try {
      const res = await api.post<ApiResponse<Chat>>(`/chat`, newChat);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching chats:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },
};
