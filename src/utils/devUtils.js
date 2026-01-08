// Fichier pour contrôler les outils de développement
// Les fonctionnalités de développement seront désactivées en production

/**
 * Vérifie si l'application est en mode développement
 * @returns {boolean} True si en développement, false sinon
 */
export const isDevelopmentMode = () => {
  // Vérifier la variable d'environnement explicite (priorité la plus élevée)
  if (
    typeof import.meta !== 'undefined' && 
    import.meta.env && 
    import.meta.env.VITE_SHOW_DEV_TOOLS === 'true'
  ) {
    return true;
  }
  
  // Vérifier si import.meta.env.DEV existe (Vite)
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV) {
    return true;
  }
  
  // Vérifier si process.env.NODE_ENV existe (Create React App, Next.js)
  if (typeof process !== 'undefined' && process.env && process.env.NODE_ENV === 'development') {
    return true;
  }
  
  // Vérifier l'URL pour localhost ou 127.0.0.1
  if (typeof window !== 'undefined') {
    const isLocalhost = window.location.hostname === 'localhost' || 
                      window.location.hostname === '127.0.0.1' ||
                      window.location.hostname.includes('.local');
    
    // Même sur localhost, on vérifie explicitement que ce n'est pas une build de production
    if (isLocalhost) {
      // Si une variable explicite existe pour désactiver les outils de dev, on la respecte
      if (
        typeof import.meta !== 'undefined' && 
        import.meta.env && 
        import.meta.env.VITE_ENV === 'production'
      ) {
        return false;
      }
      return true;
    }
  }
  
  // Par défaut, on désactive en production
  return false;
};

/**
 * Liste des outils de développement à charger uniquement en développement
 */
export const devTools = {
  // Ajouter ici d'autres outils de développement au besoin
  SEO_TESTER: 'SEO_TESTER',
};