import React from 'react';

/**
 * Ce fichier est uniquement utilisé en mode développement.
 * Il permet d'inclure les outils de développement manuellement,
 * ce qui évite les problèmes de détection d'environnement.
 */

const DevTools = () => {
  // Nous importons ces composants dynamiquement pour éviter leur inclusion en production
  const DevJsonLdTester = React.lazy(() => import('../components/dev/DevJsonLdTester'));

  return (
    <React.Suspense fallback={<div>Chargement des outils de développement...</div>}>
      <DevJsonLdTester />
    </React.Suspense>
  );
};

export default DevTools;