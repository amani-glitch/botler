import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Users, Clock, MessageCircle, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';

// Import images
import botlerTourisme from '/Botler  pour vos voyageurs. (4).png';
import botlerViticulture from '/VITICULTURE.png';
import botlerRestaurants from '/Restaurants page.png';
import botlerStats from '/ChatGPT Image Apr 11, 2025, 03_41_02 PM.png';
import botlerDomains from '/ChatGPT Image Apr 11, 2025, 04_02_24 PM.png';
import botlerBoulangerie from '/merci_boulang.png';
import botlerImmobilier from '/merci_immob.png';
import botlerHebergements from '/hotel.png';

const Demo = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // Digital Hawk chatbot integration
  useEffect(() => {
    // Clean up previous scripts and containers (on mount)
    const removeDigitalHawkElements = () => {
      // Remove chatbot script
      document.querySelectorAll('script[src*="chatbot-bestoftours"]').forEach(el => el.remove());
      // Remove chatbot CSS
      document.querySelectorAll('link[href*="chatbot-bestoftours"]').forEach(el => el.remove());
      // Remove chatbot container
      document.querySelectorAll('#digitalhawk-chatbot-container').forEach(el => el.remove());
    };
    removeDigitalHawkElements();

    // Add CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
    document.head.appendChild(link);

    // Add script
    const script = document.createElement('script');
    script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
    script.onload = () => {
      setTimeout(() => {
        if (typeof window.DigitalHawkChatbot === 'function') {
          window.DigitalHawkChatbot_id = 'ZclZMRkuvrTqxkGfnC69';
          window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
          const digitalhawk_chatbot_container = document.createElement('div');
          digitalhawk_chatbot_container.id = 'digitalhawk-chatbot-container';
          document.body.appendChild(digitalhawk_chatbot_container);
          window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
        }
      }, 1000);
    };
    document.head.appendChild(script);

    // Clean up on unmount (and on navigation)
    return () => {
      removeDigitalHawkElements();
      // Remove only floating logo images that are direct children of body (never the header logo)
      document.querySelectorAll('body > img[src*="ChatGPT Image"]').forEach(img => img.remove());
    };
  }, []);

  const sectors = [
    {
      id: 'tourisme',
      name: language === 'en' 
        ? t('home.sectors.tourisme.name', 'Tourism')
        : t('fr.home.sectors.tourisme.name', 'Tourisme'),
      description: language === 'en'
        ? t('demo.sectors.tourisme.description', 'A virtual assistant dedicated to the tourism sector that answers travelers\' questions 24/7 in multiple languages.')
        : t('fr.demo.sectors.tourisme.description', 'Un assistant virtuel dédié au secteur touristique qui répond aux questions des voyageurs 24h/24 dans plusieurs langues.'),
      image: botlerTourisme,
      videoSrc: '/botler-tourisme-video.mp4',
      features: language === 'en'
        ? t('demo.sectors.tourisme.features', ['Multilingual responses', 'Personalized suggestions', 'Local information', 'Emergency assistance'])
        : t('fr.demo.sectors.tourisme.features', ['Réponses multilingues', 'Suggestions personnalisées', 'Informations locales', 'Assistance d\'urgence']),
      stats: { satisfaction: '95%', responseTime: '< 2s', availability: '24/7' },
      chatbotId: '0O8liCQjo586NwYaMrfN'
    },
    {
      id: 'viticulture',
      name: language === 'en'
        ? t('home.sectors.viticulture.name', 'Wine Industry')
        : t('fr.home.sectors.viticulture.name', 'Viticulture'),
      description: language === 'en'
        ? t('demo.sectors.viticulture.description', 'A chatbot specialized in the wine industry, able to present your wines, your terroir, and manage tasting appointments.')
        : t('fr.demo.sectors.viticulture.description', 'Un chatbot spécialisé dans le domaine viticole, capable de présenter vos vins, votre terroir et de gérer les rendez-vous de dégustation.'),
      image: botlerViticulture,
      videoSrc: '/botler-viticulture-video.mp4',
      features: language === 'en'
        ? t('demo.sectors.viticulture.features', ['Grape variety presentation', 'Estate history', 'Reservation management', 'Online sales'])
        : t('fr.demo.sectors.viticulture.features', ['Présentation des cépages', 'Histoire du domaine', 'Gestion des réservations', 'Vente en ligne']),
      stats: { satisfaction: '92%', responseTime: '< 3s', availability: '24/7' },
      chatbotId: '1grfoNsCzunNLqPF9hKv'
    },
    {
      id: 'restaurants',
      name: language === 'en'
        ? t('home.sectors.restaurants.name', 'Restaurants')
        : t('fr.home.sectors.restaurants.name', 'Restaurants'),
      description: language === 'en'
        ? t('demo.sectors.restaurants.description', 'A virtual assistant for your restaurant that presents your menu, takes reservations, and answers customer questions.')
        : t('fr.demo.sectors.restaurants.description', 'Un assistant virtuel pour votre restaurant qui présente votre carte, prend les réservations et répond aux questions des clients.'),
      image: botlerRestaurants,
      videoSrc: '/Botler - Demo Video (Restaurateurs_Yannick Bistro).mp4',
      features: language === 'en'
        ? t('demo.sectors.restaurants.features', ['Menu presentation', 'Table reservations', 'Allergens and diets', 'Opening hours'])
        : t('fr.demo.sectors.restaurants.features', ['Présentation des menus', 'Réservation de tables', 'Allergènes et régimes', 'Horaires d\'ouverture']),
      stats: { satisfaction: '89%', responseTime: '< 2s', availability: '24/7' }
    },
    {
      id: 'boulangerie',
      name: language === 'en'
        ? t('home.sectors.boulangerie.name', 'Bakery')
        : t('fr.home.sectors.boulangerie.name', 'Boulangerie'),
      description: language === 'en'
        ? t('demo.sectors.boulangerie.description', 'A specialized chatbot for bakeries that presents your products, manages orders, and provides allergen information.')
        : t('fr.demo.sectors.boulangerie.description', 'Un chatbot spécialisé pour les boulangeries qui présente vos produits, gère les commandes et informe sur les allergènes.'),
      image: botlerBoulangerie,
      videoSrc: '/Botler - Demo Video (Boulangeries_Maison Emile).mp4',
      features: language === 'en'
        ? t('demo.sectors.boulangerie.features', ['Product presentation', 'Order taking', 'Allergen information', 'Daily promotions'])
        : t('fr.demo.sectors.boulangerie.features', ['Présentation des produits', 'Prise de commande', 'Informations allergènes', 'Promotions du jour']),
      stats: { satisfaction: '91%', responseTime: '< 2s', availability: '24/7' }
    },
    {
      id: 'immobilier',
      name: language === 'en'
        ? t('home.sectors.immobilier.name', 'Real Estate')
        : t('fr.home.sectors.immobilier.name', 'Immobilier'),
      description: language === 'en'
        ? t('demo.sectors.immobilier.description', 'A virtual real estate assistant that presents your properties, qualifies leads, and organizes visits.')
        : t('fr.demo.sectors.immobilier.description', 'Un assistant immobilier virtuel qui présente vos biens, qualifie les prospects et organise les visites.'),
      image: botlerImmobilier,
      videoSrc: '/Botler - Demo Video (Immobilier - Rumah Elysia).mp4',
      features: language === 'en'
        ? t('demo.sectors.immobilier.features', ['Property presentation', 'Lead qualification', 'Visit organization', 'Real estate valuation'])
        : t('fr.demo.sectors.immobilier.features', ['Présentation des biens', 'Qualification des prospects', 'Organisation des visites', 'Estimation immobilière']),
      stats: { satisfaction: '88%', responseTime: '< 3s', availability: '24/7' }
    },
    {
      id: 'hebergements',
      name: language === 'en'
        ? t('home.sectors.hebergements.name', 'Accommodations')
        : t('fr.home.sectors.hebergements.name', 'Hébergements'),
      description: language === 'en'
        ? t('demo.sectors.hebergements.description', 'A chatbot for hotels and accommodations that answers customer questions, takes reservations, and assists with concierge services.')
        : t('fr.demo.sectors.hebergements.description', 'Un chatbot pour les hôtels et hébergements qui répond aux questions des clients, prend les réservations et aide à la conciergerie.'),
      image: botlerHebergements,
      videoSrc: '/Botler - Demo Video (Hébergeurs - Chez Mrs. Céléstine).mp4',
      features: language === 'en'
        ? t('demo.sectors.hebergements.features', ['Room reservation', 'Service information', 'Virtual concierge', 'Digital check-in/out'])
        : t('fr.demo.sectors.hebergements.features', ['Réservation de chambres', 'Informations sur les services', 'Conciergerie virtuelle', 'Check-in/out numérique']),
      stats: { satisfaction: '93%', responseTime: '< 2s', availability: '24/7' }
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold botler-text-navy mb-6">
              {t('demo.hero.title')}
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              {t('demo.hero.subtitle')}
            </p>
            
            <div className="max-w-4xl mx-auto mb-8">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={botlerDomains}
                  alt="Botler™ Expertise Domains"
                  className="mx-auto"
                  style={{ maxWidth: '400px', maxHeight: '220px', width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Users className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">{t('demo.stats.clients')}</h3>
                  <p className="text-gray-600">{t('demo.stats.clients_subtitle')}</p>
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">{t('demo.stats.hours')}</h3>
                  <p className="text-gray-600">{t('demo.stats.hours_subtitle')}</p>
                </div>
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">{t('demo.stats.satisfaction')}</h3>
                  <p className="text-gray-600">{t('demo.stats.satisfaction_subtitle')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sections par secteur */}
      {sectors.map((sector, index) => (
        <section key={sector.id} className={`section-padding ${index % 2 === 0 ? 'bg-white' : 'botler-bg-cream'}`}>
          <div className="container-max">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              
              {/* Contenu texte */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="mb-6">
                  <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                    {t('demo.sector.label')} {sector.name}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
                    Botler™ {sector.name}
                  </h2>
                  <p className="text-xl text-gray-700 mb-6">
                    {sector.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold botler-text-navy mb-4">{t('demo.sector.features')}</h3>
                  <ul className="space-y-3">
                    {sector.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-2 h-2 botler-bg-yellow rounded-full mr-3"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{sector.stats.responseTime}</div>
                    <div className="text-sm text-gray-600">{t('demo.sector.response_time')}</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{sector.stats.availability}</div>
                    <div className="text-sm text-gray-600">{t('demo.sector.availability')}</div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to={`/${sector.id}`} 
                    className="btn-botler-primary inline-flex items-center justify-center"
                  >
                    {language === 'en' ? `Discover Botler ${sector.name} sector` : `Découvrez Botler secteur ${sector.name}`}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                  <button 
                    onClick={() => {
                      const videoContainer = document.querySelector(`#video-${sector.id}`);
                      if (videoContainer) {
                        // Faire défiler jusqu'à la vidéo
                        videoContainer.scrollIntoView({ 
                          behavior: 'smooth', 
                          block: 'center' 
                        });
                        
                        // Trouver et lire la vidéo
                        const videoElement = videoContainer.querySelector('video');
                        if (videoElement) {
                          // Attendre la fin du défilement avant de lancer la vidéo
                          setTimeout(() => {
                            videoElement.play();
                          }, 800);
                        }
                      }
                    }}
                    className="btn-botler-secondary inline-flex items-center justify-center"
                  >
                    {t('demo.sector.demo_button')}
                  </button>
                </div>
              </div>

              {/* Vidéo et image */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  {/* Demo video */}
                  <div id={`video-${sector.id}`} className="bg-white rounded-2xl p-6 shadow-lg">
                    <h4 className="text-lg font-bold botler-text-navy mb-4 text-center">
                      {language === 'en' 
                        ? `Botler Demo for the ${sector.name} sector`
                        : `Démo de Botler pour le secteur ${sector.id === 'restaurants' ? 'de la restauration' : 
                           sector.id === 'hebergements' ? 'de l\'hébergement' : 
                           `${sector.id === 'viticulture' || sector.id === 'boulangerie' ? 'de la' : 'du'} ${sector.name.toLowerCase()}`}`
                      }
                    </h4>
                    <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                      <video 
                        controls 
                        className="w-full h-auto"
                      >
                        <source src={sector.videoSrc} type="video/mp4" />
                        {language === 'en' 
                          ? 'Your browser does not support video playback.' 
                          : 'Votre navigateur ne supporte pas la lecture de vidéos.'}
                      </video>
                    </div>
                    <p className="text-sm text-gray-600 text-center mt-3">
                      {language === 'en'
                        ? `Discover how Botler can transform your ${sector.name.toLowerCase()} business`
                        : `Découvrez comment Botler peut transformer votre activité ${
                            sector.id === 'restaurants' ? 'de restauration' : 
                            sector.id === 'hebergements' ? 'd\'hébergement' : 
                            sector.id === 'viticulture' ? 'viticole' : 
                            sector.id === 'boulangerie' ? 'de boulangerie' : 
                            sector.id === 'tourisme' ? 'touristique' : 
                            sector.id === 'immobilier' ? 'immobilière' : 
                            sector.name.toLowerCase()
                          }`
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Global Stats Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('demo.global_stats.title')}
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('demo.global_stats.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">+40%</div>
              <div className="text-blue-100">{t('demo.global_stats.satisfaction')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">15h</div>
              <div className="text-blue-100">{t('demo.global_stats.hours_saved')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">24h/24</div>
              <div className="text-blue-100">{t('demo.global_stats.availability')}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">&lt; 3s</div>
              <div className="text-blue-100">{t('demo.global_stats.response_time')}</div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="max-w-2xl mx-auto rounded-2xl shadow-lg overflow-hidden">
              <img 
                src={botlerStats} 
                alt="Statistiques Botler™"
                className="mx-auto"
                style={{ maxWidth: '400px', maxHeight: '220px', width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
            {t('demo.cta.title')}
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            {t('demo.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-botler-primary inline-flex items-center justify-center">
              {t('demo.cta.demo_button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/" className="btn-botler-secondary inline-flex items-center justify-center">
              {t('demo.cta.home_button')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;
