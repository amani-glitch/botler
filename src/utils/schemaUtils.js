/**
 * Utilitaires pour générer des données structurées JSON-LD
 */

/**
 * Génère des données structurées pour une organisation
 * @param {Object} params - Les paramètres de l'organisation
 * @returns {Object} - Données structurées pour une organisation
 */
export const generateOrganizationSchema = ({
  name = 'Botler 360',
  url = 'https://www.botler360.com',
  logo = 'https://www.botler360.com/BG.png',
  description = 'Botler 360 offre des solutions d\'intelligence artificielle personnalisées pour les entreprises.',
  socialProfiles = {
    facebook: 'https://facebook.com/botler360',
    instagram: 'https://www.instagram.com/botler360?igsh=MWV4eGxqdjVnMjZkeQ==',
    linkedin: 'https://linkedin.com/company/botler360',
    twitter: 'https://twitter.com/botler360'
  },
  contactPoint = {
    telephone: '+33123456789',
    contactType: 'customer service',
    availableLanguage: ['fr', 'en']
  }
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name,
    url,
    logo,
    description,
    sameAs: Object.values(socialProfiles).filter(Boolean),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: contactPoint.telephone,
      contactType: contactPoint.contactType,
      availableLanguage: contactPoint.availableLanguage
    }
  };
};

/**
 * Génère des données structurées pour un site web
 * @param {Object} params - Les paramètres du site web
 * @returns {Object} - Données structurées pour un site web
 */
export const generateWebsiteSchema = ({
  name = 'Botler 360',
  url = 'https://www.botler360.com',
  description = 'Botler 360 offre des solutions d\'intelligence artificielle personnalisées pour les entreprises.',
  searchUrl = 'https://www.botler360.com/recherche?q={search_term_string}'
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url,
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: searchUrl
      },
      'query-input': 'required name=search_term_string'
    }
  };
};

/**
 * Génère des données structurées pour un service
 * @param {Object} params - Les paramètres du service
 * @returns {Object} - Données structurées pour un service
 */
export const generateServiceSchema = ({
  name,
  url,
  description,
  provider = 'Botler 360',
  image,
  offers = {
    price: '0',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock'
  },
  aggregateRating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    url,
    description,
    provider: {
      '@type': 'Organization',
      name: provider
    }
  };

  // Ajout de l'image si fournie
  if (image) {
    schema.image = image;
  }

  // Ajout de l'offre si fournie
  if (offers) {
    schema.offers = {
      '@type': 'Offer',
      price: offers.price,
      priceCurrency: offers.priceCurrency,
      availability: offers.availability
    };
  }

  // Ajout de la note moyenne si fournie
  if (aggregateRating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: aggregateRating.ratingValue,
      reviewCount: aggregateRating.reviewCount
    };
  }

  return schema;
};

/**
 * Génère des données structurées pour une FAQ
 * @param {Object} params - Les paramètres de la FAQ
 * @returns {Object} - Données structurées pour une FAQ
 */
export const generateFAQSchema = ({ questions = [] }) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer
      }
    }))
  };
};

/**
 * Génère des données structurées pour une page de contact
 * @param {Object} params - Les paramètres de la page de contact
 * @returns {Object} - Données structurées pour une page de contact
 */
export const generateContactPageSchema = ({
  name = 'Contact Botler 360',
  description = 'Contactez l\'équipe Botler 360 pour discuter de votre projet digital.',
  url = 'https://www.botler360.com/contact',
  email = 'contact@botler360.com',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Paris',
    postalCode: '75001',
    addressCountry: 'FR'
  }
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name,
    description,
    url,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone,
      email,
      contactType: 'customer service'
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    }
  };
};

/**
 * Génère des données structurées pour une offre touristique
 * @param {Object} params - Les paramètres de l'offre touristique
 * @returns {Object} - Données structurées pour TouristTrip
 */
export const generateTouristTripSchema = ({
  name = 'Guide Touristique Virtuel',
  description = 'Assistance touristique intelligente pour une expérience visiteur optimisée.',
  url = 'https://www.botler360.com/tourisme',
  image = 'https://www.botler360.com/tourisme.jpg',
  touristType = 'Exploration de la ville',
  availabilityStarts = '2025-01-01',
  availabilityEnds = '2026-12-31',
  location = {
    name: 'France',
    address: {
      addressCountry: 'FR'
    }
  },
  offers = {
    price: '0',
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock'
  }
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name,
    description,
    url,
    image,
    touristType,
    availabilityStarts,
    availabilityEnds,
    location: {
      '@type': 'Place',
      name: location.name,
      address: {
        '@type': 'PostalAddress',
        addressCountry: location.address.addressCountry
      }
    },
    offers: {
      '@type': 'Offer',
      price: offers.price,
      priceCurrency: offers.priceCurrency,
      availability: offers.availability
    }
  };
};

/**
 * Génère des données structurées pour un hébergement
 * @param {Object} params - Les paramètres de l'hébergement
 * @returns {Object} - Données structurées pour LodgingBusiness
 */
export const generateLodgingSchema = ({
  name = 'Solution Hébergement Botler 360',
  description = 'Solution d\'IA pour le secteur de l\'hébergement touristique',
  url = 'https://www.botler360.com/hebergements',
  image = 'https://www.botler360.com/hebergement.jpg',
  priceRange = '€€',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Paris',
    postalCode: '75001',
    addressCountry: 'FR'
  },
  amenities = ['Chatbot 24/7', 'Réponses automatisées', 'Multilingue'],
  rating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name,
    description,
    url,
    image,
    priceRange,
    telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    },
    amenityFeature: amenities.map(amenity => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity
    }))
  };

  // Ajout de la note si fournie
  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.value,
      reviewCount: rating.count
    };
  }

  return schema;
};

