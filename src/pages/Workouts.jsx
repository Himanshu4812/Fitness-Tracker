import React from 'react';
import WorkoutsTable from '../components/workouts/WorkoutsTable';
import { useModal } from '../context/ModalContext';
import { Loader } from 'lucide-react';

const Workouts = ({ workouts, onEdit, onDelete, isLoading }) => {
  const { openModal } = useModal();

  return (
    <div className="container mx-auto">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-slate-800">Workout History</h1>
        <button 
          onClick={openModal}
          className="bg-primary text-white py-2 px-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
        >
          Log New Workout
        </button>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <Loader className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : (
        <WorkoutsTable workouts={workouts} onEdit={onEdit} onDelete={onDelete} />
      )}
    </div>
  );
};

export default Workouts;
