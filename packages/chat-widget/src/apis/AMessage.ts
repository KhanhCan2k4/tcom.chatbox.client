import { API_END_POINTS } from "@chat-widget/constants/end-points";
import { TMessageFilter, TSearchConversationFilter } from "@chat-widget/constants/types";
import api from "@chat-widget/lib/api";
import { Message } from "@chat-widget/models/message";
import { CursorPaginatedResponse, PaginatedResponse } from "@chat-widget/models/pagination";
import { buildQuery } from "@chat-widget/utils/build-query";

export const MessageAPI = {
  async getMessages(filters: TMessageFilter) {
    const query = buildQuery(filters);
    try {
      const res = await api.get<CursorPaginatedResponse<Message>>(
        `${API_END_POINTS.MESSAGES.GET_LIST}?${query}`
      );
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
  ): Promise<PaginatedResponse<Message>> {
    const query = buildQuery(filters);
    try {
      const res = await api.get<PaginatedResponse<Message>>(
        `${API_END_POINTS.MESSAGES.SEARCH_IN_MESSAGES(chatId)}?${query}`
      );
      if (res.data.statusCode !== 200) {
        console.error("Error searching messages:", res.data.message);
      }
      return res.data;
    } catch (error) {
      throw new Error("Failed to search conversation");
    }
  },
};
