import React from "react";

export function HighlightText(
  text: string,
  pattern: string,
  className = "px-[2px] bg-amber-200"
): React.ReactNode[] {
  if (!pattern) return [text];

  const regex = new RegExp(`(${pattern})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, i) =>
    regex.test(part) ? (
      <b key={i} className={className}>
        {part}
      </b>
    ) : (
      part
    )
  );
}
