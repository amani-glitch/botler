/**
 * Utilitaire de configuration des outils de développement
 * 
 * Ce fichier fournit des fonctions pour gérer les outils de développement,
 * y compris leur activation/désactivation et la lecture de la configuration
 */

import { isDevelopmentMode } from './devUtils';

// État par défaut si le fichier de configuration ne peut pas être chargé
const DEFAULT_CONFIG = {
  devToolsEnabled: import.meta.env.VITE_DEV_TOOLS_ENABLED === 'true',
  enabledTools: []
};

let cachedConfig = null;

/**
 * Charge la configuration des outils de développement
 * @returns {Object} Configuration des outils de développement
 */
export const loadDevConfig = () => {
  // Si nous avons déjà chargé la configuration, retourner la version en cache
  if (cachedConfig) return cachedConfig;
  
  try {
    // Essayer de charger le fichier de configuration
    const config = require('./devConfig.json');
    
    // Fusionner avec les variables d'environnement
    if (import.meta.env.VITE_DEV_TOOLS_ENABLED !== undefined) {
      config.devToolsEnabled = import.meta.env.VITE_DEV_TOOLS_ENABLED === 'true';
    }
    
    cachedConfig = config;
    return config;
  } catch (error) {
    console.warn('Impossible de charger la configuration des outils de développement:', error);
    return DEFAULT_CONFIG;
  }
};

/**
 * Vérifie si les outils de développement sont activés
 * @returns {boolean} True si les outils sont activés ET en mode développement
 */
export const isDevToolsEnabled = () => {
  // Les outils ne sont jamais activés en production
  if (!isDevelopmentMode()) return false;
  
  const config = loadDevConfig();
  return config.devToolsEnabled === true;
};

/**
 * Vérifie si un outil spécifique est activé
 * @param {string} toolName - Nom de l'outil à vérifier
 * @returns {boolean} True si l'outil est activé
 */
export const isToolEnabled = (toolName) => {
  // Les outils ne sont jamais activés en production
  if (!isDevelopmentMode()) return false;
  
  // Si les outils de dev ne sont pas activés, aucun outil n'est activé
  if (!isDevToolsEnabled()) return false;
  
  const config = loadDevConfig();
  return Array.isArray(config.enabledTools) && config.enabledTools.includes(toolName);
};

/**
 * Active/désactive tous les outils de développement
 * Cette fonction ne fait rien en production
 * @param {boolean} enabled - True pour activer, false pour désactiver
 */
export const setDevToolsEnabled = (enabled) => {
  if (!isDevelopmentMode()) return;
  
  try {
    const config = loadDevConfig();
    config.devToolsEnabled = !!enabled;
    
    // En développement, nous simulons un enregistrement
    // Dans une implémentation réelle, cela écrirait dans le fichier
    console.log(`Outils de développement ${enabled ? 'activés' : 'désactivés'}`);
    cachedConfig = config;
  } catch (error) {
    console.error("Erreur lors de l'activation/désactivation des outils de développement:", error);
  }
};

/**
 * Active ou désactive un outil spécifique
 * @param {string} toolName - Nom de l'outil à activer/désactiver
 * @param {boolean} enabled - True pour activer, false pour désactiver
 */
export const setToolEnabled = (toolName, enabled) => {
  if (!isDevelopmentMode()) return;
  
  try {
    const config = loadDevConfig();
    
    if (!Array.isArray(config.enabledTools)) {
      config.enabledTools = [];
    }
    
    if (enabled && !config.enabledTools.includes(toolName)) {
      config.enabledTools.push(toolName);
    } else if (!enabled) {
      config.enabledTools = config.enabledTools.filter(tool => tool !== toolName);
    }
    
    console.log(`Outil ${toolName} ${enabled ? 'activé' : 'désactivé'}`);
    cachedConfig = config;
  } catch (error) {
    console.error(`Erreur lors de l'activation/désactivation de l'outil ${toolName}:`, error);
  }
};