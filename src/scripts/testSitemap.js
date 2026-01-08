/**
 * Utilitaire pour tester l'accessibilité des URLs du sitemap
 * 
 * Cet outil vérifie que toutes les URLs listées dans le sitemap 
 * sont accessibles et retournent un code HTTP 200.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parseStringPromise } from 'xml2js';
import fetch from 'node-fetch';

// Obtenir le chemin du répertoire actuel
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Chemin vers le sitemap
const SITEMAP_PATH = path.join(__dirname, '../../public/sitemap.xml');

/**
 * Lit et parse le fichier sitemap.xml
 * @returns {Promise<Array>} Liste des URLs du sitemap
 */
async function getSitemapUrls() {
  try {
    const sitemapContent = fs.readFileSync(SITEMAP_PATH, 'utf8');
    const parsedXml = await parseStringPromise(sitemapContent);
    
    if (parsedXml && parsedXml.urlset && parsedXml.urlset.url) {
      return parsedXml.urlset.url.map(url => url.loc[0]);
    }
    
    return [];
  } catch (error) {
    console.error(`Erreur lors de la lecture du sitemap : ${error.message}`);
    return [];
  }
}

/**
 * Vérifie l'accessibilité d'une URL
 * @param {string} url - URL à vérifier
 * @returns {Promise<Object>} Résultat du test
 */
async function checkUrl(url) {
  try {
    const response = await fetch(url, { method: 'HEAD', timeout: 5000 });
    return {
      url,
      status: response.status,
      ok: response.ok
    };
  } catch (error) {
    return {
      url,
      status: 0,
      ok: false,
      error: error.message
    };
  }
}

/**
 * Teste toutes les URLs du sitemap
 */
async function testSitemapUrls() {
  console.log('Vérification de l\'accessibilité des URLs du sitemap...');
  
  const urls = await getSitemapUrls();
  
  if (urls.length === 0) {
    console.error('Aucune URL trouvée dans le sitemap.');
    return;
  }
  
  console.log(`${urls.length} URLs trouvées dans le sitemap.`);
  
  const results = await Promise.all(urls.map(url => checkUrl(url)));
  
  const successful = results.filter(result => result.ok);
  const failed = results.filter(result => !result.ok);
  
  console.log(`\nRésultats :`);
  console.log(`✓ ${successful.length} URLs accessibles`);
  
  if (failed.length > 0) {
    console.error(`✗ ${failed.length} URLs inaccessibles :`);
    failed.forEach(result => {
      console.error(`  - ${result.url} (${result.status || 'erreur'}: ${result.error || 'non accessible'})`);
    });
  } else {
    console.log('Toutes les URLs sont accessibles !');
  }
}

// Si ce fichier est exécuté directement
testSitemapUrls().catch(error => {
  console.error(`Erreur lors du test des URLs : ${error.message}`);
});