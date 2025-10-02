const API_URL = "http://192.168.1.27:3001/api";
const SOCKET_URL = "http://192.168.1.27:4000/chat";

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
