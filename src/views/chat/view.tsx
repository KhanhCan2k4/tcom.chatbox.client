"use client";
import MessageInput from "./message-input";

export default function ChatView() {
  return (
    <div>
      <header className="flex justify-between p-3">
        <div>ask TCOM</div>
        <div className="flex gap-5">
          <div>login</div>
          <div>register</div>
        </div>
      </header>
      <div className="flex flex-col items-center justify-center h-screen w-full">
        <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>
        <MessageInput
          placeholder="Ask me something..."
          onSend={(value) => console.log("Giá trị nhập: ", value)}
        />
      </div>
    </div>
  );
}
