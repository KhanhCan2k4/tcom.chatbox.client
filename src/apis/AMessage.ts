import { API_END_POINTS } from "@/constants/end-points";
import { TMessageFilter } from "@/constants/types";
import api from "@/lib/api";
import { ApiResponse } from "@/models/api-response";
import { Message, SearchConversationResponse } from "@/models/message";
import { CursorPaginatedResponse } from "@/models/pagination";
import { buildQuery } from "@/utils/build-query";

export type TSearchConversationFilter = {
  size: number;
  keyword?: string;
  senderId?: string;
  startedDate?: string;
  endedDate?: string;
};
export const MessageAPI = {
  async getMessages(filters: TMessageFilter) {
    const query = buildQuery(filters);
    try {
      const res = await api.get<CursorPaginatedResponse<Message>>(`/messages?${query}`);
      if (res.data.statusCode !== 200) {
        console.error("Error fetching message:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to fetch data");
    }
  },

  async searchConversation(
    chatId: string,
    filters: TSearchConversationFilter
  ): Promise<ApiResponse<SearchConversationResponse>> {
    const query = buildQuery(filters);

    const res = await api.get<ApiResponse<SearchConversationResponse>>(
      `${API_END_POINTS.MESSAGES.SEARCH_IN_MESSAGES(chatId)}?${query}`
    );

    return res.data;
  },
};
