import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Card from '../ui/Card';

const WorkoutsTable = ({ workouts, onEdit, onDelete }) => {
  if (!workouts || workouts.length === 0) {
    return (
      <Card>
        <p className="text-center text-slate-500 py-8">No workouts found. Log one to get started!</p>
      </Card>
    );
  }

  return (
    <Card>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Duration</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Calories</th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {workouts.map((workout) => (
              <tr key={workout.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{new Date(workout.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{workout.type}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{workout.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{workout.duration} min</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{workout.calories} kcal</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => onEdit(workout)} className="text-primary-hover hover:text-primary p-2">
                    <Edit className="w-4 h-4" />
                  </button>
                  <button onClick={() => onDelete(workout.id)} className="text-red-500 hover:text-red-700 p-2">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default WorkoutsTable;
