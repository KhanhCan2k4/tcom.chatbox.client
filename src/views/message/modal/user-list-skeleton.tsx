import React from "react";

type TUserListSkeletonProps = {
  count?: number;
};

export default function UserListSkeleton({ count = 5 }: TUserListSkeletonProps) {
  return (
    <div>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-lg animate-pulse">
          {/* Avatar */}
          <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full" />

          {/* Thông tin */}
          <div className="flex-1 space-y-2">
            <div className="w-32 h-4 bg-gray-200 dark:bg-gray-700 rounded" />
            <div className="w-20 h-3 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>

          {/* Role badge */}
          <div className="w-12 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>
      ))}
    </div>
  );
}
