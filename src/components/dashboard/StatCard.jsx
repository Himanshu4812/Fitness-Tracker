import React from 'react';
import Card from '../ui/Card';

const StatCard = ({ title, value, change, description, icon: Icon, iconBgColor }) => {
  return (
    <Card>
      <div className="flex justify-between items-start">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`p-2 rounded-lg ${iconBgColor}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
      <div className="mt-2">
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        <div className="flex items-center text-sm mt-1">
          <span className="text-green-500 font-semibold">{change}</span>
          <p className="text-slate-500 ml-2">{description}</p>
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
