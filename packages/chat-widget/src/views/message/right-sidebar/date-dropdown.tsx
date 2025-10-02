"use client";
import ButtonCustom from "@chat-widget/components/button";
import InputCustom from "@chat-widget/components/input-custom";
import { TRangeOption } from "@chat-widget/constants/types";
import { getDateRange } from "@chat-widget/helper";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type Option = {
  label: string;
  value: TRangeOption;
};

type DateDropdownProps = {
  open: boolean;
  onClose: () => void;
  value: { startedDate?: string; endedDate?: string }; // string thay vì Date
  onChange: (range: { startedDate?: string; endedDate?: string }) => void;
};

export default function DateDropdown({ open, onClose, value, onChange }: DateDropdownProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [range, setRange] = useState<{ startDate?: string; endDate?: string }>({
    startDate: value.startedDate,
    endDate: value.endedDate,
  });

  const options: Option[] = [
    { label: "Today", value: "today" },
    { label: "Last 7 days", value: "7d" },
    { label: "Last 30 days", value: "30d" },
    { label: "Custom range", value: "custom" },
    { label: "Clear", value: "clear" },
  ];

  const handleSelect = (val: Option["value"]) => {
    if (val === "clear") {
      onChange({ startedDate: undefined, endedDate: undefined });
      setRange({ startDate: undefined, endDate: undefined });
      onClose();
      return;
    }

    if (val !== "custom") {
      const { startDate, endDate } = getDateRange(val);
      onChange({
        startedDate: startDate.split("T")[0],
        endedDate: endDate.split("T")[0],
      });
      onClose();
    } else {
      setShowPicker(true);
    }
  };

  const handleConfirm = () => {
    if (range.startDate && range.endDate) {
      onChange({ startedDate: range.startDate, endedDate: range.endDate });
    }
    setShowPicker(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -5 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -5 }}
          transition={{ duration: 0.2 }}
          className="absolute mt-2 w-72 bg-white dark:bg-gray-700 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-50"
        >
          {!showPicker ? (
            <div className="">
              {options.map((opt) => (
                <div
                  key={opt.value}
                  className={`px-3 py-2 text-sm cursor-pointer transition hover:bg-gray-100 dark:hover:bg-gray-600 ${opt.value === "clear" && "text-red-500"}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <InputCustom
                type="date"
                value={range.startDate || ""}
                onChange={(e) => setRange({ ...range, startDate: e.target.value })}
                label="Start Date"
                inputSize="sm"
              />
              <InputCustom
                type="date"
                value={range.endDate || ""}
                onChange={(e) => setRange({ ...range, endDate: e.target.value })}
                label="End Date"
                inputSize="sm"
              />
              <div className="flex justify-end gap-2">
                <ButtonCustom
                  label="Cancel"
                  variant="outline"
                  size="sm"
                  color="gray"
                  onClick={() => setShowPicker(false)}
                />
                <ButtonCustom
                  label="Confirm"
                  variant="outline"
                  size="sm"
                  onClick={handleConfirm}
                  color="blue"
                />
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
