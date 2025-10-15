import React from 'react';
import TutorialCard from '../components/tutorials/TutorialCard';
import { tutorialsData } from '../lib/mockData';

const Tutorials = () => {
  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Fitness Tutorials</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tutorialsData.map((tutorial) => (
          <TutorialCard key={tutorial.id} tutorial={tutorial} />
        ))}
      </div>
    </div>
  );
};

export default Tutorials;
