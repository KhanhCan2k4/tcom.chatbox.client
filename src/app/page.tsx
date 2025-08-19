import { Metadata } from "next";
import Layout from "@/app/layout";
import Chat from "@/views/chat/view";
import "@styles/home.css";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default function ChatHome() {
  return (
    <Layout>
      <Chat />
    </Layout>
  );
}
