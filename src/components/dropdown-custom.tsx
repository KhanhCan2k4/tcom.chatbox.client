import { useState, useRef, useEffect } from "react";
import { IoChevronDown } from "react-icons/io5";

interface DropdownCustomProps {
  options: string[];
  onSelect: (value: string) => void;
  placeholder?: string;
}

export default function DropdownCustom({ options, onSelect, placeholder }: DropdownCustomProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option: string) => {
    setSelected(option);
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <div className="relative text-[14px]" ref={dropdownRef}>
      {/* Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2 bg-white dark:bg-[#353535] rounded-lg cursor-pointer focus:bg-gray-200 dark:focus:bg-[#2b2b2b] transition"
      >
        <span className="text-gray-700 dark:text-white">
          {selected || placeholder || "Select option"}
        </span>
        <IoChevronDown
          className={`ml-2 transition-transform ${isOpen ? "rotate-180" : "rotate-0"}`}
        />
      </button>

      {/* Menu */}
      {isOpen && (
        <ul className="absolute left-0 right-0 mt-2 p-2 bg-white dark:bg-[#353535] dark:border-[#2b2b2b] w-60 border-1 border-gray-200 rounded-2xl shadow z-10 max-h-60 overflow-auto">
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleSelect(option)}
              className={`px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#2b2b2b] rounded-xl mb-1 ${
                option === selected ? "bg-gray-200 dark:bg-[#2b2b2b] font-medium" : ""
              }`}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
