import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';

/**
 * Composant SEO réutilisable pour toutes les pages
 * @param {Object} props - Les propriétés du composant
 * @param {string} props.page - L'identifiant de la page (ex: 'home', 'contact')
 * @param {Object} props.customMeta - Métadonnées personnalisées pour remplacer les valeurs par défaut
 */
const SEO = ({ page, customMeta = {} }) => {
  const { language } = useLanguage();
  
  // Récupérer les métadonnées par défaut et les fusionner avec les personnalisées
  const defaultMeta = getPageMetadata(page, language);
  const meta = { ...defaultMeta, ...customMeta };
  const canonicalUrl = buildCanonicalUrl(meta.canonicalPath);
  const appendLangParam = (url, lang) => {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('lang', lang);
      return parsed.toString();
    } catch (error) {
      return url;
    }
  };
  const alternateUrls = {
    fr: appendLangParam(canonicalUrl, 'fr'),
    en: appendLangParam(canonicalUrl, 'en'),
    xDefault: canonicalUrl
  };
  
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={canonicalUrl} />
      <link rel="alternate" hrefLang="fr-FR" href={alternateUrls.fr} />
      <link rel="alternate" hrefLang="en-GB" href={alternateUrls.en} />
      <link rel="alternate" hrefLang="x-default" href={alternateUrls.xDefault} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={canonicalUrl} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={meta.title} />
      <meta name="twitter:description" content={meta.description} />
      
      {/* Métadonnées personnalisées supplémentaires */}
      {meta.keywords && <meta name="keywords" content={meta.keywords} />}
    </Helmet>
  );
};

export default SEO;