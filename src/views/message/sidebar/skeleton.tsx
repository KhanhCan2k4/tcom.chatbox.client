"use client";

import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type TMessageSidebarSkeletonProps = {
  count?: number;
};

export default function MessageSidebarSkeleton({ count = 1 }: TMessageSidebarSkeletonProps) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="flex items-center gap-3 p-3 rounded-lg border border-transparent">
          {/* Avatar skeleton */}
          <div className="w-10 h-10">
            <Skeleton circle width={40} height={40} />
          </div>

          <div className="flex-1 overflow-hidden">
            <div className="flex justify-between items-center">
              {/* Name skeleton */}
              <Skeleton width={120} height={16} />
              {/* Time skeleton */}
              {/* <Skeleton width={50} height={12} /> */}
            </div>
            {/* Last message skeleton */}
            {/* <Skeleton width={`80%`} height={14} /> */}
          </div>
        </div>
      ))}
    </div>
  );
}
