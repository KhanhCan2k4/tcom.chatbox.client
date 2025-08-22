const URLS = {
  AUTH: {
    LOGIN: "/login",
    RESET_PASSWORD: "/reset-password",
  },
  CHATBOT: {
    API_KEY: process.env.NEXT_PUBLIC_GEMINI_API_KEY,
    BASE_URL: "https://generativelanguage.googleapis.com/v1beta/models",
  },
};

export default URLS;
