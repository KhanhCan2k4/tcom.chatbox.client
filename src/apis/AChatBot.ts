import axios from "axios";

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

export async function ChatBotResponse(userMessage: string): Promise<string> {
  try {
    const promt = `Trả lời câu hỏi 1 cách thân thiện thêm emoji cho sinh động và gẫn gũi: ${userMessage}`;
    const res = await axios.post(
      `${BASE_URL}/gemini-2.0-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: promt }],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const data = res.data;

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Không có phản hồi";

    return reply;
  } catch (err) {
    console.error("Gemini API error:", err);
    return "❌ Lỗi khi gọi API";
  }
}
