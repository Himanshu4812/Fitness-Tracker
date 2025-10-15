import React, { useMemo } from 'react';
import { Flame, Sparkles, BarChart2 } from 'lucide-react';
import StatCard from '../components/dashboard/StatCard';
import WeeklyCaloriesChart from '../components/dashboard/WeeklyCaloriesChart';
import WorkoutCategoryChart from '../components/dashboard/WorkoutCategoryChart';
import AddWorkoutCard from '../components/dashboard/AddWorkoutCard';
import TodaysWorkouts from '../components/dashboard/TodaysWorkouts';
import StatCardSkeleton from '../components/dashboard/StatCardSkeleton';

const getTodayString = () => new Date().toISOString().split('T')[0];
const getYesterdayString = () => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
};

const Dashboard = ({ workouts, chartData, isLoading }) => {
  const stats = useMemo(() => {
    const todayString = getTodayString();
    const yesterdayString = getYesterdayString();

    const todaysWorkouts = workouts.filter(w => w.date === todayString);
    const yesterdaysWorkouts = workouts.filter(w => w.date === yesterdayString);

    const caloriesToday = todaysWorkouts.reduce((sum, w) => sum + Number(w.calories || 0), 0);
    const workoutsTodayCount = todaysWorkouts.length;
    const avgCaloriesToday = workoutsTodayCount > 0 ? caloriesToday / workoutsTodayCount : 0;

    const caloriesYesterday = yesterdaysWorkouts.reduce((sum, w) => sum + Number(w.calories || 0), 0);
    
    let calorieChange = 0;
    if (caloriesYesterday > 0) {
      calorieChange = ((caloriesToday - caloriesYesterday) / caloriesYesterday) * 100;
    } else if (caloriesToday > 0) {
      calorieChange = 100; // Infinite growth, show as 100%
    }

    return {
      caloriesToday,
      workoutsTodayCount,
      avgCaloriesToday,
      calorieChange,
      todaysWorkouts,
    };
  }, [workouts]);

  const formatChange = (change) => {
    if (change === 0) return '';
    const sign = change > 0 ? '+' : '';
    return `(${sign}${change.toFixed(0)}%)`;
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard 
              title="Calories Burned"
              value={`${stats.caloriesToday.toLocaleString()} kcal`}
              change={formatChange(stats.calorieChange)}
              description="Total calories burned today"
              icon={Flame}
              iconBgColor="bg-orange-400"
            />
            <StatCard 
              title="Workouts"
              value={stats.workoutsTodayCount.toLocaleString()}
              change=""
              description="Total no workouts for today"
              icon={Sparkles}
              iconBgColor="bg-teal-400"
            />
            <StatCard 
              title="Average Calories Burned"
              value={`${stats.avgCaloriesToday.toFixed(0)} kcal`}
              change=""
              description="Avg. per workout today"
              icon={BarChart2}
              iconBgColor="bg-blue-400"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <WeeklyCaloriesChart data={chartData.weekly} isLoading={isLoading} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
           <WorkoutCategoryChart data={chartData.category} isLoading={isLoading} />
           <AddWorkoutCard />
        </div>
      </div>

      <TodaysWorkouts workouts={stats.todaysWorkouts} isLoading={isLoading} />
    </div>
  );
};

export default Dashboard;
