import React from 'react';

/**
 * Composant pour tester les données structurées JSON-LD
 * Ce composant affiche un lien vers Google Rich Results Test
 * UNIQUEMENT en mode développement (actuellement désactivé)
 * @returns {null} Ne rend rien
 */
const JsonLdTester = () => {
  // FORCER L'INVISIBILITÉ : Retourner null directement
  return null;
  
  // Le code ci-dessous ne sera jamais exécuté
  /*
  const googleRichResultsUrl = 'https://search.google.com/test/rich-results';
  */
  
  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white p-3 rounded-lg shadow-lg border border-gray-200">
      <h3 className="text-sm font-bold mb-2">Outils SEO</h3>
      <div className="flex flex-col space-y-2">
        <a 
          href={googleRichResultsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
          Tester JSON-LD (Google Rich Results)
        </a>
        
        <a 
          href="https://validator.schema.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs bg-green-50 hover:bg-green-100 text-green-600 px-3 py-2 rounded flex items-center"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
          Valider Schema.org
        </a>
      </div>
    </div>
  );
};

export default JsonLdTester;