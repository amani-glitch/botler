/**
 * Utilitaires pour la gestion des médias queries en CSS
 */

// Breakpoints Tailwind CSS (en px)
export const breakpoints = {
  xs: 320,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

// Media queries pour un usage dans les composants styled-components ou emotion
export const mediaQueries = {
  xs: `@media (min-width: ${breakpoints.xs}px)`,
  sm: `@media (min-width: ${breakpoints.sm}px)`,
  md: `@media (min-width: ${breakpoints.md}px)`,
  lg: `@media (min-width: ${breakpoints.lg}px)`,
  xl: `@media (min-width: ${breakpoints.xl}px)`,
  '2xl': `@media (min-width: ${breakpoints['2xl']}px)`,
  
  // Media queries pour les tailles maximum
  xsDown: `@media (max-width: ${breakpoints.xs - 1}px)`,
  smDown: `@media (max-width: ${breakpoints.sm - 1}px)`,
  mdDown: `@media (max-width: ${breakpoints.md - 1}px)`,
  lgDown: `@media (max-width: ${breakpoints.lg - 1}px)`,
  xlDown: `@media (max-width: ${breakpoints.xl - 1}px)`,
  '2xlDown': `@media (max-width: ${breakpoints['2xl'] - 1}px)`,
  
  // Media queries pour les orientations
  portrait: `@media (orientation: portrait)`,
  landscape: `@media (orientation: landscape)`,
  
  // Autres media queries utiles
  dark: `@media (prefers-color-scheme: dark)`,
  light: `@media (prefers-color-scheme: light)`,
  motion: `@media (prefers-reduced-motion: no-preference)`,
  noMotion: `@media (prefers-reduced-motion: reduce)`,
};

// Fonction utilitaire pour les préférences de contraste
export const prefersDarkMode = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

// Fonction utilitaire pour les préférences de réduction de mouvement
export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Fonction utilitaire pour détecter l'orientation
export const isPortrait = () => {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(orientation: portrait)').matches;
};