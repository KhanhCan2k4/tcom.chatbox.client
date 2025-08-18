"use client";
import MyButton from "@components/MyButton";
import RootLayout from "@/app/layouts/layout";
import "@styles/home.css";

export default function Home() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <RootLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold">Hello Next.js</h1>
        <MyButton label="Click me" onClick={() => handleClick()} />
      </div>
    </RootLayout>
  );
}
