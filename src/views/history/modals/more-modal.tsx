"use client";
import React, { useEffect, useRef, useState } from "react";
import { useFloating, offset, flip, shift, autoUpdate } from "@floating-ui/react";
import ModalCustom from "@/components/modal-custom";
import MenuItem from "@/components/menu-item";
import { MdDelete, MdModeEditOutline } from "react-icons/md";

type TProps = {
  historyId: string;
  onClose: () => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => Promise<void>;
  x: number;
  y: number;
  isOpen: boolean;
};
export default function MoreModal({
  historyId,
  onClose,
  onRename,
  onDelete,
  isOpen,
  x,
  y,
}: TProps) {
  console.log("y----", y);
  return (
    <ModalCustom
      width={160}
      modalBackground="bg-transparent"
      backgroundOverlay=""
      left={x}
      top={y > 500 ? y - 130 : y}
      padding={0}
      title=""
      onClose={onClose}
      open={isOpen}
    >
      <div className="w-full px-3 bg-gray-100 dark:bg-[#353535] rounded-xl p-2 shadow-3xl">
        <MenuItem
          icon={<MdModeEditOutline />}
          name="Rename"
          onClick={() => {
            onRename(historyId);
            onClose();
          }}
        />
        <MenuItem
          icon={<MdDelete />}
          name="Delete"
          onClick={() => {
            onDelete(historyId);
          }}
        />
      </div>
    </ModalCustom>
  );
}
