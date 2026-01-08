/**
 * Utilitaire pour générer un sitemap.xml dynamiquement
 * 
 * Ce script permet de générer un sitemap.xml à partir des routes de l'application
 * et des données SEO, assurant la cohérence entre les URLs du sitemap et les URLs canoniques.
 * 
 * Usage: Vous pouvez l'exécuter comme script de build pour générer le sitemap.xml
 * avant le déploiement.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Obtenir le chemin du répertoire actuel
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration de base
const BASE_URL = 'https://www.botler360.com';
const OUTPUT_PATH = path.join(__dirname, '../../public/sitemap.xml');

// Définition des routes et leur importance relative
const routes = [
  // Pages principales
  { path: '/', changefreq: 'weekly', priority: '1.0', languages: ['fr', 'en'] },
  { path: '/contact', changefreq: 'monthly', priority: '0.8', languages: ['fr', 'en'] },
  { path: '/websites', changefreq: 'monthly', priority: '0.9', languages: ['fr', 'en'] },
  { path: '/audit-site-web', changefreq: 'weekly', priority: '0.8', languages: ['fr', 'en'] },
  { path: '/demo', changefreq: 'weekly', priority: '0.8', languages: ['fr', 'en'] },
  { path: '/plan-du-site', changefreq: 'monthly', priority: '0.5', languages: ['fr'] },
  { path: '/sitemap-page', changefreq: 'monthly', priority: '0.5', languages: ['en'] },
  
  // Pages sectorielles
  { path: '/restaurants', changefreq: 'monthly', priority: '0.7', languages: ['fr', 'en'] },
  { path: '/tourisme', changefreq: 'monthly', priority: '0.7', languages: ['fr'] },
  { path: '/tourism', changefreq: 'monthly', priority: '0.7', languages: ['en'] },
  { path: '/viticulture', changefreq: 'monthly', priority: '0.7', languages: ['fr', 'en'] },
  { path: '/boulangerie', changefreq: 'monthly', priority: '0.7', languages: ['fr'] },
  { path: '/bakery', changefreq: 'monthly', priority: '0.7', languages: ['en'] },
  { path: '/immobilier', changefreq: 'monthly', priority: '0.7', languages: ['fr'] },
  { path: '/real-estate', changefreq: 'monthly', priority: '0.7', languages: ['en'] },
  { path: '/hebergements', changefreq: 'monthly', priority: '0.7', languages: ['fr'] },
  { path: '/accommodation', changefreq: 'monthly', priority: '0.7', languages: ['en'] },
  
  // Sous-sections de Solutions
  { path: '/solutions/chatbots', changefreq: 'monthly', priority: '0.6', languages: ['fr', 'en'] },
  { path: '/solutions/ia-personnalisee', changefreq: 'monthly', priority: '0.6', languages: ['fr'] },
  { path: '/solutions/custom-ai', changefreq: 'monthly', priority: '0.6', languages: ['en'] },
  { path: '/solutions/integration', changefreq: 'monthly', priority: '0.6', languages: ['fr', 'en'] },
  
  // Pages légales et informatives
  { path: '/a-propos', changefreq: 'monthly', priority: '0.5', languages: ['fr'] },
  { path: '/about', changefreq: 'monthly', priority: '0.5', languages: ['en'] },
  { path: '/mentions-legales', changefreq: 'yearly', priority: '0.3', languages: ['fr'] },
  { path: '/politique-cookies', changefreq: 'yearly', priority: '0.3', languages: ['fr', 'en'] },
  { path: '/politique-confidentialite', changefreq: 'yearly', priority: '0.3', languages: ['fr', 'en'] },
  { path: '/legal', changefreq: 'yearly', priority: '0.3', languages: ['en'] },
  { path: '/privacy', changefreq: 'yearly', priority: '0.3', languages: ['en'] },
  { path: '/faq', changefreq: 'monthly', priority: '0.5', languages: ['fr', 'en'] },
  
  // Pages de blog (exemples)
  { path: '/blog', changefreq: 'weekly', priority: '0.7', languages: ['fr', 'en'] },
  { path: '/blog/intelligence-artificielle-restauration', changefreq: 'monthly', priority: '0.6', languages: ['fr'] },
  { path: '/blog/ai-restaurant-industry', changefreq: 'monthly', priority: '0.6', languages: ['en'] },
  { path: '/blog/chatbots-tourisme', changefreq: 'monthly', priority: '0.6', languages: ['fr'] },
  { path: '/blog/chatbots-tourism', changefreq: 'monthly', priority: '0.6', languages: ['en'] },
  
  // Pages d'études de cas
  { path: '/etudes-de-cas', changefreq: 'monthly', priority: '0.7', languages: ['fr'] },
  { path: '/case-studies', changefreq: 'monthly', priority: '0.7', languages: ['en'] },
  { path: '/etudes-de-cas/restaurant-le-gourmet', changefreq: 'monthly', priority: '0.6', languages: ['fr'] },
  { path: '/case-studies/le-gourmet-restaurant', changefreq: 'monthly', priority: '0.6', languages: ['en'] },
  
  // Ressources et documentation
  { path: '/ressources', changefreq: 'monthly', priority: '0.6', languages: ['fr'] },
  { path: '/resources', changefreq: 'monthly', priority: '0.6', languages: ['en'] },
  { path: '/documentation', changefreq: 'monthly', priority: '0.6', languages: ['fr', 'en'] },
];

/**
 * Normalise une URL pour le sitemap
 * @param {string} path - Chemin relatif
 * @returns {string} - URL absolue et normalisée
 */
