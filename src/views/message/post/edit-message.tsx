import { useEffect, useRef, useState } from "react";

type TEditMessageProps = {
  initialValue: string;
  onSave: (newValue: string) => void;
  onCancel: () => void;
};

export default function EditMessage({ initialValue, onSave, onCancel }: TEditMessageProps) {
  const [value, setValue] = useState(initialValue);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
          onClick={() => onSave(value)}
          className="px-2 py-1 text-sm rounded-md bg-blue-500 text-white cursor-pointer"
        >
          Lưu
        </button>
      </div>
    </div>
  );
}
