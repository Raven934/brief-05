import React from 'react';
import { FaSearch, FaFilter } from 'react-icons/fa';

export default function Header({ 
  searchTerm, 
  onSearchChange, 
  selectedFilter, 
  onFilterChange,
  eventCount 
}) {
  const filterOptions = [
    { value: 'all', label: 'Tous les événements' },
    { value: 'upcoming', label: 'À venir' },
    { value: 'this-month', label: 'Ce mois-ci' },
    { value: 'free', label: 'Gratuits' }
  ];

  return (
    <header className="text-center mb-16 md:mb-20 pt-8">
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
        Événements Tech & Networking
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
        Découvrez les événements incontournables de l'écosystème digital marocain et connectez-vous avec la communauté
      </p>

      {/* Search and Filter Section */}
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-center">
          {/* Search Bar */}
          <div className="relative flex-grow max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher un événement..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 z-10" />
            <select
              value={selectedFilter}
              onChange={(e) => onFilterChange(e.target.value)}
              className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors appearance-none bg-white min-w-48"
            >
              {filterOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Results Count */}
        {(searchTerm || selectedFilter !== 'all') && (
          <div className="mt-4 text-gray-600">
            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              {eventCount} événement(s) trouvé(s)
            </span>
          </div>
        )}
      </div>
    </header>
  );
}