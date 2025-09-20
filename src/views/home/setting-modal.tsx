import DropdownCustom from "@/components/dropdown-custom";
import MenuItem from "@/components/menu-item";
import ModalCustom from "@/components/modal-custom";
import { ModeTheme } from "@/constants/mode-themes";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { CiSettings } from "react-icons/ci";
import { IoCloseSharp } from "react-icons/io5";

interface ISettingModal {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingModal({ isOpen, onClose }: ISettingModal) {
  const { theme, setTheme } = useTheme();
  const handleSelectTheme = (value: string) => {
    setTheme(value);
  };

  useEffect(() => {
    console.log("theme----", theme);
  }, [theme]);
  return (
    <ModalCustom
      backgroundOverlay="bg-black/40"
      modalBackground="bg-transparent"
      backdrop="blur-xs"
      title=""
      size="2xl"
      padding={0}
      onClose={onClose}
      open={isOpen}
      rounded="none"
    >
      <div className="h-[500px] bg-white dark:bg-[#353535] rounded-2xl border-1 border-gray-200 dark:border-none flex">
        {/* modal setting siderbar */}
        <div className="w-44 h-full flex flex-col rounded-tl-2xl rounded-bl-2xl gap-2 p-2 bg-gray-100 dark:bg-[#2b2b2b] border-r-1 dark:border-none border-gray-200">
          <button
            onClick={onClose}
            className="w-8 h-8 mb-1 cursor-pointer hover:bg-gray-100 dark:hover:bg-[#353535] flex items-center justify-center rounded-full"
          >
            <IoCloseSharp size={20} />
          </button>
          <MenuItem active name="General" icon={<CiSettings size={20} />} />
        </div>

        {/* main content setting item */}
        <div className="px-3 py-2 w-full">
          <h5 className="pb-3 border-b-[1px] text-[18px] border-b-gray-200 dark:border-b-[#424242] mb-3">
            General
          </h5>

          {/* list setting general */}
          <div className="flex gap-2">
            <div className="flex items-center justify-between w-full">
              {/* key setting item */}
              <span>Theme</span>
              {/* action setting item*/}
              <DropdownCustom
                options={Object.values(ModeTheme)}
                onSelect={handleSelectTheme}
                placeholder={theme}
              />
            </div>
          </div>
        </div>
      </div>
    </ModalCustom>
  );
}
