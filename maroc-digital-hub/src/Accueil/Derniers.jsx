import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import data from '../db.json';

const StartupCard = ({ id, name, description, sector, imageUrl, isHighlighted }) => (
  <div className={`bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden group flex flex-col transition-all duration-300 ${
    isHighlighted ? 'ring-2 ring-blue-500 shadow-xl scale-105' : 'hover:shadow-xl hover:scale-102'
  }`}>
    <div className="overflow-hidden">
      <img 
        src={imageUrl}
        alt={name}
        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        onError={(e) => {
          e.target.src = '/assets/placeholder-startup.png'; // Fallback image
        }}
      />
    </div>
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg text-brand-text">{name}</h3>
          <p className="text-sm text-brand-text/70 mt-1">{description}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ml-2 flex-shrink-0 ${
          isHighlighted 
            ? 'bg-blue-100 text-blue-800' 
            : 'bg-brand-green/20 text-brand-green'
        }`}>
          {sector}
        </span>
      </div>
      <div className="mt-auto pt-4">
        <Link to={`/startup/${id}`}>
          <button className="w-full bg-brand-button text-brand-button-text font-semibold px-4 py-2 rounded-lg hover:opacity-80 transition-opacity">
            Voir les détails
          </button>
        </Link>
      </div>
    </div>
  </div>
);

export default function LatestStartups({ selectedSector, searchTerm }) {
  const [filteredStartups, setFilteredStartups] = useState(data.startups);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let filtered = data.startups;
    
    if (selectedSector) {
      filtered = filtered.filter(startup => startup.sector === selectedSector);
    }
    if (searchTerm && searchTerm.trim() !== '') {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(startup => 
        startup.name.toLowerCase().includes(searchLower) ||
        startup.description.toLowerCase().includes(searchLower) ||
        startup.sector.toLowerCase().includes(searchLower)
      );
    }
    
    setFilteredStartups(filtered);
    setShowAll(false);
  }, [selectedSector, searchTerm]);

  const startupsToShow = showAll ? filteredStartups : filteredStartups.slice(0, 3);

  return (
    <div className="bg-white py-16 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-brand-text mb-4">
            {selectedSector && searchTerm ? `Résultats - ${selectedSector}` :
             selectedSector ? `Startups - ${selectedSector}` :
             searchTerm ? 'Résultats de recherche' :
             'Derniers ajouts'}
          </h2>
          
          {(selectedSector || searchTerm) && (
            <div className="mb-4">
              <p className="text-gray-600">
                {filteredStartups.length} startup(s) trouvée(s)
                {selectedSector && ` dans ${selectedSector}`}
                {searchTerm && ` pour "${searchTerm}"`}
              </p>
              {(selectedSector || searchTerm) && (
                <div className="flex justify-center gap-2 mt-2">
                  {selectedSector && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Secteur: {selectedSector}
                    </span>
                  )}
                  {searchTerm && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Recherche: {searchTerm}
                    </span>
                  )}
                </div>
              )}
            </div>
          )}
          
          {filteredStartups.length === 0 && (selectedSector || searchTerm) && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-md mx-auto">
              <p className="text-yellow-800">
                Aucune startup trouvée
                {selectedSector && ` dans le secteur "${selectedSector}"`}
                {searchTerm && ` pour la recherche "${searchTerm}"`}
              </p>
            </div>
          )}
        </div>

        {/* Startups Grid */}
        {filteredStartups.length > 0 && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {startupsToShow.map((startup) => (
                <StartupCard 
                  key={startup.id} 
                  {...startup} 
                  isHighlighted={selectedSector === startup.sector}
                />
              ))}
            </div>

            {/* Show More/Less Button */}
            {filteredStartups.length > 3 && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="bg-brand-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300"
                >
                  {showAll ? 'Voir moins' : `Voir toutes (${filteredStartups.length})`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

