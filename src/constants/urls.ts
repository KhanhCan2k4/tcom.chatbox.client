const URLS = {
  AUTH: {
    LOGIN: "/login",
    RESET_PASSWORD: "/reset-password",
    CHANGE_PASSWORD: "/change-password",
  },
  CHATBOT: {
    API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    BASE_URL: "https://generativelanguage.googleapis.com/v1beta/models",
    API_URL: "http://localhost:3001/api/chat/generate",
  },
  MAIN: {
    HOME: "/",
    MESSAGES: "/messages",
    MESSAGE_DETAIL: (_id: string) => `/messages/${_id}`,
    ABOUT: "/about",
    PROFILE: "/profile",
    HISTORY: "/history",
  },
};

export default URLS;
