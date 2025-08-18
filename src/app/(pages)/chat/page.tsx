"use client";
import RootLayout from "@/app/layouts/layout";
import MyButton from "@/app/components/MyButton";
import "@/app/styles/home.css";

export default function Home() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <RootLayout>
      <div className="p-6">
        <h1 className="text">Chào nè</h1>
        <h1 className="text-2xl font-bold">Hello Chabox ne!</h1>
        <MyButton label="Click me" onClick={handleClick} />
      </div>
    </RootLayout>
  );
}