/**
 * Génère des données structurées pour une boulangerie
 * @param {Object} params - Les paramètres de la boulangerie
 * @returns {Object} - Données structurées pour Bakery
 */
export const generateBakerySchema = ({
  name = 'Solution Boulangerie Botler 360',
  description = 'Solution d\'IA pour moderniser et optimiser les services de boulangerie',
  url = 'https://www.botler360.com/boulangerie',
  image = 'https://www.botler360.com/boulangerie.jpg',
  priceRange = '€',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Paris',
    postalCode: '75001',
    addressCountry: 'FR'
  },
  openingHours = ['Mo-Fr 08:00-19:00', 'Sa 08:00-17:00'],
  rating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name,
    description,
    url,
    image,
    priceRange,
    telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    },
    openingHours
  };

  // Ajout de la note si fournie
  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.value,
      reviewCount: rating.count
    };
  }

  return schema;
};

/**
 * Génère des données structurées pour une entreprise viticole
 * @param {Object} params - Les paramètres de l'entreprise viticole
 * @returns {Object} - Données structurées pour Winery
 */
export const generateWinerySchema = ({
  name = 'Solution Viticulture Botler 360',
  description = 'Solution d\'IA pour le secteur viticole et œnotouristique',
  url = 'https://www.botler360.com/viticulture',
  image = 'https://www.botler360.com/viticulture.jpg',
  priceRange = '€€€',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Bordeaux',
    postalCode: '33000',
    addressCountry: 'FR'
  },
  openingHours = ['Mo-Sa 10:00-18:00'],
  rating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Winery',
    name,
    description,
    url,
    image,
    priceRange,
    telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    },
    openingHours
  };

  // Ajout de la note si fournie
  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.value,
      reviewCount: rating.count
    };
  }

  return schema;
};

/**
 * Génère des données structurées pour une agence immobilière
 * @param {Object} params - Les paramètres de l'agence immobilière
 * @returns {Object} - Données structurées pour RealEstateAgency
 */
export const generateRealEstateSchema = ({
  name = 'Solution Immobilier Botler 360',
  description = 'Solution d\'IA pour le secteur immobilier améliorant l\'expérience client et la gestion des biens',
  url = 'https://www.botler360.com/immobilier',
  image = 'https://www.botler360.com/immobilier.jpg',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Paris',
    postalCode: '75001',
    addressCountry: 'FR'
  },
  openingHours = ['Mo-Fr 09:00-18:00'],
  rating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name,
    description,
    url,
    image,
    telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    },
    openingHours
  };

  // Ajout de la note si fournie
  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.value,
      reviewCount: rating.count
    };
  }

  return schema;
};

/**
 * Génère des données structurées pour un restaurant
 * @param {Object} params - Les paramètres du restaurant
 * @returns {Object} - Données structurées pour Restaurant
 */
export const generateRestaurantSchema = ({
  name = 'Solution Restaurant Botler 360',
  description = 'Solution d\'IA pour améliorer l\'expérience client et la gestion des restaurants',
  url = 'https://www.botler360.com/restaurants',
  image = 'https://www.botler360.com/restaurant.jpg',
  priceRange = '€€',
  telephone = '+33123456789',
  address = {
    streetAddress: '123 rue de l\'Innovation',
    addressLocality: 'Paris',
    postalCode: '75001',
    addressCountry: 'FR'
  },
  servesCuisine = ['Française', 'Internationale'],
  menu = 'https://www.botler360.com/restaurants/menu',
  rating = null
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name,
    description,
    url,
    image,
    priceRange,
    telephone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.streetAddress,
      addressLocality: address.addressLocality,
      postalCode: address.postalCode,
      addressCountry: address.addressCountry
    },
    servesCuisine,
    menu
  };

  // Ajout de la note si fournie
  if (rating) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: rating.value,
      reviewCount: rating.count
    };
  }

  return schema;
};

/**
 * Génère un catalogue d'offres couvrant plusieurs services
 * @param {Object} params - Les paramètres du catalogue
 * @param {Array} params.services - Liste des services proposés
 * @returns {Object} - Données structurées pour OfferCatalog
 */
export const generateOfferCatalogSchema = ({
  name = 'Catalogue Botler 360',
  url = 'https://www.botler360.com',
  description = 'Catalogue des services digitaux proposés par Botler 360.',
  services = []
}) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name,
    url,
    description,
    itemListElement: services.map((service, index) => {
      const {
        name: serviceName,
        description: serviceDescription,
        url: serviceUrl,
        serviceType,
        provider = 'Botler 360',
        areaServed = ['France', 'Europe'],
        price,
        priceCurrency = 'EUR'
      } = service;

      const offer = {
        '@type': 'Offer',
        position: index + 1,
        url: serviceUrl,
        itemOffered: {
          '@type': 'Service',
          name: serviceName,
          description: serviceDescription,
          serviceType,
          provider: {
            '@type': 'Organization',
            name: provider
          },
          areaServed
        }
      };

      if (price) {
        offer.priceSpecification = {
          '@type': 'UnitPriceSpecification',
          price,
          priceCurrency
        };
      }

      return offer;
    })
  };
};