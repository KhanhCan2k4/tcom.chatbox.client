import { useEffect, useState } from "react";
import dayjs from "@chat-widget/utils/dayjs";

export default function ChatTime({ date }: { date: string | Date }) {
  const [now, setNow] = useState(Date.now());

  dayjs.updateLocale("en", {
    relativeTime: {
      future: "in %s",
      past: "%s",
      s: "just now",
      m: "1 min",
      mm: "%d min",
      h: "1 hour",
      hh: "%d hours",
      d: "1 day",
      dd: "%d days",
      M: "1 month",
      MM: "%d months",
      y: "1 year",
      yy: "%d years",
    },
  });

  useEffect(() => {
    const diff = Date.now() - new Date(date).getTime();
    const intervalTime = diff < 60 * 1000 ? 1000 : 60 * 1000;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, intervalTime);

    return () => clearInterval(interval);
  }, [date]);

  const fromNow = dayjs(date).fromNow();

  return <span className="text-xs text-gray-400">{fromNow}</span>;
}
