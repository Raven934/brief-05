import React, { useState } from 'react';
import { FiLogIn, FiUserPlus, FiMail, FiLock, FiUser, FiChevronDown, FiEye, FiEyeOff } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const LoginForm = ({ onLogin, isLoading, error }) => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.email) {
            newErrors.email = 'Email requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Format email invalide';
        }
        
        if (!formData.password) {
            newErrors.password = 'Mot de passe requis';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Mot de passe trop court (min 6 caractères)';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onLogin(formData);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-2xl font-bold text-brand-text">Se connecter</h3>
                <p className="text-brand-text/70 mt-1">Accédez à votre compte pour découvrir l'écosystème digital marocain</p>
            </div>
            
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-text mb-1">Email</label>
                    <div className="relative">
                        <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type="email" 
                            id="email" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="votre@email.com" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50 ${errors.email ? 'ring-2 ring-red-500' : ''}`}
                        />
                    </div>
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                
                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-brand-text mb-1">Mot de passe</label>
                    <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type={showPassword ? "text" : "password"} 
                            id="password" 
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            placeholder="••••••••" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-10 focus:ring-2 focus:ring-brand-green/50 ${errors.password ? 'ring-2 ring-red-500' : ''}`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-text/50 hover:text-brand-text"
                        >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>
                
                <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand-green text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                    {isLoading ? 'Connexion...' : 'Se connecter'}
                </button>
            </form>
        </div>
    );
};

const RegistrationForm = ({ onRegister, isLoading, error }) => {
    const [formData, setFormData] = useState({
        fullname: '',
        email: '',
        profileType: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.fullname) {
            newErrors.fullname = 'Nom complet requis';
        }
        
        if (!formData.email) {
            newErrors.email = 'Email requis';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Format email invalide';
        }
        
        if (!formData.profileType) {
            newErrors.profileType = 'Type de profil requis';
        }
        
        if (!formData.password) {
            newErrors.password = 'Mot de passe requis';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Mot de passe trop court (min 6 caractères)';
        }
        
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onRegister(formData);
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-2xl font-bold text-brand-text">Créer un compte</h3>
                <p className="text-brand-text/70 mt-1">Rejoignez la communauté digitale marocaine</p>
            </div>
            
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-700 text-sm">{error}</p>
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="fullname" className="block text-sm font-medium text-brand-text mb-1">Nom complet</label>
                    <div className="relative">
                        <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type="text" 
                            id="fullname" 
                            value={formData.fullname}
                            onChange={(e) => setFormData({...formData, fullname: e.target.value})}
                            placeholder="Votre nom complet" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50 ${errors.fullname ? 'ring-2 ring-red-500' : ''}`}
                        />
                    </div>
                    {errors.fullname && <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>}
                </div>
                
                <div>
                    <label htmlFor="email-register" className="block text-sm font-medium text-brand-text mb-1">Email</label>
                    <div className="relative">
                        <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type="email" 
                            id="email-register" 
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            placeholder="votre@email.com" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50 ${errors.email ? 'ring-2 ring-red-500' : ''}`}
                        />
                    </div>
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                
                <div>
                    <label htmlFor="profile-type" className="block text-sm font-medium text-brand-text mb-1">Type de profil</label>
                    <div className="relative">
                        <select 
                            id="profile-type" 
                            value={formData.profileType}
                            onChange={(e) => setFormData({...formData, profileType: e.target.value})}
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 px-4 appearance-none focus:ring-2 focus:ring-brand-green/50 ${errors.profileType ? 'ring-2 ring-red-500' : ''}`}
                        >
                            <option value="">Choisissez votre profil</option>
                            <option value="startup">Startup</option>
                            <option value="investisseur">Investisseur</option>
                            <option value="talent">Talent</option>
                        </select>
                        <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-text/50 pointer-events-none" />
                    </div>
                    {errors.profileType && <p className="text-red-500 text-sm mt-1">{errors.profileType}</p>}
                </div>
                
                <div>
                    <label htmlFor="password-register" className="block text-sm font-medium text-brand-text mb-1">Mot de passe</label>
                    <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type="password" 
                            id="password-register" 
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                            placeholder="••••••••" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50 ${errors.password ? 'ring-2 ring-red-500' : ''}`}
                        />
                    </div>
                    {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                </div>
                
                <div>
                    <label htmlFor="confirm-password" className="block text-sm font-medium text-brand-text mb-1">Confirmer le mot de passe</label>
                    <div className="relative">
                        <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text/50" />
                        <input 
                            type="password" 
                            id="confirm-password" 
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                            placeholder="••••••••" 
                            className={`w-full bg-gray-100 border-none rounded-lg py-3 pl-10 pr-4 focus:ring-2 focus:ring-brand-green/50 ${errors.confirmPassword ? 'ring-2 ring-red-500' : ''}`}
                        />
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
                </div>
                
                <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand-green text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                    {isLoading ? 'Inscription...' : 'Créer mon compte'}
                </button>
            </form>
        </div>
    );
};

