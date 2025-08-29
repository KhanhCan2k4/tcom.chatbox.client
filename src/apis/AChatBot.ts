import URLS from "@/constants/urls";
import { XClientId } from "@/constants/x-client-id";
import api from "@/lib/api";
import { parseSSEChunk } from "@/utils/util";
import axios from "axios";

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

// export async function ChatBotAPIResponse(userMessage: string, onMessage: (msg: string) => void) {
//   try {
//     const prompt = `Trả lời câu hỏi 1 cách thân thiện thêm emoji cho sinh động và gẫn gũi: ${userMessage}`;

//     const res = await fetch(`${URLS.CHATBOT.BASE_URL}`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({ question: prompt }),
//     });

//     if (!res.body) {
//       throw new Error("Response body is null");
//     }

//     const reader = res.body.getReader();
//     const decoder = new TextDecoder("utf-8");

//     while (true) {
//       const { value, done } = await reader.read();
//       if (done) {
//         onMessage("[DONE]");
//         break;
//       }

//       const chunk = decoder.decode(value, { stream: true });
//       console.log("chunk:", chunk);
//       onMessage(chunk);
//     }
//   } catch (err) {
//     console.error("Gemini API error:", err);
//     onMessage("❌ Lỗi khi gọi API");
//   }
// }

export async function ChatBotAPIResponse(userMessage: string, onMessage: (msg: string) => void) {
  const url = `${URLS.CHATBOT.API_URL}?question=${encodeURIComponent(userMessage)}`;
  try {
    const res = await fetch(`${url}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": XClientId.APP,
      },
    });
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
        if (evt.data?.data) {
          onMessage(evt.data.data);
        }
      }
    }
  } catch (err) {
    console.error("ChatBot API error:", err);
    onMessage("❌ Try later!!!");
  }
}
