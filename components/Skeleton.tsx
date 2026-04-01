import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-gray-200 dark:bg-slate-700 rounded-lg ${className}`}
    />
  );
};

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-[40px] p-8 border border-gray-50 dark:border-slate-700 shadow-sm">
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-16 w-32" />
        </div>
        <Skeleton className="h-16 w-16 rounded-3xl" />
      </div>
      <div className="flex items-center justify-between">
        <Skeleton className="h-10 w-32 rounded-full" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
};

export const SkeletonStats: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-[40px] border border-gray-50 dark:border-slate-700 shadow-sm">
        <Skeleton className="h-14 w-14 rounded-2xl mb-6" />
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-3 w-16" />
      </div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-[40px] border border-gray-50 dark:border-slate-700 shadow-sm">
        <Skeleton className="h-14 w-14 rounded-2xl mb-6" />
        <Skeleton className="h-4 w-24 mb-2" />
        <Skeleton className="h-3 w-16" />
      </div>
    </div>
  );
};

export const SkeletonInsight: React.FC = () => {
  return (
    <div className="bg-[#EBFBFE] dark:bg-slate-800/40 rounded-[40px] p-8 border border-transparent dark:border-slate-700">
      <div className="flex gap-6 items-start">
        <Skeleton className="w-14 h-14 rounded-3xl flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    </div>
  );
};

export const SkeletonTrends: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <Skeleton className="h-8 w-32" />
        <div className="flex gap-2">
          <Skeleton className="h-12 w-12 rounded-2xl" />
          <Skeleton className="h-12 w-12 rounded-2xl" />
        </div>
      </div>
      <Skeleton className="h-64 w-full rounded-[48px]" />
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-[32px] border border-gray-100 dark:border-slate-700">
            <div className="flex items-center gap-5">
              <Skeleton className="w-14 h-14 rounded-2xl" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3 w-16" />
                <Skeleton className="h-5 w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skeleton;