export default function LoginPage() {
    const [isLoginView, setIsLoginView] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (formData) => {
        setIsLoading(true);
        setError('');
        
        setTimeout(() => {
            if (formData.email === 'user@example.com' && formData.password === 'password') {
                localStorage.setItem('isAuthenticated', 'true');
                localStorage.setItem('userEmail', formData.email);
                
                const pendingEvent = localStorage.getItem('pendingEventRegistration');
                const redirectPath = localStorage.getItem('redirectAfterLogin');
                
                if (pendingEvent) {
                    const existingRegistrations = JSON.parse(localStorage.getItem('userEventRegistrations') || '[]');
                    existingRegistrations.push({
                        eventId: pendingEvent,
                        userId: formData.email,
                        registrationDate: new Date().toISOString()
                    });
                    localStorage.setItem('userEventRegistrations', JSON.stringify(existingRegistrations));
                    localStorage.removeItem('pendingEventRegistration');
                    localStorage.removeItem('redirectAfterLogin');
                    
                    setSuccessMessage('Connexion réussie ! Inscription à l\'événement confirmée.');
                    setTimeout(() => {
                        navigate('/events');
                    }, 2000);
                } else if (redirectPath) {
                    localStorage.removeItem('redirectAfterLogin');
                    navigate(redirectPath);
                } else {
                    navigate('/');
                }
            } else {
                setError('Email ou mot de passe incorrect');
            }
            setIsLoading(false);
        }, 1000);
    };

    const handleRegister = async (formData) => {
        setIsLoading(true);
        setError('');
        
        setTimeout(() => {
            localStorage.setItem('isAuthenticated', 'true');
            localStorage.setItem('userEmail', formData.email);
            
            setSuccessMessage('Compte créé avec succès ! Connexion automatique...');
            setTimeout(() => {
                navigate('/');
            }, 2000);
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="bg-gradient-to-br from-brand-background to-yellow-50/50 min-h-screen flex flex-col items-center justify-center p-4">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-brand-text">Maroc Digital Hub</h1>
                <p className="text-brand-text/80 mt-2">Rejoignez l'écosystème digital marocain</p>
            </div>

            <div className="w-full max-w-md">
                {successMessage && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                        <p className="text-green-700 text-center">{successMessage}</p>
                    </div>
                )}

                {/* Sélecteur Connexion / Inscription */}
                <div className="bg-brand-green p-1 rounded-xl flex items-center mb-6">
                    <button 
                        onClick={() => setIsLoginView(true)}
                        className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                            isLoginView 
                                ? 'bg-white text-brand-green shadow-md' 
                                : 'text-white/70 hover:text-white'
                        }`}
                    >
                        <FiLogIn />
                        <span>Connexion</span>
                    </button>
                    <button 
                        onClick={() => setIsLoginView(false)}
                        className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                            !isLoginView 
                                ? 'bg-white text-brand-green shadow-md' 
                                : 'text-white/70 hover:text-white'
                        }`}
                    >
                        <FiUserPlus />
                        <span>Inscription</span>
                    </button>
                </div>

                {/* Conteneur du formulaire */}
                <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-white/50">
                    {isLoginView ? (
                        <LoginForm 
                            onLogin={handleLogin} 
                            isLoading={isLoading} 
                            error={error} 
                        />
                    ) : (
                        <RegistrationForm 
                            onRegister={handleRegister} 
                            isLoading={isLoading} 
                            error={error} 
                        />
                    )}
                </div>
            </div>
        </div>
    );
}