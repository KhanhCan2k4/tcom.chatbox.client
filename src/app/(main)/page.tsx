import { Metadata } from "next";
import HomeView from "@/views/home";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default async function Home() {
  return <HomeView />;
}
