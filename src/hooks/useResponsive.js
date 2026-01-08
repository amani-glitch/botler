import { useState, useEffect } from 'react';

// Breakpoints Tailwind CSS (en px)
const breakpoints = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

/**
 * Hook pour gérer la responsivité
 * @returns {Object} Objet contenant les états pour chaque breakpoint
 */
export function useResponsive() {
  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    // Handler pour mettre à jour les dimensions
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    // Ajouter l'event listener
    window.addEventListener('resize', handleResize);
    
    // Appel initial pour définir l'état
    handleResize();
    
    // Nettoyage
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Calculer les différents breakpoints
  return {
    isMobile: windowSize.width < breakpoints.md,
    isTablet: windowSize.width >= breakpoints.md && windowSize.width < breakpoints.lg,
    isDesktop: windowSize.width >= breakpoints.lg,
    isXs: windowSize.width < breakpoints.sm,
    isSm: windowSize.width >= breakpoints.sm && windowSize.width < breakpoints.md,
    isMd: windowSize.width >= breakpoints.md && windowSize.width < breakpoints.lg,
    isLg: windowSize.width >= breakpoints.lg && windowSize.width < breakpoints.xl,
    isXl: windowSize.width >= breakpoints.xl && windowSize.width < breakpoints['2xl'],
    is2Xl: windowSize.width >= breakpoints['2xl'],
    windowWidth: windowSize.width,
    windowHeight: windowSize.height,
    breakpoints
  };
}

export default useResponsive;