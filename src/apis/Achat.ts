import api from "@/lib/api";

export async function getChat() {
  try {
    const res = await api.get("/chats");
    return res.data;
  } catch (error) {
    throw new Error("Failed to fetch data");
  }
}
