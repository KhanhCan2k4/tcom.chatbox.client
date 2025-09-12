import api from "@/lib/api";
import { ApiResponse } from "@/models/api-response";
import { Chat, CreateChatDTO } from "@/models/chat";
import { PaginatedResponse } from "@/models/pagination";
import { buildChatQuery, TChatFilter } from "@/utils/chat";

export const ChatAPI = {
  async getChats(filters: TChatFilter) {
    // localStorage.setItem("accessToken", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjZjJhNjQ3YS1kMTVlLTQxYjQtOTkyNS05YTlmMTc4NjY1MTMiLCJlbWFpbCI6InZhbmJAZ21haWwuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzU2NDUxMjE1LCJleHAiOjIxNzU2NDUxMjE1fQ.PhHlmDcuVHWTdBy_1ffHmhpbJIf8_4T0Yhd-m8SlNog");
    // localStorage.setItem("clientId", "admin");

    const query = buildChatQuery(filters);
    // console.log("📡 GET:", `/chat/batched?${query}`);
    try {
      const res = await api.get<PaginatedResponse<Chat>>(`/chat/batched?${query}`);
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
      const res = await api.put(
        `/chat`,
        {
          id,
          title: newTitle,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "x-client-id": "app",
            Accept: "application/json",
          },
        }
      );
      return res.data;
    } catch (error: any) {
      console.error("❌ Rename failed:", error.response?.data || error);
      throw error;
    }
  },
  async deleteChat(id: string) {
    try {
      const res = await api.delete(`/chat/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "x-client-id": "app",
          Accept: "application/json",
        },
        data: { id },
      });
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
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "x-client-id": "app",
          Accept: "application/json",
        },
      });
      return res.data?.data?.data || [];
    } catch (error: any) {
      console.error("❌ Search failed:", JSON.stringify(error.response?.data || error, null, 2));
      throw error;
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
  async createNewChat(newChat: CreateChatDTO) {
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
