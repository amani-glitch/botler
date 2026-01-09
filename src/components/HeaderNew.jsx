import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const HeaderNew = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language } = useLanguage();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsSolutionsOpen(false);
    setIsFaqOpen(false);
  };

  // Content based on language
  const content = language === 'fr' ? {
    nav: {
      home: 'Accueil',
      solutions: 'Nos solutions digitales',
      demo: 'Démo',
      contact: 'Contact',
      faq: 'FAQ',
      start: 'Démarrer',
      chatbots: 'Chatbots',
      websites: 'Sites web',
      mobileApps: 'Applications mobiles'
    },
    sectors: [
      { name: 'Tourisme', path: '/tourisme' },
      { name: 'Viticulture', path: '/viticulture' },
      { name: 'Restaurants', path: '/restaurants' },
      { name: 'Boulangerie', path: '/boulangerie' },
      { name: 'Immobilier', path: '/immobilier' },
      { name: 'Hébergements', path: '/hebergements' },
    ],
    faqLinks: [
      { name: 'FAQ Chatbots', path: '/faq-chatbots' },
      { name: 'FAQ Sites Web', path: '/faq-sites-web' },
    ]
  } : {
    nav: {
      home: 'Home',
      solutions: 'Our digital solutions',
      demo: 'Demo',
      contact: 'Contact',
      faq: 'FAQ',
      start: 'Get Started',
      chatbots: 'Chatbots',
      websites: 'Websites',
      mobileApps: 'Mobile Apps'
    },
    sectors: [
      { name: 'Tourism', path: '/tourisme' },
      { name: 'Viticulture', path: '/viticulture' },
      { name: 'Restaurants', path: '/restaurants' },
      { name: 'Bakery', path: '/boulangerie' },
      { name: 'Real Estate', path: '/immobilier' },
      { name: 'Accommodations', path: '/hebergements' },
    ],
    faqLinks: [
      { name: 'Chatbot FAQ', path: '/faq-chatbots' },
      { name: 'Website FAQ', path: '/faq-sites-web' },
    ]
  };

  const solutions = [
    { name: content.nav.chatbots, path: '/chatbots', icon: '🤖' },
    { name: content.nav.websites, path: '/websites', icon: '🌐' },
    { name: content.nav.mobileApps, path: '/applications-mobiles', icon: '📱' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group" onClick={closeAllMenus}>
            <img 
              src="/Botler.png" 
              alt="Botler" 
              className="h-8 w-auto group-hover:scale-105 transition-transform"
            />
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Botler™
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/') 
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              {content.nav.home}
            </Link>

            {/* Solutions Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsSolutionsOpen(!isSolutionsOpen);
                  setIsFaqOpen(false);
                }}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isSolutionsOpen 
                    ? 'text-indigo-600 bg-indigo-50' 
                    : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                {content.nav.solutions}
                <ChevronDown className={`w-4 h-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isSolutionsOpen && (
                <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="space-y-1 mb-4">
                    {solutions.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeAllMenus}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-indigo-50 transition-colors group"
                      >
                        <span className="text-2xl">{item.icon}</span>
                        <span className="font-medium text-gray-900 group-hover:text-indigo-600">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-100 pt-4">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-4">
                      {language === 'fr' ? 'Par secteur' : 'By sector'}
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      {content.sectors.map((sector) => (
                        <Link
                          key={sector.path}
                          to={sector.path}
                          onClick={closeAllMenus}
                          className="px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          {sector.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/demo"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/demo') 
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              {content.nav.demo}
            </Link>

            <Link
              to="/contact"
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-indigo-600 bg-indigo-50' 
                  : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
              }`}
            >
              {content.nav.contact}
            </Link>

            {/* FAQ Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsFaqOpen(!isFaqOpen);
                  setIsSolutionsOpen(false);
                }}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                  isFaqOpen 
                    ? 'text-indigo-600 bg-indigo-50' 
                    : 'text-gray-700 hover:text-indigo-600 hover:bg-gray-50'
                }`}
              >
                {content.nav.faq}
                <ChevronDown className={`w-4 h-4 transition-transform ${isFaqOpen ? 'rotate-180' : ''}`} />
              </button>

              {isFaqOpen && (
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {content.faqLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={closeAllMenus}
                      className="block px-4 py-2 text-sm text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            <LanguageSelector />
            
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              {content.nav.start}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            <Link
              to="/"
              onClick={closeAllMenus}
              className="block px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              {content.nav.home}
            </Link>

            {/* Mobile Solutions */}
            <div className="space-y-1">
              <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {content.nav.solutions}
              </p>
              {solutions.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeAllMenus}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Sectors */}
            <div className="space-y-1">
              <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {language === 'fr' ? 'Secteurs' : 'Sectors'}
              </p>
              <div className="grid grid-cols-2 gap-1">
                {content.sectors.map((sector) => (
                  <Link
                    key={sector.path}
                    to={sector.path}
                    onClick={closeAllMenus}
                    className="px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                  >
                    {sector.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/demo"
              onClick={closeAllMenus}
              className="block px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              {content.nav.demo}
            </Link>

            <Link
              to="/contact"
              onClick={closeAllMenus}
              className="block px-4 py-3 rounded-xl font-medium text-gray-700 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
            >
              {content.nav.contact}
            </Link>

            {/* Mobile FAQ */}
            <div className="space-y-1">
              <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {content.nav.faq}
              </p>
              {content.faqLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeAllMenus}
                  className="block px-4 py-2 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <Link
              to="/contact"
              onClick={closeAllMenus}
              className="flex items-center justify-center gap-2 mx-4 mt-4 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              {content.nav.start}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default HeaderNew;
