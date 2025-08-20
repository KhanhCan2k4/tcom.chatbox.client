import { Metadata } from "next";
import Chat from "@/views/home";
import "@styles/home.css";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default function Home() {
  return (
    <div>
      <Chat />
    </div>
  );
}
