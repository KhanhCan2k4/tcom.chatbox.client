const URLS = {
  AUTH: {
    LOGIN: "/login",
  },
  MAIN: {
    MESSAGES: "/messages",
    MESSAGE_DETAIL: (_id: string) => `/messages/${_id}`,
  },
};

export default URLS;
