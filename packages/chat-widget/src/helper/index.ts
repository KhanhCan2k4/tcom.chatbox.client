import { TDateRange, TRangeOption } from "@chat-widget/constants/types";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);

export function formatRelativeTime(date: string): string {
  return dayjs(date).fromNow();
}

export function formatTimeRange(range: { startedDate?: string; endedDate?: string }): string {
  if (!range.startedDate) return "";
  const start = dayjs(range.startedDate).format("MMM D, YYYY");
  const end = range.endedDate ? dayjs(range.endedDate).format("MMM D, YYYY") : "Now";
  return `${start} - ${end}`;
}

export function getSnippet(text: string, keyword: string, context: number = 30): string {
  if (!keyword) return text;

  const lowerText = text.toLowerCase();
  const lowerKeyword = keyword.toLowerCase();
  const pos = lowerText.indexOf(lowerKeyword);

  if (pos === -1) return text;

  const start = Math.max(0, pos - context);
  const end = Math.min(text.length, pos + keyword.length + context);

  let snippet = text.slice(start, end);

  if (start > 0) {
    snippet = "..." + snippet;
  }

  if (end < text.length) {
    snippet = snippet + "...";
  }

  return snippet;
}

export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export function getDateRange(
  option: TRangeOption,
  customRange?: { start: Date; end: Date }
): TDateRange {
  const today = new Date();
  let start = new Date();
  let end = new Date();

  switch (option) {
    case "today":
      start = today;
      end = today;
      break;
    case "7d":
      start = new Date();
      start.setDate(today.getDate() - 6);
      end = today;
      break;
    case "30d":
      start = new Date();
      start.setDate(today.getDate() - 29);
      end = today;
      break;
    case "custom":
      if (customRange) {
        start = customRange.start;
        end = customRange.end;
      }
      break;
    default:
      break;
  }

  return {
    startDate: formatDate(start),
    endDate: formatDate(end),
  };
}
