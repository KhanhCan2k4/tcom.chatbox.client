import React, { useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

type MessageInputProps = {
  placeholder: string;
  onSend?: (value: string) => void;
};

export default function QuestionInput({ placeholder, onSend }: MessageInputProps) {
  const [value, setValue] = useState("");

  // Handling input change events
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  // Send message content
  const handleSend = () => {
    if (!value.trim()) return;
    if (onSend) onSend(value);
    setValue("");
  };

  // Handle key press event in input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex gap-5 dark:bg-[#303030] py-3 px-4 rounded-full border border-gray-300/20 w-[80%]">
      <input
        type="text"
        placeholder={placeholder}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="w-full ml-3 outline-none"
      />
      <button onClick={handleSend} className="rounded-full p-2.5 cursor-pointer bg-white">
        <FaArrowUp className="text-black" />
      </button>
    </div>
  );
}
