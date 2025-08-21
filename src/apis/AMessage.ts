import api from "@/lib/api";

export async function getMessages() {
  try {
    const res = await api.get("/messages");
    return res.data;
  } catch (error) {
    throw new Error("Failed to fetch data");
  }
}
