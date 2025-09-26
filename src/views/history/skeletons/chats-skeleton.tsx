export default function ChatsSkeleton() {
  const TOTAL = 10;
  return (
    <div>
      {Array(TOTAL)
        .fill(null)
        .map((_, index) => (
          <div
            key={index}
            className="flex items-center rounded-xl cursor-pointer mb-3 animate-pulse"
          >
            <div className="h-8 w-full rounded bg-gray-200 dark:bg-[#424242]"></div>
          </div>
        ))}
    </div>
  );
}
