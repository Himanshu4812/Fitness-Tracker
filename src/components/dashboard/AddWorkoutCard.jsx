import React from 'react';
import Card from '../ui/Card';
import { PlusCircle } from 'lucide-react';
import { useModal } from '../../context/ModalContext';

const AddWorkoutCard = () => {
  const { openModal } = useModal();

  return (
    <Card className="flex flex-col items-center justify-center text-center h-full">
      <h3 className="text-lg font-semibold text-slate-800">Ready for a workout?</h3>
      <p className="text-sm text-slate-500 mt-1 mb-6">Log your session to track your progress.</p>
      <button 
        onClick={openModal}
        className="w-full flex items-center justify-center bg-primary text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-primary-hover transition-colors"
      >
        <PlusCircle className="w-5 h-5 mr-2" />
        Log a Workout
      </button>
    </Card>
  );
};

export default AddWorkoutCard;
