import React from 'react';
import Card from '../ui/Card';

const StatCardSkeleton = () => {
  return (
    <Card>
      <div className="animate-pulse">
        <div className="flex justify-between items-start">
          <div className="h-4 bg-slate-200 rounded w-1/3"></div>
          <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
        </div>
        <div className="mt-3">
          <div className="h-8 bg-slate-300 rounded w-1/2 mb-3"></div>
          <div className="h-4 bg-slate-200 rounded w-3/4"></div>
        </div>
      </div>
    </Card>
  );
};

export default StatCardSkeleton;
