import React, { useState } from "react";
import { FaBriefcase, FaShoppingCart, FaHeartbeat, FaMobileAlt } from "react-icons/fa";
import data from '../db.json';

const getIcon = (iconName) => {
  const icons = {
    FaBriefcase: <FaBriefcase size={24} />,
    FaShoppingCart: <FaShoppingCart size={24} />,
    FaHeartbeat: <FaHeartbeat size={24} />,
    FaMobileAlt: <FaMobileAlt size={24} />,
  };
  return icons[iconName];
};

const SectorCard = ({ name, startupCount, iconName }) => (
  <div className="p-6 rounded-2xl flex flex-col items-center text-center shadow-md bg-brand-green text-white transition-all duration-300 transform hover:scale-105">
    <div className="bg-brand-icon-bg text-brand-text p-4 rounded-2xl mb-4 inline-block">
      {getIcon(iconName)}
    </div>
    <h3 className="font-bold text-lg">{name}</h3>
    <p className="text-sm opacity-90">{startupCount}</p>
  </div>
);

export default function Sectors({ onSectorSelect, selectedSector }) {
  return (
    <div className="bg-white py-16 px-4">
      <div className="container mx-auto">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Secteurs d'Innovation
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez les secteurs les plus dynamiques de l'écosystème startup marocain.
          </p>
        </div>

        {/* Sector Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {data.sectorData.map((sector) => (
            <SectorCard 
              key={sector.name} 
              {...sector} 
            />
          ))}
        </div>
      </div>
    </div>
  );
}

