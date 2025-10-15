import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import ChartSkeleton from './ChartSkeleton';

const WeeklyCaloriesChart = ({ data, isLoading }) => {
  if (isLoading) {
    return <ChartSkeleton />;
  }

  const hasData = data && data.some(d => d.value > 0);

  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Weekly Calories Burned</h3>
      <div style={{ width: '100%', height: 300 }}>
        {hasData ? (
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '0.5rem',
                }}
              />
              <Bar dataKey="value" fill="#14b8a6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-full text-slate-500">
            Log some workouts to see your weekly progress.
          </div>
        )}
      </div>
    </Card>
  );
};

export default WeeklyCaloriesChart;
