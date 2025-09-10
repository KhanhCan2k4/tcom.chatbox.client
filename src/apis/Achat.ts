import api from "@/lib/api";
import { ApiResponse } from "@/models/api-response";
import { Chat } from "@/models/chat";
import { PaginatedResponse } from "@/models/pagination";
import { buildChatQuery, TChatFilter } from "@/utils/chat";

export const ChatAPI = {
  async getChats(filters: TChatFilter) {
    // localStorage.setItem("accessToken", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjZjJhNjQ3YS1kMTVlLTQxYjQtOTkyNS05YTlmMTc4NjY1MTMiLCJlbWFpbCI6InZhbmJAZ21haWwuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzU2NDUxMjE1LCJleHAiOjIxNzU2NDUxMjE1fQ.PhHlmDcuVHWTdBy_1ffHmhpbJIf8_4T0Yhd-m8SlNog");
    // localStorage.setItem("clientId", "admin");
    const query = buildChatQuery(filters);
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
};
