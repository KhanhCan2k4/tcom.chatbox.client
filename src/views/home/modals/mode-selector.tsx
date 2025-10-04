"use client";
import { MODES } from "@/constants/conversation-mode";

type Props = {
  selectedMode: string | null;
  onSelectMode: (mode: string) => void;
};

export default function ModeSelector({ selectedMode, onSelectMode }: Props) {
  return (
    <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#2c2c2c] px-3 py-1 rounded-xl">
      {MODES.map((mode) => (
        <button
          key={mode.key}
          onClick={() => onSelectMode(mode.key)}
          className={`px-3 py-1 text-sm font-medium rounded-lg transition-colors duration-200 ${
            selectedMode === mode.key
              ? "bg-indigo-600 text-white"
              : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#3a3a3a]"
          }`}
        >
          {mode.name}
        </button>
      ))}
    </div>
  );
}
