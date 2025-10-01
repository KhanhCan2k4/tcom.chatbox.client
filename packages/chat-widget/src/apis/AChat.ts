import { API_END_POINTS } from "@/constants/end-points";
import { TChatFilter } from "@/constants/types";
import api from "@/lib/api";
import { ApiResponse } from "@/models/api-response";
import { Chat, CreateChatDTO, SupportChatDTO } from "@/models/chat";

import { PaginatedResponse } from "@/models/pagination";
import { buildQuery } from "@/utils/build-query";
import { CustomError } from "@/utils/custom-error";

export const ChatAPI = {
  async getChats(filters: TChatFilter) {
    const query = buildQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<Chat>>(
        API_END_POINTS.CONVERSATIONS.GET_LIST(query)
      );
      if (res.data.statusCode !== 200) {
        console.error("Error fetching chats:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw error;
    }
  },
  async renameChat(id: string, newTitle: string) {
    try {
      const res = await api.put(API_END_POINTS.CONVERSATIONS.UPDATE, {
        id,
        title: newTitle,
      });
      return res.data;
    } catch (error: any) {
      console.error("❌ Rename failed:", error.response?.data || error);
      throw error;
    }
  },
  async deleteChat(id: string) {
    try {
      const res = await api.delete(API_END_POINTS.CONVERSATIONS.DELETE(id));
      return res.data;
    } catch (error: any) {
      console.error("❌ Delete failed:", JSON.stringify(error.response?.data || error, null, 2));
      throw error;
    }
  },
  async search(page: number, searchKeyword: string, size: number = 10, type: number = 0) {
    try {
      const res = await api.get("/chat/batched", {
        params: { page, size, type, searchKeyword },
      });
      return res.data?.data?.data || [];
    } catch (error: any) {
      console.error("❌ Search failed:", JSON.stringify(error.response?.data || error, null, 2));
      throw error;
    }
  },

  async getChat(chatId: string) {
    try {
      const res = await api.get<ApiResponse<Chat>>(API_END_POINTS.CONVERSATIONS.DETAIL(chatId));
      if (res.data.statusCode !== 200) {
        throw new CustomError(res.data.message.toString(), res.data.statusCode);
      }
      return res.data;
    } catch (error) {
      if (error instanceof CustomError) {
        throw new CustomError(error.message, error.code);
      }
      throw new CustomError("Error call api");
    }
  },
  async creatNewChat(newChat: CreateChatDTO) {
    try {
      const res = await api.post<ApiResponse<Chat>>(API_END_POINTS.CONVERSATIONS.CREATE, newChat);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching chats:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },

  async createNewSupportChat(supportChatDto: SupportChatDTO) {
    try {
      const response = await api.post<ApiResponse<Chat>>(
        API_END_POINTS.CONVERSATIONS.SUPPORT,
        supportChatDto
      );
      return response.data.data;
    } catch (error) {
      throw new CustomError("create new chat failed, pls try again.");
    }
  },
};
