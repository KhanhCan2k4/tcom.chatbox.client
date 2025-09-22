import { useEffect, useRef, useState } from "react";

type TEditMessageProps = {
  initialValue: string;
  onSave: (newValue: string) => void;
  onCancel: () => void;
};

export default function EditMessage({ initialValue, onSave, onCancel }: TEditMessageProps) {
  const [value, setValue] = useState(initialValue);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSave = () => {
    const trimmed = value.trim();
    if (trimmed && trimmed !== initialValue) {
      onSave(trimmed);
    }
  };

  const isChanged = value.trim() !== "" && value.trim() !== initialValue.trim();

  useEffect(() => {
    if (textareaRef.current) {
      const length = textareaRef.current.value.length;
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(length, length);
    }
  }, []);

  return (
    <div className="w-full flex flex-col gap-2 p-2 rounded-md border border-gray-300">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSave(value);
          }
        }}
        className="w-full  p-2 text-black  dark:text-white focus:outline-none focus:ring-0 focus:border-transparent"
      />
      <div className="flex justify-end gap-2">
        <button
          onClick={onCancel}
          className="px-2 py-1 text-sm rounded-md bg-gray-200 dark:bg-gray-700 cursor-pointer"
        >
          Hủy
        </button>
        <button
          onClick={handleSave}
          disabled={!isChanged}
          className={`px-2 py-1 text-sm rounded-md text-white cursor-pointer ${
            isChanged ? "bg-blue-500" : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Lưu
        </button>
      </div>
    </div>
  );
}
