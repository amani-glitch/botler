import React from 'react';

/**
 * Composant image responsive
 * @param {Object} props - Les propriétés du composant
 * @param {string} props.src - URL de l'image
 * @param {string} props.alt - Texte alternatif
 * @param {string} props.className - Classes CSS supplémentaires
 * @param {Object} props.sizes - Tailles d'images pour différents breakpoints
 * @param {boolean} props.lazy - Activer le chargement paresseux (lazy loading)
 */
const ResponsiveImage = ({
  src,
  alt,
  className = "",
  sizes = "100vw",
  lazy = true,
  ...props
}) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`w-full h-auto ${className}`}
      sizes={sizes}
      loading={lazy ? "lazy" : "eager"}
      {...props}
    />
  );
};

export default ResponsiveImage;