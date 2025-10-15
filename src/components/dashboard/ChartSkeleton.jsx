import React from 'react';
import Card from '../ui/Card';

const ChartSkeleton = () => {
  return (
    <Card>
      <div className="animate-pulse">
        <div className="h-6 bg-slate-200 rounded w-1/2 mb-4"></div>
        <div className="h-[300px] bg-slate-200 rounded-lg"></div>
      </div>
    </Card>
  );
};

export default ChartSkeleton;
