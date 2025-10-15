import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Card from '../ui/Card';
import ChartSkeleton from './ChartSkeleton';

const CustomLegend = ({ payload }) => (
  <ul className="flex flex-col space-y-2">
    {payload.map((entry, index) => (
      <li key={`item-${index}`} className="flex items-center text-sm">
        <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
        <span className="text-slate-600">{entry.value}</span>
      </li>
    ))}
  </ul>
);

const WorkoutCategoryChart = ({ data, isLoading }) => {
  if (isLoading) {
    return <ChartSkeleton />;
  }
  
  const hasData = data && data.length > 0;

  return (
    <Card>
      <h3 className="text-lg font-semibold text-slate-800 mb-4">Workout Categories</h3>
      <div style={{ width: '100%', height: 300 }} className="flex items-center">
        {hasData ? (
          <>
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-2/5 flex justify-center">
                <CustomLegend payload={data.map(item => ({ value: item.name, color: item.fill }))} />
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center w-full h-full text-slate-500 text-center px-4">
            No workout categories to display yet.
          </div>
        )}
      </div>
    </Card>
  );
};

export default WorkoutCategoryChart;
