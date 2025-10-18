import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';


export default function Footer() {
  return (
   <footer className="bg-brand-background text-brand-text py-10 px-4">
      <div className="container mx-auto">
        {/* Top section with columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Maroc Digital Hub */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Maroc Digital Hub</h3>
            <p className="text-sm">
              La plateforme qui connecte startups, investisseurs et talents pour accélérer 
              l'innovation au Maroc et dynamiser notre écosystème digital.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:opacity-75"><FaInstagram size={20} /></a>
              <a href="#" className="hover:opacity-75"><FaTwitter size={20} /></a>
              <a href="#" className="hover:opacity-75"><FaFacebookF size={20} /></a>
              <a href="#" className="hover:opacity-75"><FaLinkedinIn size={20} /></a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:underline">Accueil</Link></li>
              <li><Link to="/events" className="hover:underline">Événements</Link></li>
              <li><Link to="/forum" className="hover:underline">Forum</Link></li>
              <li><Link to="/login" className="hover:underline">Connexion</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2">
                <FiMail />
                <span>contact@marocdigitalhub.ma</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone />
                <span>+212 5 22 XX XX XX</span>
              </li>
              <li className="flex items-start space-x-2">
                <FiMapPin className="mt-1 flex-shrink-0" />
                <span>Technopark Casablanca<br />Route de Nouaceur<br />20000 Casablanca, Maroc</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Newsletter</h3>
            <p className="text-sm">
              Restez informé des dernières actualités de l'écosystème digital marocain.
            </p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Votre mail" 
                className="px-4 py-2 bg-white rounded-md border border-transparent focus:outline-none focus:ring-2 focus:ring-brand-button"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-brand-button text-brand-button-text font-semibold rounded-md hover:opacity-80 transition-opacity"
              >
                S'abonner
              </button>
            </form>
          </div>
        </div>

        {/* Bottom section with copyright and legal links */}
        <div className="border-t border-brand-button pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="mb-4 md:mb-0">© 2025 Maroc Digital Hub. Tous droits réservés.</p>
          <div className="flex space-x-4">
            <Link to="/legal" className="hover:underline">Mentions Légales</Link>
            <Link to="/privacy" className="hover:underline">Politique de Confidentialité</Link>
            <Link to="/terms" className="hover:underline">Conditions d'Utilisation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};


