import { Metadata } from "next";
import HomeView from "@/views/home";
import "@styles/home.css";
import axios from "axios";
import { get } from "http";
import { getChat } from "@/apis/Achat";
import { getMessages } from "@/apis/AMessage";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default async function Home() {
  const chats = await getChat();
  const messages = await getMessages();

  return <HomeView messagesList={messages} />;
}
