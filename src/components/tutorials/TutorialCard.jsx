import React from 'react';
import { PlayCircle } from 'lucide-react';

const TutorialCard = ({ tutorial }) => {
  return (
    <div className="group rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <img className="w-full h-48 object-cover" src={tutorial.thumbnail} alt={tutorial.title} />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
          <PlayCircle className="w-16 h-16 text-white text-opacity-80 group-hover:text-opacity-100 transform group-hover:scale-110 transition-transform duration-300" />
        </div>
        <span className="absolute top-2 right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
          {tutorial.category}
        </span>
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-bold text-slate-800 truncate">{tutorial.title}</h3>
        <p className="text-sm text-slate-500 mt-1">{tutorial.duration}</p>
      </div>
    </div>
  );
};

export default TutorialCard;
