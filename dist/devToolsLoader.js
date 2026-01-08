// devToolsLoader.js
// Ce script est destiné UNIQUEMENT aux développeurs
// Il permet d'ajouter manuellement les outils de développement SEO
// à n'importe quelle page en l'appelant depuis la console du navigateur

/**
 * Charge et affiche les outils SEO pour les développeurs
 */
function loadDevSeoTools() {
  // Supprimer tout outil déjà chargé
  const existingTools = document.getElementById('dev-seo-tools');
  if (existingTools) {
    existingTools.remove();
  }

  // Créer le conteneur d'outils
  const toolsContainer = document.createElement('div');
  toolsContainer.id = 'dev-seo-tools';
  toolsContainer.className = 'fixed bottom-4 right-4 z-50 bg-white p-3 rounded-lg shadow-lg border border-gray-200';
  toolsContainer.innerHTML = `
    <h3 class="text-sm font-bold mb-2">Outils SEO (Dev Manual)</h3>
    <div class="flex flex-col space-y-2">
      <a 
        href="https://search.google.com/test/rich-results"
        target="_blank"
        rel="noopener noreferrer"
        class="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 px-3 py-2 rounded flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-1">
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
        class="text-xs bg-green-50 hover:bg-green-100 text-green-600 px-3 py-2 rounded flex items-center"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-1">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        Valider Schema.org
      </a>
      <button 
        class="text-xs bg-red-50 hover:bg-red-100 text-red-600 px-3 py-2 rounded flex items-center"
        onclick="document.getElementById('dev-seo-tools').remove();"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-1">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
        Fermer
      </button>
    </div>
  `;

  // Ajouter le conteneur au body
  document.body.appendChild(toolsContainer);
  
  console.log('Outils SEO chargés avec succès ! Vous pouvez les voir en bas à droite de la page.');
}

// Expose la fonction globalement pour l'utiliser depuis la console
window.loadDevSeoTools = loadDevSeoTools;

// Message informatif
console.log('Outils SEO disponibles ! Tapez loadDevSeoTools() dans la console pour les afficher.');