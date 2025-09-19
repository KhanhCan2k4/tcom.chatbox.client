import { TOKEN } from "@/constants/token";
import URLS from "@/constants/urls";
import { XClientId } from "@/constants/x-client-id";
import { CustomError } from "@/utils/custom-error";
import HttpStatusCode from "@/utils/http-status-code";
import { parseSSEChunk } from "@/utils/util";
import axios from "axios";
import Cookies from "js-cookie";

export async function ChatBotResponse(userMessage: string): Promise<string> {
  try {
    const promt = `Trả lời câu hỏi 1 cách thân thiện và gẫn gũi: ${userMessage}`;
    const res = await axios.post(
      `${URLS.CHATBOT.BASE_URL}/gemini-2.0-flash:generateContent?key=${URLS.CHATBOT.API_KEY}`,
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
    console.log("response data:", data);

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Không có phản hồi";

    return reply;
  } catch (err) {
    console.error("Gemini API error:", err);
    return "❌ Lỗi khi gọi API";
  }
}

export async function ChatBotAPIResponse(
  userMessage: string,
  onData: ({ chatId, content }: { chatId: string | null; content: string }) => void,
  chatId: string | null
) {
  const url = `${URLS.CHATBOT.API_URL}?question=${encodeURIComponent(userMessage)}${chatId != null ? "&chatId=" + chatId : ""}`;
  try {
    if (userMessage.length > 300) {
      throw new CustomError("The message you submitted was too long,please edit it and resubmit.");
    }
    const token = Cookies.get(TOKEN.ACCESS);
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await fetch(`${url}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": XClientId.APP,
        ...headers,
      },
    });

    if (!res.ok) {
      throw new CustomError(res.statusText, res.status);
    }

    if (!res.body) {
      throw new Error("Response body is null");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      const chunkStr = decoder.decode(value, { stream: true });
      const events = parseSSEChunk(chunkStr);
      for (const evt of events) {
        if (evt.data && evt.event !== "error") {
          onData(evt.data);
        } else {
          throw new CustomError(evt.data);
        }
      }
    }
  } catch (err) {
    let message = "Internal server error";
    let code = 500;
    if (err instanceof CustomError) {
      if (err.code === HttpStatusCode.UNAUTHORIZED) {
        message = "Phiên đăng nhập hết hạn hoặc chưa đăng nhập, vui lòng thử lại";
        code = HttpStatusCode.UNAUTHORIZED;
      } else {
        message = err.message;
      }
    }
    throw new CustomError(message, code);
  }
}
