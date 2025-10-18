import React, { useState } from 'react'
import { FaFilter, FaPlus } from 'react-icons/fa';

export default function Hero({ onNewMessageClick, onFilterChange }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Toutes les catégories');
  
  const categories = [
    'Toutes les catégories',
    'FinTech',
    'AI',
    'E-commerce',
    'HealthTech',
    'AgriTech',
    'GreenTech',
    'Général'
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setIsDropdownOpen(false);
    onFilterChange(category); 
  };

  return (
    <div className="bg-white text-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Main Title */}
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Forum de Discussion
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg text-gray-500 mb-8">
          Échangez avec la communauté, partagez vos expériences et posez vos questions
        </p>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          
          {/* Categories Filter Button with Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-md border border-gray-200 hover:bg-gray-200 transition-colors duration-300"
            >
              <FaFilter />
              <span>{selectedCategory}</span>
              <svg 
                className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute z-10 mt-2 w-full sm:w-56 bg-white rounded-md shadow-lg border">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategorySelect(category)}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* New Message Button */}
          <button 
            onClick={onNewMessageClick}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2 bg-teal-600 text-white font-medium rounded-md hover:bg-teal-700 transition-colors duration-300"
          >
            <FaPlus />
            <span>Nouveau message</span>
          </button>
        </div>
      </div>
    </div>
  );
}