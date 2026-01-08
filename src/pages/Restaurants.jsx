import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Check, Clock, Users, Star, ArrowRight } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateRestaurantSchema, generateFAQSchema } from '../utils/schemaUtils';


// Import des images obligatoires
import botlerRestaurants from '/Botler  pour vos voyageurs. (11).png';

const Restaurants = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  // Intégration du chatbot Digital Hawk
  useEffect(() => {
    // Nettoyage des chatbots existants
    const existingChatbot = document.getElementById('digitalhawk-chatbot-container');
    if (existingChatbot) {
      existingChatbot.remove();
    }

    // Chargement du CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
    document.head.appendChild(link);

    // Chargement du script
    const script = document.createElement('script');
    script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
    script.onload = () => {
      if (typeof window.DigitalHawkChatbot === 'function') {
        window.DigitalHawkChatbot_id = 'r9bTh9rS6hQ78Yg32u6o';
        window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
        const digitalhawk_chatbot_container = document.createElement('div');
        digitalhawk_chatbot_container.id = 'digitalhawk-chatbot-container';
        document.body.appendChild(digitalhawk_chatbot_container);
        window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
      }
    };
    document.head.appendChild(script);

    return () => {
      // Nettoyage lors du démontage du composant
      const chatbotContainer = document.getElementById('digitalhawk-chatbot-container');
      if (chatbotContainer) {
        chatbotContainer.remove();
      }
    };
  }, []);

  const features = [
    {
      title: t('restaurants.solutions.features.reservations.title'),
      description: t('restaurants.solutions.features.reservations.description')
    },
    {
      title: t('restaurants.solutions.features.allergies.title'),
      description: t('restaurants.solutions.features.allergies.description')
    },
    {
      title: t('restaurants.solutions.features.recommendations.title'),
      description: t('restaurants.solutions.features.recommendations.description')
    },
    {
      title: t('restaurants.solutions.features.groups.title'),
      description: t('restaurants.solutions.features.groups.description')
    }
  ];

  const stats = [
    { value: t('restaurants.stats.online.value'), label: t('restaurants.stats.online.label') },
    { value: t('restaurants.stats.menu.value'), label: t('restaurants.stats.menu.label') },
    { value: t('restaurants.stats.response_time.value'), label: t('restaurants.stats.response_time.label') },
    { value: t('restaurants.stats.satisfaction.value'), label: t('restaurants.stats.satisfaction.label') },
    { value: t('restaurants.stats.availability.value'), label: t('restaurants.stats.availability.label') },
    { value: t('restaurants.stats.rating.value'), label: t('restaurants.stats.rating.label') }
  ];

  // SEO metadata
  const seo = getPageMetadata({
    title: language === 'en' ? 'Restaurant Solutions | Botler 360' : 'Solutions pour Restaurants | Botler 360',
    description: language === 'en' 
      ? 'AI-powered chatbot solutions for restaurants. Enhance customer experience, manage reservations, and automate customer service with Botler 360.'
      : 'Solutions de chatbot IA pour les restaurants. Améliorez l\'expérience client, gérez les réservations et automatisez le service client avec Botler 360.',
    canonicalPath: language === 'en' ? '/restaurants' : '/restaurants'
  });

  // Données structurées pour le service de restauration
  const restaurantServiceSchema = generateRestaurantSchema({
    name: language === 'en' ? 'AI Chatbots for Restaurants' : 'Chatbots IA pour Restaurants',
    url: buildCanonicalUrl('/restaurants'),
    description: language === 'en'
      ? 'Specialized AI solutions for restaurants: reservation management, menu presentations, and automated customer service.'
      : 'Solutions d\'IA spécialisées pour les restaurants : gestion des réservations, présentation des menus et service client automatisé.',
    image: 'https://www.botler360.com/Botler%20%20pour%20vos%20voyageurs.%20(11).png',
    servesCuisine: ['International'],
    menu: buildCanonicalUrl('/restaurants#services'),
    priceRange: '€€',
    rating: {
      value: 4.9,
      count: 42
    }
  });

  // Données structurées pour les FAQ spécifiques aux restaurants
  const restaurantFaqSchema = generateFAQSchema({
    questions: [
      {
        question: language === 'en' ? 'How can a chatbot improve my restaurant\'s efficiency?' : 'Comment un chatbot peut-il améliorer l\'efficacité de mon restaurant ?',
        answer: language === 'en'
          ? 'Our restaurant chatbots can handle reservations 24/7, answer common questions about your menu and hours, reduce phone call volume, collect customer feedback, and help manage takeout orders, allowing your staff to focus on in-person customer service.'
          : 'Nos chatbots pour restaurants peuvent gérer les réservations 24h/24, répondre aux questions courantes sur votre menu et vos horaires, réduire le volume d\'appels téléphoniques, recueillir les commentaires des clients et aider à gérer les commandes à emporter, permettant ainsi à votre personnel de se concentrer sur le service client en personne.'
      },
      {
        question: language === 'en' ? 'Can the chatbot integrate with my existing reservation system?' : 'Le chatbot peut-il s\'intégrer à mon système de réservation existant ?',
        answer: language === 'en'
          ? 'Yes, our chatbots can integrate with most popular restaurant reservation systems and POS systems, ensuring seamless operation and real-time synchronization of availability and bookings.'
          : 'Oui, nos chatbots peuvent s\'intégrer à la plupart des systèmes de réservation de restaurants et des systèmes de point de vente populaires, assurant un fonctionnement fluide et une synchronisation en temps réel des disponibilités et des réservations.'
      }
    ]
  });

  return (
    <div className="fade-in">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>
      <JsonLd data={restaurantServiceSchema} />
      <JsonLd data={restaurantFaqSchema} />
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold botler-text-navy mb-6">
                {t('restaurants.hero.title')}
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                {t('restaurants.hero.subtitle')}
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('restaurants.hero.features.reservations')}</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('restaurants.hero.features.available')}</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('restaurants.hero.features.allergies')}</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('restaurants.hero.features.recommendations')}</span>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  // Ouvrir le chatbot s'il existe
                  const chatbotButton = document.querySelector('#digitalhawk-chatbot-container button, .chatbot-toggle, [data-chatbot-toggle]');
                  if (chatbotButton) {
                    chatbotButton.click();
                  } else {
                    // Fallback: essayer de déclencher l'ouverture du chatbot
                    setTimeout(() => {
                      const fallbackButton = document.querySelector('button[aria-label*="chat"], button[title*="chat"], .chat-button');
                      if (fallbackButton) fallbackButton.click();
                    }, 500);
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center"
              >
                {t('restaurants.hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            
            <div className="relative">
              <img 
                src={botlerRestaurants} 
                alt="Botler™ pour restaurants" 
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('restaurants.challenges.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('restaurants.challenges.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">1</div>
                <h3 className="text-xl font-semibold text-red-700">{t('restaurants.challenges.reservations.title')}</h3>
              </div>
              <p className="text-gray-700">
                {t('restaurants.challenges.reservations.description')}
              </p>
            </div>
            
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">2</div>
                <h3 className="text-xl font-semibold text-red-700">{t('restaurants.challenges.allergies.title')}</h3>
              </div>
              <p className="text-gray-700">
                {t('restaurants.challenges.allergies.description')}
              </p>
            </div>
            
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">3</div>
                <h3 className="text-xl font-semibold text-red-700">{t('restaurants.challenges.rush.title')}</h3>
              </div>
              <p className="text-gray-700">
                {t('restaurants.challenges.rush.description')}
              </p>
            </div>
            
            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
              <div className="flex items-center mb-4">
                <div className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">4</div>
                <h3 className="text-xl font-semibold text-red-700">{t('restaurants.challenges.recommendations.title')}</h3>
              </div>
              <p className="text-gray-700">
                {t('restaurants.challenges.recommendations.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('restaurants.solutions.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('restaurants.solutions.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
                <div className="flex items-center mb-4">
                  <Check className="w-6 h-6 text-green-600 mr-3" />
                  <h3 className="text-xl font-semibold botler-text-navy">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('restaurants.use_cases.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold botler-text-navy mb-4">{t('restaurants.use_cases.reservations.title')}</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• {t('restaurants.use_cases.reservations.bullets.0')}</li>
                <li>• {t('restaurants.use_cases.reservations.bullets.1')}</li>
                <li>• {t('restaurants.use_cases.reservations.bullets.2')}</li>
                <li>• {t('restaurants.use_cases.reservations.bullets.3')}</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold botler-text-navy mb-4">{t('restaurants.use_cases.recommendations.title')}</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• {t('restaurants.use_cases.recommendations.bullets.0')}</li>
                <li>• {t('restaurants.use_cases.recommendations.bullets.1')}</li>
                <li>• {t('restaurants.use_cases.recommendations.bullets.2')}</li>
                <li>• {t('restaurants.use_cases.recommendations.bullets.3')}</li>
              </ul>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold botler-text-navy mb-4">{t('restaurants.use_cases.service.title')}</h3>
              <ul className="text-gray-600 space-y-2">
                <li>• {t('restaurants.use_cases.service.bullets.0')}</li>
                <li>• {t('restaurants.use_cases.service.bullets.1')}</li>
                <li>• {t('restaurants.use_cases.service.bullets.2')}</li>
                <li>• {t('restaurants.use_cases.service.bullets.3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('restaurants.stats.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold botler-text-navy mb-4 text-center">{t('restaurants.stats.metrics.title')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{t('restaurants.stats.response_time.value')}</div>
                <div className="text-sm text-gray-600">{t('restaurants.stats.response_time.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{t('restaurants.stats.satisfaction.value')}</div>
                <div className="text-sm text-gray-600">{t('restaurants.stats.satisfaction.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{t('restaurants.stats.availability.value')}</div>
                <div className="text-sm text-gray-600">{t('restaurants.stats.availability.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{t('restaurants.stats.rating.value')}</div>
                <div className="text-sm text-gray-600">{t('restaurants.stats.rating.label')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('restaurants.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('restaurants.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                {language === 'en' ? <source src="/[ENG] Botler - Demo Video (Restaurateurs_Yannick Bistro).mp4" type="video/mp4" /> : <source src="/Botler - Demo Video (Restaurateurs_Yannick Bistro).mp4" type="video/mp4" />}

                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('restaurants.video.caption')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('restaurants.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('restaurants.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('restaurants.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Restaurants;

