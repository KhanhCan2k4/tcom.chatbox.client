import React from "react";

type TButton = {
    label: string;
    onClick?: () => void;
    variant: "circle" | "pill" | "default"; 
}

export default function Button ({label, onClick, variant}:TButton) {
    return (
    <button onClick={onClick} className={``}>
      {label}
    </button>
  );
}