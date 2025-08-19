import { Metadata } from "next";
import UserLayout from "@app/layouts/user-layout";
import Chat from "@/app/views/chat/view";
import "@/app/styles/home.css";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default function ChatHome() {
  return (
    <UserLayout>
      <Chat />
    </UserLayout>
  );
}
