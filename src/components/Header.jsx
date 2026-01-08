import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isChatbotsOpen, setIsChatbotsOpen] = useState(false);
  const [isFaqOpen, setIsFaqOpen] = useState(false);
  const { t } = useTranslation();
  const { language } = useLanguage();
  const showAuditLink = false;

  const toggleMenu = () => {
    setIsMenuOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsSolutionsOpen(false);
        setIsChatbotsOpen(false);
        setIsFaqOpen(false);
      }
      return next;
    });
  };

  const toggleSolutionsMenu = () => {
    setIsFaqOpen(false);
    setIsSolutionsOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsChatbotsOpen(false);
      }
      return next;
    });
  };

  const toggleFaqMenu = () => {
    setIsSolutionsOpen(false);
    setIsChatbotsOpen(false);
    setIsFaqOpen((prev) => !prev);
  };

  const closeAllMenus = () => {
    setIsMenuOpen(false);
    setIsSolutionsOpen(false);
    setIsChatbotsOpen(false);
    setIsFaqOpen(false);
  };

  const sectors = [
    { name: t('home.sectors.tourisme.name'), path: '/tourisme' },
    { name: t('home.sectors.viticulture.name'), path: '/viticulture' },
    { name: t('home.sectors.restaurants.name'), path: '/restaurants' },
    { name: t('home.sectors.boulangerie.name'), path: '/boulangerie' },
    { name: t('home.sectors.immobilier.name'), path: '/immobilier' },
    { name: t('home.sectors.hebergements.name'), path: '/hebergements' }
  ];
  const chatbotLinks = [
    { name: t('nav.chatbotsLanding'), path: '/chatbots' },
    ...sectors
  ];

  const faqChatbotsLabel = language === 'en' ? 'Chatbot FAQ' : 'FAQ Chatbots';
  const faqWebsitesLabel = language === 'en' ? 'Website FAQ' : 'FAQ Sites Web';
  const faqLinks = [
    { name: faqChatbotsLabel, path: '/faq-chatbots' },
    { name: faqWebsitesLabel, path: '/faq-sites-web' }
  ];
  const faqLabel = 'FAQ';

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-max">
        <div className="flex items-center justify-between h-20 md:h-24 relative" style={{zIndex: 100, minHeight: 72}}>
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 relative" style={{zIndex: 101}}>
            <img
              src="/BG.png"
              alt="Botler Logo"
              width="80"
              height="80"
              className="w-20 h-20 object-contain"
              fetchriority="high"
              decoding="async"
            />
            <span className="text-2xl font-bold text-[#030259] font-medium transition-colors" style={{zIndex: 104}}>Botler™</span>
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-[#030259] font-medium transition-colors"
              onClick={closeAllMenus}
            >
              {t('nav.home')}
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={toggleSolutionsMenu}
                className="flex items-center space-x-1 text-[#030259] font-medium transition-colors"
              >
                <span>{t('nav.solutions')}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
              </button>

              {isSolutionsOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border py-3 px-4 z-50">
                  <Link
                    to="/websites"
                    className="block px-3 py-2 rounded-md uppercase tracking-wide text-sm font-semibold text-[#030259] hover:bg-gray-100 transition-colors"
                    onClick={() => {
                      closeAllMenus();
                    }}
                  >
                    {t('nav.siteWeb')}
                  </Link>
                  <Link
                    to="/applications-mobiles"
                    className="block px-3 py-2 rounded-md uppercase tracking-wide text-sm font-semibold text-[#030259] hover:bg-gray-100 transition-colors"
                    onClick={() => {
                      closeAllMenus();
                    }}
                  >
                    {t('nav.mobileApps')}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsChatbotsOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-semibold uppercase tracking-wide text-[#030259] hover:bg-gray-100 transition-colors border-0"
                  >
                    <span>{t('nav.chatbots')}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isChatbotsOpen ? 'rotate-180' : ''}`} />
                  </button>
                    {isChatbotsOpen && (
                      <div className="flex flex-col space-y-1 mt-2">
                        {chatbotLinks.map((sector, index) => (
                          <Link
                            key={sector.path}
                            to={sector.path}
                            className={`px-3 py-2 rounded-md text-sm font-medium transition-colors text-left ${index === 0 ? 'text-[#030259] hover:bg-gray-100' : 'text-gray-700 hover:bg-gray-100 hover:text-[#030259]'}`}
                            onClick={closeAllMenus}
                          >
                            {sector.name}
                          </Link>
                        ))}
                      </div>
                    )}

                  {showAuditLink && (
                    <div className="mt-3 pt-3 space-y-1">
                      <p className="px-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        {t('nav.consulting')}
                      </p>
                      <Link
                        to="/audit-site-web"
                        className="block px-3 py-2 rounded-md text-sm font-semibold text-[#030259] hover:bg-gray-100 hover:text-[#030259] transition-colors"
                        onClick={closeAllMenus}
                      >
                        {t('nav.audit')}
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link
              to="/demo"
              className="text-gray-700 hover:text-[#030259] font-medium transition-colors"
              onClick={closeAllMenus}
            >
              {t('nav.demo')}
            </Link>
            <Link
              to="/contact"
              className="text-gray-700 hover:text-[#030259] font-medium transition-colors"
              onClick={closeAllMenus}
            >
              {t('nav.contact')}
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={toggleFaqMenu}
                className="flex items-center space-x-1 text-gray-700 hover:text-[#030259] font-medium transition-colors"
              >
                <span>{faqLabel}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isFaqOpen ? 'rotate-180' : ''}`} />
              </button>

              {isFaqOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-3 px-4 z-50">
                  {faqLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-[#030259] transition-colors"
                      onClick={closeAllMenus}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <LanguageSelector />
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4">
            <div className="flex flex-col space-y-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-[#030259] font-medium"
                onClick={closeAllMenus}
              >
                {t('nav.home')}
              </Link>
              
              <div>
                <button
                  type="button"
                  onClick={toggleSolutionsMenu}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-[#030259] font-medium"
                >
                  <span>{t('nav.solutions')}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isSolutionsOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isSolutionsOpen && (
                  <div className="mt-2 ml-4 space-y-3">
                    <Link
                      to="/websites"
                      className="block text-gray-700 hover:text-[#030259] font-medium"
                      onClick={closeAllMenus}
                    >
                      {t('nav.siteWeb')}
                    </Link>
                    <Link
                      to="/applications-mobiles"
                      className="block text-gray-700 hover:text-[#030259] font-medium"
                      onClick={closeAllMenus}
                    >
                      {t('nav.mobileApps')}
                    </Link>

                    <div>
                      <button
                        type="button"
                        onClick={() => setIsChatbotsOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between text-sm font-medium text-[#1d4ed8] hover:text-[#030259]"
                      >
                        <span className="uppercase tracking-wide">{t('nav.chatbots')}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isChatbotsOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isChatbotsOpen && (
                        <div className="mt-2 space-y-2">
                          {chatbotLinks.map((sector, index) => (
                            <Link
                              key={sector.path}
                              to={sector.path}
                              className={`block ${index === 0 ? 'text-[#030259] font-semibold' : 'text-gray-600 hover:text-[#030259]'}`}
                              onClick={closeAllMenus}
                            >
                              {sector.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    {showAuditLink && (
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-wide text-gray-500">
                          {t('nav.consulting')}
                        </p>
                        <Link
                          to="/audit-site-web"
                          className="block text-gray-700 hover:text-[#030259] font-medium"
                          onClick={closeAllMenus}
                        >
                          {t('nav.audit')}
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
              
              <Link
                to="/demo"
                className="text-gray-700 hover:text-[#030259] font-medium"
                onClick={closeAllMenus}
              >
                {t('nav.demo')}
              </Link>
              <Link
                to="/contact"
                className="text-gray-700 hover:text-[#030259] font-medium"
                onClick={closeAllMenus}
              >
                {t('nav.contact')}
              </Link>

              <div>
                <button
                  type="button"
                  onClick={toggleFaqMenu}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-[#030259] font-medium"
                >
                  <span>{faqLabel}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isFaqOpen ? 'rotate-180' : ''}`} />
                </button>
                {isFaqOpen && (
                  <div className="mt-2 ml-4 space-y-3">
                    {faqLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        className="block text-gray-700 hover:text-[#030259] font-medium"
                        onClick={closeAllMenus}
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="pt-4 mt-2">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{t('nav.language')}:</span>
                  <div className="flex space-x-2">
                    <LanguageSelector />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
