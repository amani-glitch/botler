import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Youtube, Instagram, Facebook, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const FooterNew = () => {
  const { language } = useLanguage();

  // Content based on language
  const content = language === 'fr' ? {
    tagline: 'La technologie avec le sourire.',
    description: 'Solutions digitales accessibles à tous : chatbots, sites web, applications mobiles.',
    sections: {
      solutions: 'Solutions',
      sectors: 'Secteurs',
      quickLinks: 'Liens rapides',
      legal: 'Légal',
      contact: 'Contact'
    },
    solutions: [
      { name: '🤖 Chatbots', path: '/chatbots' },
      { name: '🌐 Sites Web', path: '/websites' },
      { name: '📱 Apps Mobiles', path: '/applications-mobiles' },
    ],
    sectors: [
      { name: 'Tourisme', path: '/tourisme' },
      { name: 'Viticulture', path: '/viticulture' },
      { name: 'Restaurants', path: '/restaurants' },
      { name: 'Boulangerie', path: '/boulangerie' },
      { name: 'Immobilier', path: '/immobilier' },
      { name: 'Hébergements', path: '/hebergements' },
    ],
    quickLinks: [
      { name: 'Accueil', path: '/' },
      { name: 'Démo', path: '/demo' },
      { name: 'Contact', path: '/contact' },
    ],
    legalLinks: [
      { name: 'Mentions légales', path: '/mentions-legales' },
      { name: 'Politique de confidentialité', path: '/politique-confidentialite' },
      { name: 'Politique de cookies', path: '/politique-cookies' },
    ],
    copyright: '© 2025 Botler360. Tous droits réservés.',
    madeWith: 'Fait avec'
  } : {
    tagline: 'Technology with a smile.',
    description: 'Digital solutions accessible to all: chatbots, websites, mobile apps.',
    sections: {
      solutions: 'Solutions',
      sectors: 'Sectors',
      quickLinks: 'Quick Links',
      legal: 'Legal',
      contact: 'Contact'
    },
    solutions: [
      { name: '🤖 Chatbots', path: '/chatbots' },
      { name: '🌐 Websites', path: '/websites' },
      { name: '📱 Mobile Apps', path: '/applications-mobiles' },
    ],
    sectors: [
      { name: 'Tourism', path: '/tourisme' },
      { name: 'Viticulture', path: '/viticulture' },
      { name: 'Restaurants', path: '/restaurants' },
      { name: 'Bakery', path: '/boulangerie' },
      { name: 'Real Estate', path: '/immobilier' },
      { name: 'Accommodations', path: '/hebergements' },
    ],
    quickLinks: [
      { name: 'Home', path: '/' },
      { name: 'Demo', path: '/demo' },
      { name: 'Contact', path: '/contact' },
    ],
    legalLinks: [
      { name: 'Legal Notice', path: '/mentions-legales' },
      { name: 'Privacy Policy', path: '/politique-confidentialite' },
      { name: 'Cookie Policy', path: '/politique-cookies' },
    ],
    copyright: '© 2025 Botler360. All rights reserved.',
    madeWith: 'Made with'
  };

  const socialLinks = [
    {
      href: 'https://www.linkedin.com/company/botler360',
      icon: Linkedin,
      label: 'LinkedIn',
      color: 'hover:bg-blue-600',
    },
    {
      href: 'https://www.youtube.com/@Botler360',
      icon: Youtube,
      label: 'YouTube',
      color: 'hover:bg-red-600',
    },
    {
      href: 'https://www.instagram.com/botler360/',
      icon: Instagram,
      label: 'Instagram',
      color: 'hover:bg-pink-600',
    },
    {
      href: 'https://www.facebook.com/share/1AMvhK8X8L/',
      icon: Facebook,
      label: 'Facebook',
      color: 'hover:bg-blue-700',
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <img 
                src="/Botler.png" 
                alt="Botler" 
                className="h-10 w-auto"
              />
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Botler™
              </span>
            </Link>
            <p className="text-lg font-medium text-indigo-300 mb-2">
              {content.tagline}
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              {content.description}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white ${social.color} transition-all hover:-translate-y-1`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              {content.sections.solutions}
            </h3>
            <ul className="space-y-3">
              {content.solutions.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sectors */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              {content.sections.sectors}
            </h3>
            <ul className="space-y-3">
              {content.sectors.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Legal */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              {content.sections.quickLinks}
            </h3>
            <ul className="space-y-3 mb-8">
              {content.quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              {content.sections.legal}
            </h3>
            <ul className="space-y-3">
              {content.legalLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-indigo-400 transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              {content.sections.contact}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+33186260390"
                  className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>01 86 26 03 90</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@botler360.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>contact@botler360.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>France & UK</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              {content.copyright}
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              {content.madeWith} <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Botler360
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNew;
