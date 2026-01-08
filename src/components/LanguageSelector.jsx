import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

const LanguageSelector = () => {
  const { language, switchLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Gestion du clic en dehors du sélecteur pour le fermer
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLanguageChange = (lang) => {
    switchLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center space-x-1 text-gray-700 hover:text-blue-800 font-medium transition-colors p-2 rounded-full hover:bg-gray-100"
        aria-label="Sélectionner la langue"
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm font-medium">{language.toUpperCase()}</span>
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-lg shadow-lg border py-2 z-50">
          <button
            onClick={() => handleLanguageChange('fr')}
            className={`block w-full text-left px-4 py-2 text-sm ${
              language === 'fr' ? 'bg-blue-50 text-blue-800' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            Français
          </button>
          <button
            onClick={() => handleLanguageChange('en')}
            className={`block w-full text-left px-4 py-2 text-sm ${
              language === 'en' ? 'bg-blue-50 text-blue-800' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            English
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;

