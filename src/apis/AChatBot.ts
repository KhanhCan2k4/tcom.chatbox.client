import { ChatboxSseDataType, ChatboxSseEvent } from "@/constants/chatbox-sse";
import { API_END_POINTS, API_URL } from "@/constants/end-points";
import { TOKEN } from "@/constants/token";
import { TFetchChatBotCallbacks } from "@/constants/types";
import URLS from "@/constants/urls";
import { XClientId } from "@/constants/x-client-id";
import { CustomError } from "@/utils/custom-error";
import HttpStatusCode from "@/utils/http-status-code";
import { createSSEReader } from "@/utils/sse-client";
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

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ Không có phản hồi";

    return reply;
  } catch (err) {
    console.error("Gemini API error:", err);
    return "❌ Lỗi khi gọi API";
  }
}

export async function ChatBotAPIResponse(
  userMessage: string,
  chatId: string | null,
  { onCreated, onDelta, onCompleted, onError }: TFetchChatBotCallbacks
) {
  const url = `${API_URL}${API_END_POINTS.CONVERSATIONS.CHATBOT}`;
  try {
    if (userMessage.length > 300) {
      throw new CustomError("The message you submitted was too long,please edit it and resubmit.");
    }
    const token = Cookies.get(TOKEN.ACCESS);
    const headers: Record<string, string> = {};
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const payload = {
      question: userMessage,
      chatId,
    };
    const res = await fetch(`${url}`, {
      method: "POST",
      headers: {
        Accept: "text/event-stream",
        "Content-Type": "application/json",
        "x-client-id": XClientId.APP,
        ...headers,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new CustomError(res.statusText, res.status);
    }

    if (!res.body) {
      throw new Error("Response body is null");
    }

    const reader = res.body.getReader();

    const sse = createSSEReader(reader, {
      onopen: () => console.log("SSE opened"),
      onerror: (err) => console.error("SSE error", err),
      onclose: () => console.log("SSE closed"),
    });

    sse.addEventListener(ChatboxSseEvent.MESSAGE, (evt) => {
      console.log(evt?.data);
      const data = evt?.data;
      if (!data) return;
      if (data.type === ChatboxSseDataType.CREATED) {
        onCreated?.(data?.chatId);
      } else if (data.type === ChatboxSseDataType.COMPLETED) {
        onCompleted?.(data);
      } else if (data.type === ChatboxSseDataType.TITLE_GENERATE) {
        //
      }
    });

    sse.addEventListener(ChatboxSseEvent.DELTA, (evt) => {
      onDelta?.(evt?.data);
    });

    sse.start().catch(console.error);
  } catch (err) {
    let message = "Internal server error";
    let code = 500;
    if (err instanceof CustomError) {
      if (err.code === HttpStatusCode.UNAUTHORIZED) {
        message = "Your session has expired or you are not logged in, please try again.";
        code = HttpStatusCode.UNAUTHORIZED;
      } else {
        message = err.message;
      }
    }
    throw new CustomError(message, code);
  }
}
