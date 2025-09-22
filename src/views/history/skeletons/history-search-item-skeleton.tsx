export default function HistorySearchSItemkeleton() {
  return (
    <div className="py-2 flex items-center gap-3 rounded-xl cursor-pointer mb-2 animate-pulse">
      <div className="h-5 w-5 rounded-full bg-gray-300 dark:bg-[#424242]"></div>
      <div>
        <div className="h-3 w-40 bg-gray-300 dark:bg-[#424242] rounded mb-2"></div>
        <div className="h-2 w-16 bg-gray-300 dark:bg-[#424242] rounded mb-2"></div>
      </div>
    </div>
  );
}
