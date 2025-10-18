import React, { useState } from 'react'
import Hero from './Hero.jsx';
import Sectors from './Sectors.jsx';
import './Accueil.css'
import StartupOfTheMonth from './Startup.jsx';
import LatestStartups from './derniers.jsx';
import UpcomingEvents from './Events.jsx';

export default function Accueil() {
  const [selectedSector, setSelectedSector] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSectorSelect = (sectorName) => {
    setSelectedSector(sectorName);
    
    if (sectorName) {
      setTimeout(() => {
        const startupsSection = document.getElementById('startups-section');
        if (startupsSection) {
          startupsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
  };

  const handleSearchChange = (term) => {
    setSearchTerm(term);
    
    if (term) {
      setTimeout(() => {
        const startupsSection = document.getElementById('startups-section');
        if (startupsSection) {
          startupsSection.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }
      }, 100);
    }
  };

  return (
    <div>
      {/* HERO SECTION - Main banner with search and filter */}
      <Hero 
        onSectorSelect={handleSectorSelect}
        onSearchChange={handleSearchChange}
        selectedSector={selectedSector}
      />
      
      {/* SECTORS SECTION - Display sector cards */}
      <Sectors />
      
      {/* STARTUP OF THE MONTH */}
      <StartupOfTheMonth />
      
      {/* LATEST STARTUPS - Filtered by selected sector and search term */}
      <div id="startups-section">
        <LatestStartups 
          selectedSector={selectedSector} 
          searchTerm={searchTerm}
        />
      </div>
      
      {/* UPCOMING EVENTS */}
      <UpcomingEvents />
    </div>
  )
}
