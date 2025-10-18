import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarIcon, ClockIcon, MapPinIcon, UsersIcon } from '../components/icons.jsx';
import { isUserLoggedIn } from '../utils/auth.js';

// Simple event card component
const EventCard = ({ event, onRegister, isRegistered }) => {
    const [isRegistering, setIsRegistering] = useState(false);
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const navigate = useNavigate();

    // Handle registration button click
    const handleRegisterClick = async () => {
        // Check if user is logged in
        if (!isUserLoggedIn()) {
            setShowLoginPopup(true);
            return;
        }

        // Start registration process
        setIsRegistering(true);
        
        // Wait 1 second (simulating server call)
        await new Promise(wait => setTimeout(wait, 1000));
        
        // Register for the event
        onRegister(event.id);
        setIsRegistering(false);
    };

    // Go to login page
    const goToLogin = () => {
        localStorage.setItem('pendingEventRegistration', event.id.toString());
        localStorage.setItem('redirectAfterLogin', '/events');
        navigate('/login');
    };

    // Close login popup
    const closePopup = () => {
        setShowLoginPopup(false);
    };

    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200 flex flex-col h-full transform hover:scale-105">
            {/* Event Image */}
            <div className="relative">
                <img 
                    src={event.imageUrl} 
                    alt={event.imageAlt} 
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                        e.target.src = '/assets/placeholder-event.png';
                    }}
                />
                {/* Event tag (if exists) */}
                {event.tag && (
                    <span className="absolute top-4 left-4 bg-gray-900 bg-opacity-70 text-white text-xs font-semibold px-3 py-2 rounded">
                        {event.tag}
                    </span>
                )}
                {/* Registration status */}
                {isRegistered && (
                    <span className="absolute top-4 right-4 bg-green-500 text-white text-xs font-semibold px-3 py-2 rounded">
                        ✓ Inscrit
                    </span>
                )}
            </div>
            
            {/* Event Details */}
            <div className="p-6 flex-grow flex flex-col">
                <h2 className="text-xl font-bold mb-3 text-gray-800">{event.title}</h2>
                <p className="text-gray-600 text-sm mb-8 flex-grow leading-relaxed">
                    {event.description}
                </p>
                
                {/* Event Info */}
                <div className="space-y-4 text-sm text-gray-700 mb-8">
                    <div className="flex items-center"><CalendarIcon /><span>{event.date}</span></div>
                    <div className="flex items-center"><ClockIcon /><span>{event.time}</span></div>
                    <div className="flex items-center"><MapPinIcon /><span>{event.location}</span></div>
                    <div className="flex items-center"><UsersIcon /><span>{event.participants}</span></div>
                </div>
                
                <p className="text-xs text-gray-500 mb-6">{event.organizer}</p>
                
                {/* Register Button */}
                <button 
                    onClick={handleRegisterClick}
                    disabled={isRegistered || isRegistering}
                    className={`w-full font-semibold py-3 rounded-lg transition-all duration-300 ${
                        isRegistered 
                            ? 'bg-green-500 text-white cursor-default' 
                            : isRegistering 
                                ? 'bg-gray-400 text-white cursor-not-allowed'
                                : 'text-white hover:shadow-lg hover:opacity-90'
                    }`}
                    style={!isRegistered && !isRegistering ? { backgroundColor: '#C2A68C' } : {}}
                >
                    {isRegistering ? 'Inscription...' : isRegistered ? 'Inscrit ✓' : 'S\'inscrire'}
                </button>

                {/* Simple Login Popup */}
                {showLoginPopup && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">
                                Connexion requise
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Vous devez vous connecter pour vous inscrire à l'événement "<strong>{event.title}</strong>".
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={closePopup}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={goToLogin}
                                    className="flex-1 px-4 py-2 text-white rounded-lg hover:opacity-90 transition-colors"
                                    style={{ backgroundColor: '#C2A68C' }}
                                >
                                    Se connecter
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Simple events list component
export default function EventsList({ filteredEvents, registeredEvents, onRegister }) {
    // Show message if no events found
    if (filteredEvents.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="bg-gray-100 rounded-lg p-8 max-w-md mx-auto">
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        Aucun événement trouvé
                    </h3>
                    <p className="text-gray-600">
                        Essayez de modifier vos critères de recherche ou de filtrage.
                    </p>
                </div>
            </div>
        );
    }

    // Show events in a grid
    return (
        <main className="pb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {filteredEvents.map(event => (
                    <EventCard 
                        key={event.id} 
                        event={event} 
                        onRegister={onRegister}
                        isRegistered={registeredEvents.includes(event.id)}
                    />
                ))}
            </div>
        </main>
    );
}