function normalizeUrl(path) {
  // Assure que le chemin commence par un slash
  const normPath = path.startsWith('/') ? path : `/${path}`;
  
  // Pour la cohérence, on retire les slashs finaux sauf pour la page d'accueil
  const cleanPath = normPath === '/' ? normPath : normPath.endsWith('/') ? normPath.slice(0, -1) : normPath;
  
  return `${BASE_URL}${cleanPath}`;
}

/**
 * Génère le contenu du sitemap.xml avec support de hreflang pour les versions localisées
 * @returns {string} Contenu du fichier sitemap.xml
 */
function generateSitemapContent() {
  const today = new Date().toISOString().split('T')[0];
  
  let content = '<?xml version="1.0" encoding="UTF-8"?>\n';
  content += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n';
  content += '        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
  
  for (const route of routes) {
    // Génère une entrée pour chaque page
    content += '  <url>\n';
    content += `    <loc>${normalizeUrl(route.path)}</loc>\n`;
    content += `    <lastmod>${today}</lastmod>\n`;
    content += `    <changefreq>${route.changefreq}</changefreq>\n`;
    content += `    <priority>${route.priority}</priority>\n`;
    
    // Ajoute les références hreflang pour chaque langue disponible
    if (route.languages && route.languages.length > 0) {
      // Références linguistiques alternatives
      for (const lang of route.languages) {
        // Pour la page d'accueil, l'URL est la même pour toutes les langues
        // Pour les autres pages, nous pouvons avoir des URLs spécifiques à la langue
        content += `    <xhtml:link rel="alternate" hreflang="${lang}" href="${normalizeUrl(route.path)}" />\n`;
      }
      
      // Ajoute une balise hreflang="x-default" pour indiquer la version par défaut
      if (route.languages.includes('fr')) {
        content += `    <xhtml:link rel="alternate" hreflang="x-default" href="${normalizeUrl(route.path)}" />\n`;
      } else if (route.languages.length > 0) {
        content += `    <xhtml:link rel="alternate" hreflang="x-default" href="${normalizeUrl(route.path)}" />\n`;
      }
    }
    
    content += '  </url>\n';
  }
  
  content += '</urlset>';
  return content;
}

/**
 * Écrit le sitemap dans un fichier
 */
function writeSitemap() {
  const content = generateSitemapContent();
  
  try {
    fs.writeFileSync(OUTPUT_PATH, content, 'utf8');
    console.log(`Sitemap généré avec succès : ${OUTPUT_PATH}`);
  } catch (error) {
    console.error(`Erreur lors de la génération du sitemap : ${error.message}`);
  }
}

// Exécution de la génération du sitemap
writeSitemap();

// Export pour l'utilisation comme module si nécessaire
export { generateSitemapContent, writeSitemap };
