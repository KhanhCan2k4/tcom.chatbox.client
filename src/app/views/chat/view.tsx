"use client";
import QuestionInput from "@/app/components/QuestionInput";
import ClickButton from "@components/ClickButton";

export default function ChatPrint() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div>
        <div className="flex flex-col items-center justify-center h-screen w-full">
          <h1 className="text-2xl font-bold uppercase mb-5">ask Tcom</h1>
          <QuestionInput
            placeholder="Ask me something..."
            onChange={(value) => console.log("Giá trị nhập: ", value)}
          />
        </div>
    </div>
  );
}
