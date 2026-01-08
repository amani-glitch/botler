// seoUtils.js - Utilitaires pour la gestion du SEO avec react-helmet-async
export const getPageMetadata = (page, language = 'fr') => {
  const metadata = {
    home: {
      fr: {
        title: 'Botler360 - Votre transformation digitale en quelques jours',
        description: 'Sites web, chatbots, applications mobiles, contenus audio et vidéos 360° créés avec l\'IA et livrés en quelques jours.',
        canonicalPath: '/',
        keywords: 'fournisseur de chatbots, créateur de sites web, applications mobiles, vidéos 360°, musique IA, Botler360'
      },
      en: {
        title: 'Botler360 - Your digital transformation in days',
        description: 'Websites, chatbots, mobile apps, audio content, and 360° video crafted with AI and delivered in just a few days.',
        canonicalPath: '/',
        keywords: 'chatbot provider, website provider, mobile application provider, 360 video, ai music, Botler360'
      }
    },
    chatbots: {
      fr: {
        title: 'Découvrir nos chatbots',
        description: 'Découvrez nos chatbots sur mesure pour accueillir, conseiller et convertir vos visiteurs 24h/24 avec une IA guidée par l\'humain.',
        canonicalPath: '/chatbots',
        keywords: 'chatbot provider, assistant conversationnel, Botler360 chatbot'
      },
      en: {
        title: 'Discover Our Chatbots',
        description: 'Explore bespoke chatbots that welcome, guide, and convert visitors 24/7 with human-supported AI.',
        canonicalPath: '/chatbots',
        keywords: 'chatbot provider, conversational AI, Botler360 chatbots'
      }
    },
    contact: {
      fr: {
        title: 'Contact — Botler 360 | Nous Contacter',
        description: 'Contactez l\'équipe Botler 360 pour discuter de votre projet digital, obtenir un devis ou demander des informations sur nos solutions.',
        canonicalPath: '/contact'
      },
      en: {
        title: 'Contact — Botler 360 | Get in Touch',
        description: 'Contact the Botler 360 team to discuss your digital project, get a quote, or request information about our solutions.',
        canonicalPath: '/contact'
      }
    },
    solutions: {
      fr: {
        title: 'Solutions — Botler 360 | Nos services d\'IA',
        description: 'Découvrez nos solutions d\'IA pour votre entreprise : chatbots intelligents, assistants personnalisés et intégration d\'IA dans votre site web.',
        canonicalPath: '/websites',
        keywords: 'solutions digitales, sites web, applications mobiles, vidéos 360°, musique IA, Botler360'
      },
      en: {
        title: 'Solutions — Botler 360 | Our AI Services',
        description: 'Discover our AI solutions for your business: intelligent chatbots, customized assistants, and AI integration for your website.',
        canonicalPath: '/websites',
        keywords: 'digital solutions, websites, mobile apps, 360 video, AI music, Botler360'
      }
    },
    audit: {
      fr: {
        title: 'Audit site web gratuit - Botler 360',
        description: 'Analysez votre site en temps reel: Lighthouse mobile et desktop, SEO on-page, securite et recommandations IA sans API payante.',
        canonicalPath: '/audit-site-web'
      },
      en: {
        title: 'Free website audit - Botler 360',
        description: 'Run a real-time audit with Lighthouse, on-page SEO parsing, security checks and OpenAI recommendations without paid APIs.',
        canonicalPath: '/audit-site-web'
      }
    },
    restaurants: {
      fr: {
        title: 'Solutions pour Restaurants — Botler 360',
        description: 'Solutions d\'IA spécialement conçues pour les restaurants : réservation, menu interactif, et service client automatisé.',
        canonicalPath: '/restaurants'
      },
      en: {
        title: 'Restaurant Solutions — Botler 360',
        description: 'AI solutions specially designed for restaurants: booking, interactive menu, and automated customer service.',
        canonicalPath: '/restaurants'
      }
    },
    tourisme: {
      fr: {
        title: 'Solutions pour le Tourisme — Botler 360',
        description: 'Technologies d\'IA dédiées au secteur du tourisme : guides virtuels, recommandations personnalisées et assistance voyageur.',
        canonicalPath: '/tourisme'
      },
      en: {
        title: 'Tourism Solutions — Botler 360',
        description: 'AI technologies dedicated to the tourism sector: virtual guides, personalized recommendations, and traveler assistance.',
        canonicalPath: '/tourism'
      }
    },
    'mentions-legales': {
      fr: {
        title: 'Mentions légales — Botler 360',
        description: 'Découvrez les informations légales du site Botler 360 : éditeur, hébergement, propriété intellectuelle et politique de données personnelles.',
        canonicalPath: '/mentions-legales'
      },
      en: {
        title: 'Legal Notice — Botler 360',
        description: 'Read the legal notice for Botler 360: publisher, hosting, intellectual property and data protection details.',
        canonicalPath: '/mentions-legales'
      }
    },
    'politique-cookies': {
      fr: {
        title: 'Politique de cookies — Botler 360',
        description: 'Découvrez comment Botler 360 utilise les cookies, comment gérer votre consentement via Tarteaucitron et paramétrer vos préférences.',
        canonicalPath: '/politique-cookies'
      },
      en: {
        title: 'Cookie Policy — Botler 360',
        description: 'Learn how Botler 360 uses cookies, manages consent through Tarteaucitron, and how you can adjust your preferences at any time.',
        canonicalPath: '/politique-cookies'
      }
    },
    'politique-confidentialite': {
      fr: {
        title: 'Politique de confidentialité — Botler 360',
        description: 'Découvrez comment Botler 360 collecte, utilise et protège vos données personnelles conformément au RGPD et au UK GDPR.',
        canonicalPath: '/politique-confidentialite'
      },
      en: {
        title: 'Privacy Policy — Botler 360',
        description: 'Learn how Botler 360 collects, uses, and protects your personal data in compliance with EU GDPR and UK GDPR requirements.',
        canonicalPath: '/politique-confidentialite'
      }
    },
    // Ajoutez d'autres pages au besoin
  };

  // Retourne les métadonnées pour la page et la langue spécifiées, ou un objet par défaut
  return metadata[page]?.[language] || {
    title: 'Botler 360',
    description: 'Solutions d\'intelligence artificielle pour votre entreprise',
    canonicalPath: '/'
  };
};

// Fonction pour construire l'URL canonique complète
export const buildCanonicalUrl = (path, baseUrl = 'https://www.botler360.com') => {
  // Assurez-vous que le chemin commence par un slash et qu'il n'y a pas de double slash
  const formattedPath = path.startsWith('/') ? path : `/${path}`;
  const formattedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  
  // Standardise le chemin pour qu'il n'y ait pas de slash final sauf pour la page d'accueil
  let finalPath = formattedPath;
  if (finalPath !== '/' && finalPath.endsWith('/')) {
    finalPath = finalPath.slice(0, -1);
  }

  // Nettoie les paramètres inutiles qui pourraient être présents
  if (finalPath.includes('?')) {
    const url = new URL(`${formattedBase}${finalPath}`);
    url.searchParams.delete('ref');
    url.searchParams.delete('utm_source');
    url.searchParams.delete('utm_medium');
    url.searchParams.delete('utm_campaign');
    
    // Si après nettoyage il n'y a plus de paramètres, retourne l'URL sans ?
    if (url.search === '?' || url.search === '') {
      return url.origin + url.pathname;
    }
    
    return url.toString();
  }
  
  return `${formattedBase}${finalPath}`;
};
