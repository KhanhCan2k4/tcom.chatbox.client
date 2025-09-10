"use client";
import React, { useEffect, useRef, useState } from "react";
import { useFloating, offset, flip, shift, autoUpdate } from "@floating-ui/react";

type Props = {
  referenceEl: HTMLElement | null;
  rootElement?: HTMLElement | null;
  historyId: string;
  onClose: () => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => Promise<void>; // should return a promise
};

const menuItems = [
  { key: "rename", label: "Rename" },
  { key: "delete", label: "Delete" },
];

export default function MoreModal({
  referenceEl,
  rootElement = null,
  historyId,
  onClose,
  onRename,
  onDelete,
}: Props) {
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const { x, y, strategy, refs } = useFloating({
    placement: "right-start",
    middleware: [offset(8), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });

  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (referenceEl) refs.setReference(referenceEl);
  }, [referenceEl, refs]);

  useEffect(() => {
    if (floatingRef.current) refs.setFloating(floatingRef.current);
  }, [refs]);

  // IntersectionObserver để tự đóng menu nếu refElement biến mất
  useEffect(() => {
    if (!referenceEl) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const ent = entries[0];
        if (!ent.isIntersecting) {
          if (!showConfirm) onClose();
        }
      },
      { root: rootElement ?? null, threshold: 0 }
    );
    obs.observe(referenceEl);
    return () => obs.disconnect();
  }, [referenceEl, rootElement, onClose, showConfirm]);

  // click outside để đóng
  useEffect(() => {
    const handler = (ev: PointerEvent) => {
      const target = ev.target as Node | null;
      if (!target) return;
      if (floatingRef.current?.contains(target)) return;
      if (referenceEl && referenceEl.contains(target)) return;
      onClose();
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [referenceEl, onClose]);

  // ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (showConfirm) setShowConfirm(false);
        else onClose();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, showConfirm]);

  if (!referenceEl) return null;

  return (
    <div
      ref={floatingRef}
      style={{
        position: strategy,
        left: x ?? 0,
        top: y ?? 0,
        minWidth: 160,
      }}
      className="z-[100] bg-[#0F172A] text-white shadow-lg rounded-xl py-2"
      role="menu"
      aria-orientation="vertical"
    >
      {!showConfirm ? (
        menuItems.map((item) => (
          <button
            key={item.key}
            role="menuitem"
            className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-gray-700 transition"
            onClick={() => {
              if (item.key === "rename") {
                onRename(historyId);
                onClose();
              } else if (item.key === "delete") {
                setShowConfirm(true);
              } else {
                onClose();
              }
            }}
          >
            <span>{item.label}</span>
          </button>
        ))
      ) : (
        <div className="px-4 py-2">
          <p className="text-sm mb-3">Bạn có chắc chắn muốn xoá?</p>
          <div className="flex justify-end gap-2">
            <button
              className="px-3 py-1 rounded bg-gray-600 hover:bg-gray-500"
              onClick={() => setShowConfirm(false)}
              disabled={isDeleting}
            >
              Huỷ
            </button>
            <button
              className="px-3 py-1 rounded bg-red-600 hover:bg-red-500"
              onClick={async () => {
                if (isDeleting) return;
                setIsDeleting(true);
                try {
                  await onDelete(historyId);
                  setIsDeleting(false);
                  setShowConfirm(false);
                  onClose();
                } catch (err) {
                  console.error("Delete failed inside MoreModal:", err);
                  setIsDeleting(false);
                }
              }}
            >
              {isDeleting ? "Deleting..." : "Xoá"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
