import React from 'react';
import Card from '../ui/Card';
import { Activity, Zap, Clock, Loader } from 'lucide-react';

const TodaysWorkouts = ({ workouts, isLoading }) => {
  if (isLoading) {
    return (
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Today's Workouts</h2>
        <Card>
          <div className="flex justify-center items-center h-24">
            <Loader className="w-8 h-8 text-primary animate-spin" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-slate-800 mb-4">Today's Workouts</h2>
      {workouts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {workouts.map((workout) => (
            <Card key={workout.id} className="hover:shadow-md transition-shadow">
              <h4 className="font-bold text-slate-800">{workout.name}</h4>
              <p className="text-sm text-primary font-medium">{workout.type}</p>
              <div className="mt-4 flex justify-between text-sm text-slate-500">
                <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5" /> {workout.duration} min</span>
                <span className="flex items-center"><Zap className="w-4 h-4 mr-1.5" /> {workout.calories} kcal</span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <p className="text-slate-500 text-center py-8">No workouts logged for today. Time to get moving!</p>
        </Card>
      )}
    </div>
  );
};

export default TodaysWorkouts;
