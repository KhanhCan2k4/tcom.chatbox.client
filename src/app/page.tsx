import { Metadata } from "next";
import HomeView from "@/views/home";
import "@styles/home.css";
import HistoryView from "@/views/history";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default function Home() {
  return (
    <HomeView />
  );
}
