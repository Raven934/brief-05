import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUser, FaSignOutAlt } from 'react-icons/fa';

export default function Nav() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated') === 'true';
    const email = localStorage.getItem('userEmail') || '';
    setIsAuthenticated(authStatus);
    setUserEmail(email);
  }, [location]); 

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('pendingEventRegistration');
    localStorage.removeItem('redirectAfterLogin');
    setIsAuthenticated(false);
    setUserEmail('');
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  const isActive = (path) => {
    if (path === '/' || path === '/accueil') {
      return location.pathname === '/' || location.pathname === '/accueil';
    }
    return location.pathname.startsWith(path);
  };

  const navItems = [
    { path: '/', label: 'Accueil', isPrimary: false },
    { path: '/events', label: 'Événements', isPrimary: false },
    { path: '/forum', label: 'Forum', isPrimary: false }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-brand-background text-brand-text p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Brand Name */}
        <div className="text-xl font-bold">
          <Link 
            to="/" 
            className="hover:text-gray-600 transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Maroc Digital Hub
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden text-2xl focus:outline-none hover:text-gray-600 transition-colors"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive: navIsActive }) => 
                `font-semibold transition-colors duration-300 ${
                  navIsActive || isActive(item.path)
                    ? 'text-brand-green border-b-2 border-brand-green'
                    : 'hover:text-gray-600'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          
          {/* Auth Button */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center text-gray-700">
                <FaUser className="mr-2" />
                <span className="text-sm">{userEmail}</span>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 bg-red-500 text-white hover:bg-red-600 hover:shadow-md flex items-center"
              >
                <FaSignOutAlt className="mr-2" />
                Déconnexion
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive: navIsActive }) =>
                `px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  navIsActive || isActive('/login')
                    ? 'bg-brand-green text-white shadow-lg'
                    : 'bg-brand-button text-brand-button-text hover:bg-opacity-80 hover:shadow-md'
                }`
              }
            >
              Connexion
            </NavLink>
          )}
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`
          md:hidden absolute top-full left-0 w-full bg-brand-background shadow-lg transition-all duration-300 ease-in-out
          ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
        `}>
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive: navIsActive }) => 
                  `font-semibold py-2 px-3 rounded-lg transition-colors duration-300 ${
                    navIsActive || isActive(item.path)
                      ? 'bg-brand-green text-white'
                      : 'hover:bg-gray-100 hover:text-gray-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            
            {/* Mobile Auth Button */}
            {isAuthenticated ? (
              <div className="space-y-2">
                <div className="flex items-center text-gray-700 px-3 py-2">
                  <FaUser className="mr-2" />
                  <span className="text-sm">{userEmail}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 rounded-lg font-semibold text-center transition-all duration-300 bg-red-500 text-white hover:bg-red-600 flex items-center justify-center"
                >
                  <FaSignOutAlt className="mr-2" />
                  Déconnexion
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className={({ isActive: navIsActive }) =>
                  `px-4 py-2 rounded-lg font-semibold text-center transition-all duration-300 ${
                    navIsActive || isActive('/login')
                      ? 'bg-brand-green text-white'
                      : 'bg-brand-button text-brand-button-text hover:bg-opacity-80'
                  }`
                }
              >
                Connexion
              </NavLink>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black bg-opacity-25 -z-10"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
}


