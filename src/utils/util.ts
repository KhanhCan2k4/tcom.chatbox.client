import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function parseSSEChunk(chunk: string) {
  const events: { id?: string; data?: any }[] = [];
  const blocks = chunk.split("\n\n");

  for (const block of blocks) {
    if (!block.trim()) continue;

    const lines = block.split("\n");
    const evt: any = {};

    for (const line of lines) {
      if (line.startsWith("id:")) {
        evt.id = line.replace("id:", "").trim();
      } else if (line.startsWith("data:")) {
        const jsonStr = line.replace("data:", "").trim();
        try {
          evt.data = JSON.parse(jsonStr);
        } catch {
          evt.data = jsonStr;
        }
      }
    }

    events.push(evt);
  }

  return events;
}

export function getFirstAndLast(fullname?: string) {
  if (!fullname) return "U";
  const parts = fullname.trim().split(" ");

  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1]}`;
}
