const API_URL = "https://72pvbbn7-3001.asse.devtunnels.ms/api";
const SOCKET_URL = "https://72pvbbn7-4000.asse.devtunnels.ms/chat";

const API_END_POINTS = {
  AUTH: {
    LOGIN: `/auth/login`,
    FORGOT_PASSWORD: `/auth/forgot-password`,
    RESET_PASSWORD: `/auth/reset-password`,
    CHANGE_PASSWORD: `/auth/change-password`,
    ME: `/auth/me`,
  },
  MESSAGES: {
    GET_LIST: `/messages`,
    SEARCH_IN_MESSAGES: (chatId: string) => `/messages/${chatId}/search`,
  },
  CONVERSATIONS: {
    GET_LIST: (query: string) => `/chat/batched?${query}`,
    PENDDING_SUPPORT_LIST: "chat/admin/list",
    CREATE: `/chat`,
    UPDATE: `/chat`,
    DELETE: (id: string) => `/chat/${id}`,
    DETAIL: (chatId: string) => `/chat/${chatId}`,
    CHATBOT: "/chat/conversation",
    SUPPORT: "/chat/admin",
  },
  USERS: {
    GET_LIST: (query: string) => `/users?${query}`,
  },
};

export { API_URL, SOCKET_URL, API_END_POINTS };
