import React, { useState } from 'react';
import { FiLogIn, FiUserPlus, FiMail, FiLock, FiUser, FiChevronDown } from 'react-icons/fi';

const LoginForm = () => (
    <div className="space-y-6">
        <div>
            <h3 className="text-2xl font-bold text-brand-text">Se connecter</h3>
            <p className="text-brand-text/70 mt-1">Accédez à votre compte pour découvrir l'écosystème digital marocain</p>
        </div>
        <form className="space-y-4">
            <div>
                <label htmlFor="email-login" className="block text-sm font-medium text-brand-text mb-1">Email</label>
                <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input 
                        type="email" 
                        id="email-login"
                        placeholder="votre@email.com"
                        className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50"
                    />
                </div>
            </div>
            <div>
                <label htmlFor="password-login" className="block text-sm font-medium text-brand-text mb-1">Mot de passe</label>
                <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input 
                        type="password" 
                        id="password-login"
                        placeholder="••••••••"
                        className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50"
                    />
                </div>
            </div>
            <button 
                type="submit"
                className="w-full bg-brand-green text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
                Se connecter
            </button>
        </form>
    </div>
);

const RegistrationForm = () => (
    <div className="space-y-6">
        <div>
            <h3 className="text-2xl font-bold text-brand-text">Créer un compte</h3>
            <p className="text-brand-text/70 mt-1">Rejoignez-nous pour faire partie de l'innovation !</p>
        </div>
        <form className="space-y-4">
            <div>
                <label htmlFor="fullname" className="block text-sm font-medium text-brand-text mb-1">Nom complet</label>
                <div className="relative">
                    <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input type="text" id="fullname" placeholder="Votre nom complet" className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50" />
                </div>
            </div>
             <div>
                <label htmlFor="email-register" className="block text-sm font-medium text-brand-text mb-1">Email</label>
                <div className="relative">
                    <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input type="email" id="email-register" placeholder="votre@email.com" className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50" />
                </div>
            </div>
            <div>
                <label htmlFor="profile-type" className="block text-sm font-medium text-brand-text mb-1">Type de profile</label>
                <div className="relative">
                     <select id="profile-type" className="w-full bg-gray-100 border-none rounded-lg py-3 px-4 appearance-none focus:ring-2 focus:ring-brand-green/50">
                        <option>Choisissez votre profile</option>
                        <option>Startup</option>
                        <option>Investisseur</option>
                        <option>Talent</option>
                    </select>
                    <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-text/50 pointer-events-none" />
                </div>
            </div>
            <div>
                <label htmlFor="password-register" className="block text-sm font-medium text-brand-text mb-1">Mot de passe</label>
                <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input type="password" id="password-register" placeholder="••••••••" className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50" />
                </div>
            </div>
             <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-brand-text mb-1">Confirmer le mot de passe</label>
                <div className="relative">
                    <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                    <input type="password" id="confirm-password" placeholder="••••••••" className="w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50" />
                </div>
            </div>
            <button 
                type="submit"
                className="w-full bg-brand-green text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
                Créer mon compte
            </button>
        </form>
    </div>
);

export default function SignIn() {
    const [isLoginView, setIsLoginView] = useState(true);

    return (
        <div className="bg-gradient-to-br from-brand-background to-yellow-50/50 min-h-screen flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-brand-text">Maroc Digital Hub</h1>
                <p className="text-brand-text/80 mt-2">Rejoignez l'écosystème digital marocain</p>
            </div>

            <div className="w-full max-w-md">
                {/* Sélecteur Connexion / Inscription */}
                <div className="bg-brand-green p-1 rounded-xl flex items-center mb-6">
                    <button 
                        onClick={() => setIsLoginView(true)}
                        className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${isLoginView ? 'bg-white text-brand-green shadow' : 'bg-transparent text-white'}`}
                    >
                        <FiLogIn />
                        Connexion
                    </button>
                    <button 
                        onClick={() => setIsLoginView(false)}
                        className={`w-1/2 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${!isLoginView ? 'bg-white text-brand-green shadow' : 'bg-transparent text-white'}`}
                    >
                        <FiUserPlus />
                        Inscription
                    </button>
                </div>
                
                {/* Conteneur du formulaire */}
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50">
                    {isLoginView ? <LoginForm /> : <RegistrationForm />}
                </div>
            </div>
        </div>
    );
}