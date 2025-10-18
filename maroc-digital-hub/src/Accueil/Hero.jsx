import React, { useState } from "react";
import { FiSearch, FiChevronDown } from "react-icons/fi";
import data from '../db.json';

export default function Hero({ onSectorSelect, onSearchChange, selectedSector }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const sectors = data.sectors;

  const handleSectorSelect = (sector) => {
    const newSector = sector === 'Tous les secteurs' ? null : sector;
    onSectorSelect && onSectorSelect(newSector);
    setIsDropdownOpen(false);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearchChange && onSearchChange(searchTerm);
  };

  const handleSearchButtonClick = () => {

    onSearchChange && onSearchChange(searchTerm);
  };

  const displaySector = selectedSector || 'Tous les secteurs';

  return (
  <div className="bg-brand-background text-brand-text py-24 px-4">
      <div className="container mx-auto flex flex-col items-center text-center">
        
        {/* Titre principal */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Accélérez l'innovation au Maroc
        </h1>
        
        {/* Sous-titre */}
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10">
          Découvrez les startups les plus prometteuses du royaume et connectez-vous avec l'écosystème digital marocain
        </p>

        {/* Section de recherche et de filtres */}
        <div className="w-full max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            
            {/* Champ de recherche */}
            <form onSubmit={handleSearchSubmit} className="relative flex-grow w-full sm:w-auto">
              <button 
                type="button"
                onClick={handleSearchButtonClick}
                className="absolute inset-y-0 left-0 flex items-center pl-4 hover:text-brand-green transition-colors cursor-pointer"
              >
                <FiSearch className="text-gray-400 hover:text-brand-green" />
              </button>
              <input
                type="text"
                placeholder="Rechercher une startup, un secteur..."
                value={searchTerm}
                onChange={handleSearchChange}
                onKeyPress={(e) => e.key === 'Enter' && handleSearchSubmit(e)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border-none text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-green"
              />
            </form>
            
            {/* Dropdown de sélection de secteur */}
            <div className="relative w-full sm:w-auto">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center justify-center bg-brand-green text-white px-6 py-3 rounded-lg font-semibold whitespace-nowrap w-full sm:w-auto hover:opacity-90 transition-opacity"
              >
                <span>{displaySector}</span>
                <FiChevronDown className={`ml-2 h-5 w-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown menu */}
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {sectors.map((sector) => (
                    <button
                      key={sector}
                      onClick={() => handleSectorSelect(sector)}
                      className="w-full text-left px-4 py-2 text-brand-text hover:bg-brand-green hover:text-white transition-colors first:rounded-t-lg last:rounded-b-lg"
                    >
                      {sector}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bouton de publication */}
          <div>
            <button className="bg-brand-green text-white px-5 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity">
              + Publier ma startup
            </button>
          </div>
        </div>
        
      </div>
    </div>
  )
}
