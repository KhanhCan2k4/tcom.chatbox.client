"use client";
import Button from "@/components/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6">
      <h2 className="text-red-600 font-bold text-lg mb-2">Error!</h2>
      <p className="text-sm text-gray-500">{error.message}</p>
      <Button label="Retry" onClick={() => reset()} />
    </div>
  );
}
