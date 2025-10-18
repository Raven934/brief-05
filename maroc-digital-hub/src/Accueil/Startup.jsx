import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IoRocketSharp } from 'react-icons/io5';
import data from '../db.json';

export default function StartupOfTheMonth() {
  const startupData = data.startupOfTheMonth;
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/startup/techmaroc-solutions');
  };
  
  return (
    <div className="bg-brand-background py-16 px-4">
      <div className="container mx-auto flex flex-col items-center">
        {/* green Tag */}
        <div id='tag' className="bg-brand-green text-white text-sm font-semibold px-3 py-1 rounded-md shadow-md flex items-center gap-2 mb-4">
          <IoRocketSharp />
          <span>Startup du mois</span>
        </div>

        {/* Subtitle */}
        <h2 className="text-brand-text text-lg mb-6">À la une</h2>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row max-w-4xl w-full">
          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <img 
              src={startupData.image} 
              alt={startupData.description}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            <span className="bg-brand-green/20 text-brand-green text-xs font-semibold px-2.5 py-0.5 rounded-full self-start mb-4">
              {startupData.sector}
            </span>
            <h3 className="text-2xl font-bold text-brand-text mb-2">
              {startupData.name}
            </h3>
            <p className="text-brand-text/80 mb-6">
              {startupData.description}
            </p>
            <button 
              onClick={handleLearnMore}
              className="bg-brand-button text-brand-button-text font-semibold px-6 py-2 rounded-lg hover:opacity-80 transition-opacity self-start"
            >
              En savoir plus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
