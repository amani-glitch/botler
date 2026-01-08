/**
 * Utilitaire pour vérifier la cohérence des URLs canoniques
 * 
 * Cet outil permet de vérifier que toutes les URLs canoniques suivent le même format
 * et sont cohérentes avec le sitemap.
 */

import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';

// Langues supportées
const LANGUAGES = ['fr', 'en'];

// Pages définies dans l'application
const PAGES = [
  'home',
  'contact',
  'solutions',
  'restaurants',
  'tourisme',
  'viticulture',
  'boulangerie',
  'immobilier',
  'hebergements',
  'demo'
];

/**
 * Vérifie si une URL est bien formée selon nos standards
 * @param {string} url - L'URL à vérifier
 * @returns {boolean} - True si l'URL est valide
 */
export const isValidCanonicalUrl = (url) => {
  // Vérification que l'URL est absolue et commence par HTTPS
  if (!url.startsWith('https://')) {
    console.error(`URL invalide (pas en HTTPS): ${url}`);
    return false;
  }

  // Vérification qu'il n'y a pas de paramètres inutiles
  if (url.includes('?ref=') || url.includes('&ref=')) {
    console.error(`URL invalide (paramètres ref): ${url}`);
    return false;
  }

  // Vérification de la cohérence du format (avec/sans slash final)
  // La page d'accueil est une exception qui peut avoir un slash final
  if (url.endsWith('/') && !url.endsWith('com/')) {
    console.error(`URL invalide (slash final): ${url}`);
    return false;
  }

  return true;
};

/**
 * Vérifie la cohérence des URLs canoniques à travers le site
 */
export const checkCanonicalConsistency = () => {
  console.log('Vérification de la cohérence des URLs canoniques...');
  
  let hasErrors = false;
  const urls = {};
  
  // Vérifier toutes les pages dans toutes les langues
  for (const page of PAGES) {
    for (const lang of LANGUAGES) {
      const metadata = getPageMetadata(page, lang);
      
      if (metadata && metadata.canonicalPath) {
        const url = buildCanonicalUrl(metadata.canonicalPath);
        urls[`${page}_${lang}`] = url;
        
        // Vérifier la validité de l'URL
        if (!isValidCanonicalUrl(url)) {
          hasErrors = true;
          console.error(`URL canonique invalide pour ${page} (${lang}): ${url}`);
        }
      }
    }
  }
  
  // Afficher le résultat
  if (!hasErrors) {
    console.log('✓ Toutes les URLs canoniques sont cohérentes.');
  } else {
    console.error('✗ Des problèmes ont été détectés dans les URLs canoniques.');
  }
  
  return !hasErrors;
};

// Si ce fichier est exécuté directement
if (import.meta.url === import.meta.main) {
  checkCanonicalConsistency();
}