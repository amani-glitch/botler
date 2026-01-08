/**
 * Ce fichier a été modifié pour complètement désactiver tous les outils SEO,
 * même en mode développement, comme demandé par le client.
 */

const DevToolsLoader = () => {
  // Désormais, ce composant ne rend rien, peu importe l'environnement
  return null;
};

export default DevToolsLoader;