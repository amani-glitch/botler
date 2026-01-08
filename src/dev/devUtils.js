/**
 * Utilitaires pour la détection de l'environnement de développement
 */

/**
 * Vérifie si l'application est en mode développement
 * 
 * Cette fonction utilise plusieurs stratégies pour détecter
 * l'environnement de développement, afin d'être aussi fiable
 * que possible.
 * 
 * @returns {boolean} true si en mode développement, false sinon
 */
export const isDevelopmentMode = () => {
  // Stratégie 1: Variable d'environnement NODE_ENV de Vite/React
  if (process.env.NODE_ENV === 'development') {
    return true;
  }

  // Stratégie 2: Vérifier l'URL du site
  const url = window.location.hostname;
  if (
    url === 'localhost' || 
    url === '127.0.0.1' || 
    url.startsWith('192.168.') ||
    url.includes('.local')
  ) {
    return true;
  }

  // Stratégie 3: Vérifier le port (les ports de développement sont souvent > 3000)
  const port = parseInt(window.location.port, 10);
  if (port >= 3000 && port < 10000) {
    return true;
  }

  // Par défaut, considérer que nous sommes en production
  return false;
};

/**
 * Consigne un message uniquement en mode développement
 * @param {string} message - Message à consigner
 */
export const devLog = (message) => {
  if (isDevelopmentMode()) {
    console.log(`[DEV] ${message}`);
  }
};