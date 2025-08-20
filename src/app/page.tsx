import { Metadata } from "next";
import Chat from "@/views/chat/view";
import "@styles/home.css";
import HistoryView from "@/views/history";

export const metadata: Metadata = {
  title: "Home | Chabox",
  description: "An AI-powered English assistant supporting.",
};

export default function Home() {
  return (
    <div className="grid grid-cols-11">
      <div className="col-span-2"> <HistoryView/></div>
      <div className="col-span-9">    <Chat /></div>
   
    </div>
     
  );
}
