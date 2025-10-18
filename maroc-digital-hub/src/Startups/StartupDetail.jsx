import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import data from '../db.json';
import { BackIcon } from '../components/icons.jsx';

export default function StartupDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [pageState, setPageState] = useState({
        startup: null
    });

    useEffect(() => {
        const foundStartup = data.startups.find(startup => startup.id === id);
        
        setPageState(prev => ({
            ...prev,
            startup: foundStartup
        }));
    }, [id]);

    if (!pageState.startup) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-brand-text mb-4">Startup non trouvée</h2>
                    <p className="text-brand-text/70 mb-8">La startup que vous recherchez n'existe pas.</p>
                    <button 
                        onClick={() => navigate('/accueil')}
                        className="bg-brand-button text-brand-button-text px-6 py-3 rounded-lg hover:opacity-80 transition-opacity"
                    >
                        Retour à l'accueil
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Back Button */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-6xl mx-auto px-6 py-4">
                    <button 
                        onClick={() => navigate('/accueil')}
                        className="flex items-center text-gray-600 hover:text-gray-800 transition-colors"
                    >
                        <BackIcon />
                        Retour à l'accueil
                    </button>
                </div>
            </div>

            {/* Main Content - Single Card Layout */}
            <div className="max-w-4xl mx-auto px-6 py-12">
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    {/* Startup Image */}
                    <div className="relative">
                        <img 
                            src={pageState.startup.imageUrl} 
                            alt={pageState.startup.name} 
                            className="w-full h-80 object-cover"
                            onError={(e) => {
                                e.target.src = '/assets/placeholder-startup.png';
                            }}
                        />
                        {/* Sector Badge */}
                        <span className="absolute top-6 right-6 bg-brand-green text-white text-sm font-semibold px-4 py-2 rounded-lg">
                            {pageState.startup.sector}
                        </span>
                    </div>

                    {/* Startup Details */}
                    <div className="p-8">
                        <h1 className="text-3xl font-bold text-brand-text mb-6">{pageState.startup.name}</h1>
                        
                        {/* Basic Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div className="flex items-start">
                                <span className="mr-3 text-gray-500">🏢</span>
                                <div>
                                    <p className="font-semibold text-brand-text">Secteur</p>
                                    <p className="text-brand-text/70">{pageState.startup.sector}</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <span className="mr-3 text-gray-500">📍</span>
                                <div>
                                    <p className="font-semibold text-brand-text">Localisation</p>
                                    <p className="text-brand-text/70">Casablanca, Maroc</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <span className="mr-3 text-gray-500">👥</span>
                                <div>
                                    <p className="font-semibold text-brand-text">Équipe</p>
                                    <p className="text-brand-text/70">5-10 employés</p>
                                </div>
                            </div>
                            
                            <div className="flex items-start">
                                <span className="mr-3 text-gray-500">📅</span>
                                <div>
                                    <p className="font-semibold text-brand-text">Fondée en</p>
                                    <p className="text-brand-text/70">2023</p>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-brand-text mb-4">À propos</h3>
                            <p className="text-brand-text/70 leading-relaxed text-lg mb-4">
                                {pageState.startup.description}
                            </p>
                            <p className="text-brand-text/70 leading-relaxed">
                                Cette startup innovante développe des solutions de pointe dans le secteur {pageState.startup.sector}. 
                                Avec une équipe passionnée et une vision claire, elle vise à transformer le marché marocain 
                                et à s'étendre en Afrique.
                            </p>
                        </div>

                        {/* Services */}
                        <div className="mb-8">
                            <h3 className="text-xl font-bold text-brand-text mb-4">Services proposés</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="p-4 bg-brand-green/10 rounded-lg">
                                    <h4 className="font-semibold text-brand-green mb-2">🚀 Innovation</h4>
                                    <p className="text-brand-text/70 text-sm">
                                        Solutions technologiques avancées adaptées aux besoins du marché africain.
                                    </p>
                                </div>
                                <div className="p-4 bg-brand-green/10 rounded-lg">
                                    <h4 className="font-semibold text-brand-green mb-2">🤝 Partenariats</h4>
                                    <p className="text-brand-text/70 text-sm">
                                        Collaboration avec des entreprises locales et internationales.
                                    </p>
                                </div>
                                <div className="p-4 bg-brand-green/10 rounded-lg">
                                    <h4 className="font-semibold text-brand-green mb-2">📈 Croissance</h4>
                                    <p className="text-brand-text/70 text-sm">
                                        Stratégie de développement rapide et durable.
                                    </p>
                                </div>
                                <div className="p-4 bg-brand-green/10 rounded-lg">
                                    <h4 className="font-semibold text-brand-green mb-2">🎯 Impact</h4>
                                    <p className="text-brand-text/70 text-sm">
                                        Solutions ayant un impact positif sur la société.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}