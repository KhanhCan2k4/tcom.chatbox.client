"use client";
import QuestionInput from "@/components/MessageInput";

export default function ChatPrint() {
  return (
    <div>
      <div className="flex flex-col items-center justify-center h-screen w-full">
        <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>
        <QuestionInput
          placeholder="Ask me something..."
          onSend={(value) => console.log("Giá trị nhập: ", value)}
        />
      </div>
    </div>
  );
}
