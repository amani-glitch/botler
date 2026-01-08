import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Page de développeur uniquement pour tester les fonctionnalités SEO
 * Cette page ne sera jamais incluse dans le routage en production
 */
const DevPage = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Page de développement</h1>
      
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
        <p className="text-yellow-700">
          Cette page est uniquement destinée aux développeurs et ne sera pas incluse en production.
        </p>
      </div>
      
      <h2 className="text-2xl font-semibold mb-4">Outils SEO</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <a 
          href="https://search.google.com/test/rich-results"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-6 rounded-lg border hover:shadow-md transition-shadow"
        >
          <h3 className="text-xl font-medium mb-2 text-blue-600">Google Rich Results Test</h3>
          <p className="text-gray-600 mb-4">Testez les données structurées JSON-LD de vos pages pour voir comment elles apparaîtront dans les résultats de recherche Google.</p>
          <span className="text-blue-500 flex items-center">
            Ouvrir l'outil
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </span>
        </a>
        
        <a 
          href="https://validator.schema.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white p-6 rounded-lg border hover:shadow-md transition-shadow"
        >
          <h3 className="text-xl font-medium mb-2 text-green-600">Schema.org Validator</h3>
          <p className="text-gray-600 mb-4">Validez votre balisage Schema.org pour vous assurer qu'il est correctement formaté et conforme aux standards.</p>
          <span className="text-green-500 flex items-center">
            Ouvrir l'outil
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-1">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
          </span>
        </a>
      </div>
      
      <h2 className="text-2xl font-semibold mb-4">Pages avec JSON-LD</h2>
      <ul className="space-y-2 mb-8">
        <li>
          <Link to="/" className="text-blue-600 hover:underline">Accueil</Link>
          <span className="text-gray-500 ml-2">- Organization, Website, FAQ</span>
        </li>
        <li>
          <Link to="/contact" className="text-blue-600 hover:underline">Contact</Link>
          <span className="text-gray-500 ml-2">- ContactPage</span>
        </li>
        <li>
          <Link to="/websites" className="text-blue-600 hover:underline">Solutions</Link>
          <span className="text-gray-500 ml-2">- Service, FAQ</span>
        </li>
        <li>
          <Link to="/restaurants" className="text-blue-600 hover:underline">Restaurants</Link>
          <span className="text-gray-500 ml-2">- Service, FAQ</span>
        </li>
      </ul>
      
      <div className="mt-12 pt-8 border-t">
        <Link to="/" className="text-blue-600 hover:underline">← Retour à l'accueil</Link>
      </div>
    </div>
  );
};

export default DevPage;
