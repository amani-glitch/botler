import React from 'react';

/**
 * Composant conteneur responsive
 * @param {Object} props - Les propriétés du composant
 * @param {React.ReactNode} props.children - Contenu du conteneur
 * @param {string} props.className - Classes CSS supplémentaires
 * @param {string} props.as - Élément HTML à utiliser (div par défaut)
 * @param {string} props.maxWidth - Taille maximale (xs, sm, md, lg, xl, 2xl, full)
 */
const ResponsiveContainer = ({ 
  children, 
  className = "", 
  as = "div",
  maxWidth = "xl"
}) => {
  const Tag = as;
  
  const maxWidthClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
    full: 'max-w-full',
  };
  
  const containerClasses = `w-full px-4 sm:px-6 md:px-8 mx-auto ${maxWidthClasses[maxWidth] || 'max-w-7xl'} ${className}`;

  return (
    <Tag className={containerClasses}>
      {children}
    </Tag>
  );
};

export default ResponsiveContainer;