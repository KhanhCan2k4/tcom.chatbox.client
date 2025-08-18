"use client"
import api from "@/lib/api";
import Image from "next/image";
import { useEffect } from "react";

export default function Home() {
  useEffect(()=>{

    (async ()=>{
      console.log("API_PUBLIC_URL:", process.env.NEXT_PUBLIC_API_URL);
      console.log('Fetching data from API...');
      const data = await api.get("/");
      console.log('Data fetched successfully:', data);
    })();

    (async ()=>{
      console.log("API_PUBLIC_URL:", process.env.NEXT_PUBLIC_API_URL);
      console.log('Fetching data from API...');
      const data = await api.get("/health");
      console.log('Data fetched successfully:', data);
    })();
  },[])
  return (
    <>
      <h1 className="text-4xl font-bold">Xarenhezo alo</h1>
    </>
  );
}
