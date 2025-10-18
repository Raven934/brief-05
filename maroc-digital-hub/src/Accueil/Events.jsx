import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCalendar, FiMapPin, FiUsers } from 'react-icons/fi';
import data from '../db.json';

const EventCard = ({ title, date, location, participants }) => {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate('/login');
  };

  return (
    <div className="bg-white border border-gray-200/80 rounded-2xl shadow-lg p-8 flex flex-col space-y-6">
      <h3 className="text-xl font-bold text-brand-text">{title}</h3>
      <div className="space-y-3 text-brand-text/80">
        <div className="flex items-center space-x-3">
          <FiCalendar className="text-brand-green" />
          <span>{date}</span>
        </div>
        <div className="flex items-center space-x-3">
          <FiMapPin className="text-brand-green" />
          <span>{location}</span>
        </div>
        <div className="flex items-center space-x-3">
          <FiUsers className="text-brand-green" />
          <span>{participants}</span>
        </div>
      </div>
      <div className="pt-4">
          <button 
            onClick={handleRegister}
            className="w-full bg-brand-button text-brand-button-text font-semibold px-4 py-3 rounded-xl hover:opacity-80 transition-opacity"
          >
              S'inscrire
          </button>
      </div>
    </div>
  );
};

export default function UpcomingEvents() {
  const events = data.events;
  
  return (
  <div className="py-16 px-4" style={{ backgroundColor: 'rgba(217,217,217,0.48)' }}>
      <div className="container mx-auto">
        <h2 className="text-2xl font-bold text-center text-brand-text mb-12">
          Événements à venir
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <EventCard key={index} {...event} />
          ))}
        </div>
      </div>
    </div>
  );
}

