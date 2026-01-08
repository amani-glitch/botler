import React from 'react';

/**
 * Composant pour injecter des données structurées JSON-LD
 * @param {Object} props - Les propriétés du composant
 * @param {Object|Array} props.data - Les données à formater en JSON-LD
 */
const JsonLd = ({ data }) => {
  // Ne rien rendre si aucune donnée n'est fournie
  if (!data) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
};

export default JsonLd;