/**
 * Point d'entrée spécifique au développement
 * Ce fichier permet de charger les outils de développement sans les inclure dans la build de production
 */

// Importez ce fichier dans votre fichier index.js de développement uniquement
// En production, ce fichier ne sera pas utilisé

/**
 * Charge les outils de développement SEO
 */
export const loadDevTools = () => {
  if (process.env.NODE_ENV !== 'development') {
    console.warn("Les outils de développement ne sont disponibles qu'en mode développement.");
    return;
  }
  
  // Créer et ajouter un script pour charger les outils
  const script = document.createElement('script');
  script.src = '/devToolsLoader.js';
  script.async = true;
  document.body.appendChild(script);
  
  console.log('Chargement des outils de développement SEO...');
};

// Instructions pour les développeurs
console.log(`
✨ MODE DÉVELOPPEMENT ✨
Voici quelques astuces :
- Visitez la page /dev pour accéder aux outils SEO
- Tapez loadDevTools() dans la console pour charger manuellement les outils SEO
- Les outils SEO ne seront pas visibles en production
`);

// Exporter par défaut pour permettre l'importation directe
export default { loadDevTools };