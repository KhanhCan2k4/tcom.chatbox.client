const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;
const SOCKET_URL = `${process.env.SOCKET_URL}`;

const API_END_POINTS = {
  AUTH: {
    LOGIN: `/auth/login`,
    FORGOT_PASSWORD: `/auth/forgot-password`,
    RESET_PASSWORD: `/auth/reset-password`,
    ME: `/auth/me`,
  },
  MESSAGES: {
    SEARCH_IN_MESSAGES: (chatId: string) => `/messages/${chatId}/search`,
  },
};

export { API_URL, API_END_POINTS };
