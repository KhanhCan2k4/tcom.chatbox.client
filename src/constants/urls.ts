const URLS = {
  AUTH: {
    LOGIN: "/login",
    RESET_PASSWORD: "/reset-password",
  },
  CHATBOT: {
    API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    BASE_URL: "https://generativelanguage.googleapis.com/v1beta/models",
    API_URL: "http://192.168.1.31:3000/api/messages/ai/without-login",
  },
  MAIN: {
    HOME: "/",
    MESSAGE: "/message",
    ABOUT: "/about",
    PROFILE: "/profile",
    HISTORY: "/history",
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
