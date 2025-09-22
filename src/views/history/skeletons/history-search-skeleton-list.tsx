import HistorySearchSItemkeleton from "./history-search-item-skeleton";

export default function HistorySearchListSkeleton() {
  const COUNT_ITEMS = 5;
  return (
    <div className="px-2">
      {Array(COUNT_ITEMS)
        .fill(null)
        .map((_, index) => (
          <HistorySearchSItemkeleton key={index} />
        ))}
    </div>
  );
}
