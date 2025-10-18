import React, { useState, useEffect } from 'react'
import Header from './Header'
import EventsList from './Cards'
import data from '../db.json'

export default function Events() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [filteredEvents, setFilteredEvents] = useState(data.events);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
    setIsAuthenticated(isLoggedIn);

    const pendingEventId = localStorage.getItem('pendingEventRegistration');
    if (isLoggedIn && pendingEventId) {
      handleRegister(parseInt(pendingEventId));
      localStorage.removeItem('pendingEventRegistration');
      localStorage.removeItem('redirectAfterLogin');
    }
  }, []);

  useEffect(() => {
    let filtered = [...data.events];

    if (searchTerm) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    switch (selectedFilter) {
      case 'upcoming':
        break;
      case 'this-month':
        filtered = filtered.filter(event => 
          event.date.includes('octobre 2025')
        );
        break;
      case 'free':
        break;
      default:
        break;
    }

    setFilteredEvents(filtered);
  }, [searchTerm, selectedFilter]);

  const handleRegister = (eventId) => {
    if (registeredEvents.includes(eventId)) {
      setRegisteredEvents(prev => prev.filter(id => id !== eventId));
    } else {
      setRegisteredEvents(prev => [...prev, eventId]);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* HEADER with search and filter */}
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
          eventCount={filteredEvents.length}
        />
        
        {/* EVENTS LIST */}
        <EventsList
          filteredEvents={filteredEvents}
          registeredEvents={registeredEvents}
          onRegister={handleRegister}
          isAuthenticated={isAuthenticated}
        />

        {/* REGISTERED EVENTS SUMMARY */}
        {registeredEvents.length > 0 && (
          <div className="mt-12 bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
              Vos inscriptions ({registeredEvents.length})
            </h3>
            <div className="space-y-2">
              {registeredEvents.map(eventId => {
                const event = data.events.find(e => e.id === eventId);
                return (
                  <div key={eventId} className="flex items-center justify-between bg-white p-3 rounded border">
                    <span className="font-medium">{event?.title}</span>
                    <button
                      onClick={() => handleRegister(eventId)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Se désinscrire
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
