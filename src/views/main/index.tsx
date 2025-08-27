"use client";
import { ReactNode } from "react";
import HistoryView from "../history";

export default function MainContainer({ children }: { children: ReactNode }) {
  return (
    <>
      <HistoryView />
      <main className="flex-1 overflow-hidden">{children}</main>
    </>
  );
}
