"use client";
import React, { useEffect, useRef } from "react";
import { useFloating, offset, flip, shift, autoUpdate } from "@floating-ui/react";
type Props = {
  referenceEl: HTMLElement | null;
  rootElement?: HTMLElement | null; 
  historyId: string;
  onClose: () => void;
  onRename: (id: string) => void;
  onDelete: (id: string) => void;
};
const menuItems = [
  { key: "rename", label: "Rename" },
  { key: "delete", label: "Delete" },
  // { key: "share", label: "Share" },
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
  useEffect(() => {
    if (referenceEl) {
      refs.setReference(referenceEl);
    }
  }, [referenceEl, refs]);
  useEffect(() => {
    if (floatingRef.current) refs.setFloating(floatingRef.current);
  }, [refs]);
  useEffect(() => {
    if (!referenceEl) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const ent = entries[0];
        if (!ent.isIntersecting) {
          onClose();
        }
      },
      {
        root: rootElement ?? null,
        threshold: 0, 
      }
    );
    obs.observe(referenceEl);
    return () => obs.disconnect();
  }, [referenceEl, rootElement, onClose]);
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
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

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
      {menuItems.map((item) => (
        <button
          key={item.key}
          role="menuitem"
          className="flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-gray-700 transition "
          onClick={() => {
            if (item.key === "rename") {
              onRename(historyId);
              onClose();
            } else if (item.key === "delete") {
              onDelete(historyId);
              onClose();
            } else {
              onClose();
            }
          }}
        >
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
