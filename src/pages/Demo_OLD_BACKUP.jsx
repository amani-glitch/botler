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
import botlerBoutique from '/BG.png'; // Placeholder pour Boutique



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
      name: language === 'en' ? 'Tourism' : 'Tourisme',
      description: language === 'en' ? 
        'A virtual assistant dedicated to the tourism sector that answers travelers\' questions 24/7 in multiple languages.' : 
        'Un assistant virtuel dédié au secteur touristique qui répond aux questions des voyageurs 24h/24 dans plusieurs langues.',
      image: botlerTourisme,
      videoSrc: language === 'en' ? '/EN-vidéo démo tourisme.mp4' : '/botler-tourisme-video.mp4',
      features: language === 'en' ? 
        ['Multilingual responses', 'Personalized suggestions', 'Local information', 'Emergency assistance'] : 
        ['Réponses multilingues', 'Suggestions personnalisées', 'Informations locales', 'Assistance d\'urgence'],
      stats: { satisfaction: '95%', responseTime: '< 2s', availability: '24h/24' },
      chatbotId: '0O8liCQjo586NwYaMrfN'
    },
    {
      id: 'viticulture',
      name: language === 'en' ? 'Viticulture' : 'Viticulture',
      description: language === 'en' ? 
        'A chatbot specialized in the wine industry, able to present your wines, your terroir and manage tasting appointments.' : 
        'Un chatbot spécialisé dans le domaine viticole, capable de présenter vos vins, votre terroir et de gérer les rendez-vous de dégustation.',
      image: botlerViticulture,

      videoSrc: language === 'en' ? '/[ENG] Botler - Demo Video (Viticulteurs_Luxury Wine).mp4' : '/botler-viticulture-video.mp4',
      features: language === 'en' ? 
        ['Grape variety presentation', 'Estate history', 'Reservation management', 'Online sales'] : 
        ['Présentation des cépages', 'Histoire du domaine', 'Gestion des réservations', 'Vente en ligne'],
      stats: { satisfaction: '92%', responseTime: '< 3s', availability: '24h/24' },
      chatbotId: '1grfoNsCzunNLqPF9hKv'
    },
    {
      id: 'restaurants',
      name: language === 'en' ? 'Restaurants' : 'Restaurants',
      description: language === 'en' ? 
        'A virtual assistant for your restaurant that presents your menu, takes reservations and answers customer questions.' : 
        'Un assistant virtuel pour votre restaurant qui présente votre carte, prend les réservations et répond aux questions des clients.',
      image: botlerRestaurants,

      videoSrc:language === 'en' ? '/[ENG] Botler - Demo Video (Restaurateurs_Yannick Bistro).mp4' :'/Botler - Demo Video (Restaurateurs_Yannick Bistro).mp4',
      
      features: language === 'en' ? 
        ['Menu presentation', 'Table reservation', 'Allergens and diets', 'Opening hours'] : 
        ['Présentation des menus', 'Réservation de tables', 'Allergènes et régimes', 'Horaires d\'ouverture'],
      stats: { satisfaction: '89%', responseTime: '< 2s', availability: '24h/24' }
    },
    {
      id: 'boulangerie',
      name: language === 'en' ? 'Bakery' : 'Boulangerie',
      description: language === 'en' ? 
        'A specialized chatbot for bakeries that presents your products, manages orders and informs about allergens.' : 
        'Un chatbot spécialisé pour les boulangeries qui présente vos produits, gère les commandes et informe sur les allergènes.',
      image: botlerBoulangerie,
      videoSrc: language === 'en' ? '/[ENG] Botler - Demo Video (Boulangeries_Maison Emille).mp4':'/Botler - Demo Video (Boulangeries_Maison Emile).mp4',
      features: language === 'en' ? 
        ['Product presentation', 'Order taking', 'Allergen information', 'Daily promotions'] : 
        ['Présentation des produits', 'Prise de commande', 'Informations allergènes', 'Promotions du jour'],
      stats: { satisfaction: '91%', responseTime: '< 2s', availability: '24h/24' }
    },
    {
      id: 'immobilier',
      name: language === 'en' ? 'Real Estate' : 'Immobilier',
      description: language === 'en' ? 
        'A virtual real estate assistant that presents your properties, qualifies prospects and organizes visits.' : 
        'Un assistant immobilier virtuel qui présente vos biens, qualifie les prospects et organise les visites.',
      image: botlerImmobilier,
      videoSrc: language === 'en' ? '/[ENG] Botler - Demo Video (Immobilier - Rumah Elysia) (1).mp4' : '/Botler - Demo Video (Immobilier - Rumah Elysia).mp4',
      features: language === 'en' ? 
        ['Property presentation', 'Prospect qualification', 'Visit organization', 'Real estate valuation'] : 
        ['Présentation des biens', 'Qualification des prospects', 'Organisation des visites', 'Estimation immobilière'],
      stats: { satisfaction: '88%', responseTime: '< 3s', availability: '24h/24' }
    },
    {
      id: 'hebergements',
      name: language === 'en' ? 'Accommodations' : 'Hébergements',
      description: language === 'en' ? 
        'A chatbot for hotels and accommodations that answers customer questions, takes reservations and helps with concierge services.' : 
        'Un chatbot pour les hôtels et hébergements qui répond aux questions des clients, prend les réservations et aide à la conciergerie.',
      image: botlerHebergements,
      videoSrc: language === 'en' ? '[ENG] Botler - Demo Video (Hébergeurs - Chez Mrs. Céléstine).mp4' : '/Botler - Demo Video (Hébergeurs - Chez Mrs. Céléstine).mp4',
      features: language === 'en' ? 
        ['Room booking', 'Service information', 'Virtual concierge', 'Digital check-in/out'] : 
        ['Réservation de chambres', 'Informations sur les services', 'Conciergerie virtuelle', 'Check-in/out numérique'],
      stats: { satisfaction: '93%', responseTime: '< 2s', availability: '24h/24' }
    },
    {
      id: 'boutique',
      name: language === 'en' ? 'Retail & Shops' : 'Boutiques & Commerces',
      description: language === 'en' ? 
        'A commercial assistant that enables direct purchases via chat, manages Click & Collect and provides instant personalized responses.' : 
        'Un assistant commercial qui permet l\'achat direct via chat, gère le Click & Collect et fournit des réponses instantanées personnalisées.',
      image: botlerBoutique,
      videoSrc: language === 'en' ? '/botler-boutique-video.mp4' : '/botler-boutique-video.mp4',
      features: language === 'en' ? 
        ['Direct chat purchase', 'Stock verification', 'Click & Collect', 'Qualified leads generation'] : 
        ['Achat direct via chat', 'Vérification stock', 'Click & Collect', 'Génération de contacts qualifiés'],
      stats: { satisfaction: '94%', responseTime: '< 2s', availability: '24h/24' },
      chatbotId: 'password123',
      detailPage: '/boutique'
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold botler-text-navy mb-6">
              {language === 'en' ? 'Discover Botler in action' : 'Découvrez Botler en action'}
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
              {language === 'en' ? 'Explore our interactive demos adapted to different business sectors' : 'Explorez nos démos interactives adaptées à différents secteurs d\'activité'}
            </p>
            
            <div className="max-w-4xl mx-auto mb-8">
              <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={botlerDomains}
                  alt="Botler™ Domaines d'expertise"
                  className="mx-auto"
                  style={{ maxWidth: '400px', maxHeight: '220px', width: '100%', height: 'auto', objectFit: 'contain', display: 'block' }}
                />
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Users className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">+500 {language === 'en' ? 'clients' : 'clients'}</h3>
                  <p className="text-gray-600">{language === 'en' ? 'trust us' : 'nous font confiance'}</p>
                </div>
                <div className="text-center">
                  <Clock className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">{language === 'en' ? '+10,000 hours' : '+10,000 heures'}</h3>
                  <p className="text-gray-600">{language === 'en' ? 'of customer service saved' : 'de service client économisées'}</p>
                </div>
                <div className="text-center">
                  <MessageCircle className="w-12 h-12 botler-text-yellow mx-auto mb-3" />
                  <h3 className="font-bold botler-text-navy mb-2">92% {language === 'en' ? 'satisfaction' : 'satisfaction'}</h3>
                  <p className="text-gray-600">{language === 'en' ? 'customer satisfaction rate' : 'taux de satisfaction client'}</p>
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
                    {language === 'en' ? 'Sector' : 'Secteur'} {sector.name}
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
                  <h3 className="text-xl font-bold botler-text-navy mb-4">{language === 'en' ? 'Key Features' : 'Fonctionnalités clés'}</h3>
                  <ul className="space-y-3">
                    {sector.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <div className="w-2 h-2 botler-bg-yellow rounded-full mr-3"></div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{sector.stats.responseTime}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Response Time' : 'Temps de réponse'}</div>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{sector.stats.availability}</div>
                    <div className="text-sm text-gray-600">{language === 'en' ? 'Availability' : 'Disponibilité'}</div>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to={`/${sector.id}`} 
                    className="btn-botler-primary inline-flex items-center justify-center"
                  >
                    {(() => {
                      if (language === 'en') {
                        switch (sector.id) {
                          case 'tourisme':
                            return 'Discover Botler tourism sector';
                          case 'viticulture':
                            return 'Discover Botler viticulture sector';
                          case 'restaurants':
                            return 'Discover Botler restaurant sector';
                          case 'boulangerie':
                            return 'Discover Botler bakery sector';
                          case 'immobilier':
                            return 'Discover Botler real estate sector';
                          case 'hebergements':
                            return 'Discover Botler accommodation sector';
                          case 'boutique':
                            return 'Discover Botler retail sector';
                          default:
                            return `Discover Botler ${sector.name.toLowerCase()} sector`;
                        }
                      } else {
                        switch (sector.id) {
                          case 'tourisme':
                            return 'Découvrez Botler secteur tourisme';
                          case 'viticulture':
                            return 'Découvrez Botler secteur viticulture';
                          case 'restaurants':
                            return 'Découvrez Botler secteur restauration';
                          case 'boulangerie':
                            return 'Découvrez Botler secteur boulangerie';
                          case 'immobilier':
                            return 'Découvrez Botler secteur immobilier';
                          case 'hebergements':
                            return 'Découvrez Botler secteur hébergement';
                          case 'boutique':
                            return 'Découvrez Botler secteur commerce';
                          default:
                            return `Découvrez Botler secteur ${sector.name.toLowerCase()}`;
                        }
                      }
                    })()}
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
                    {language === 'en' ? 'Watch Demo' : 'Voir la démo'}
                  </button>
                </div>
              </div>

              {/* Vidéo et image */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="relative">
                  {/* Image supprimée, vidéo uniquement */}

                  {/* Demo video */}
                  <div id={`video-${sector.id}`} className="bg-white rounded-2xl p-6 shadow-lg">
                    <h4 className="text-lg font-bold botler-text-navy mb-4 text-center">
                      {(() => {
                        if (language === 'en') {
                          switch (sector.id) {
                            case 'tourisme':
                              return 'Botler demo for the tourism sector';
                            case 'viticulture':
                              return 'Botler demo for the viticulture sector';
                            case 'restaurants':
                              return 'Botler demo for the restaurant sector';
                            case 'boulangerie':
                              return 'Botler demo for the bakery sector';
                            case 'immobilier':
                              return 'Botler demo for the real estate sector';
                            case 'hebergements':
                              return 'Botler demo for the accommodation sector';
                            default:
                              return `Botler demo for the ${sector.name.toLowerCase()} sector`;
                          }
                        } else {
                          switch (sector.id) {
                            case 'tourisme':
                              return 'Démo de Botler pour le secteur du tourisme';
                            case 'viticulture':
                              return 'Démo de Botler pour le secteur de la viticulture';
                            case 'restaurants':
                              return 'Démo de Botler pour le secteur de la restauration';
                            case 'boulangerie':
                              return 'Démo de Botler pour le secteur de la boulangerie';
                            case 'immobilier':
                              return 'Démo de Botler pour le secteur immobilier';
                            case 'hebergements':
                              return 'Démo de Botler pour le secteur de l\'hébergement';
                            default:
                              return `Démo de Botler pour le secteur ${sector.name.toLowerCase()}`;
                          }
                        }
                      })()}
                    </h4>
                    <div className="relative bg-gray-100 rounded-lg overflow-hidden">
                      <video 
                        controls 
                        className="w-full h-auto"
                      >
                        <source src={sector.videoSrc} type="video/mp4" />
                        Your browser does not support video playback.
                      </video>
                    </div>
                    <p className="text-sm text-gray-600 text-center mt-3">
                      {(() => {
                        if (language === 'en') {
                          switch (sector.id) {
                            case 'tourisme':
                              return 'Discover how Botler can transform your tourism business';
                            case 'viticulture':
                              return 'Discover how Botler can transform your wine business';
                            case 'restaurants':
                              return 'Discover how Botler can transform your restaurant business';
                            case 'boulangerie':
                              return 'Discover how Botler can transform your bakery business';
                            case 'immobilier':
                              return 'Discover how Botler can transform your real estate business';
                            case 'hebergements':
                              return 'Discover how Botler can transform your accommodation business';
                            default:
                              return `Discover how Botler can transform your ${sector.name.toLowerCase()} business`;
                          }
                        } else {
                          switch (sector.id) {
                            case 'tourisme':
                              return 'Découvrez comment Botler peut transformer votre activité touristique';
                            case 'viticulture':
                              return 'Découvrez comment Botler peut transformer votre activité viticole';
                            case 'restaurants':
                              return 'Découvrez comment Botler peut transformer votre activité de restauration';
                            case 'boulangerie':
                              return 'Découvrez comment Botler peut transformer votre activité de boulangerie';
                            case 'immobilier':
                              return 'Découvrez comment Botler peut transformer votre activité immobilière';
                            case 'hebergements':
                              return 'Découvrez comment Botler peut transformer votre activité d\'hébergement';
                            default:
                              return `Découvrez comment Botler peut transformer votre activité ${sector.name.toLowerCase()}`;
                          }
                        }
                      })()}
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
              {language === 'en' ? 'The impact of Botler in numbers' : 'L\'impact de Botler en chiffres'}
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {language === 'en' ? 'Discover how Botler transforms the customer experience across all sectors' : 'Découvrez comment Botler transforme l\'expérience client dans tous les secteurs'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">+40%</div>
              <div className="text-blue-100">{language === 'en' ? 'Increase in customer satisfaction' : 'Augmentation de la satisfaction client'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">15h</div>
              <div className="text-blue-100">{language === 'en' ? 'Hours saved per week' : 'Heures économisées par semaine'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">24h/24</div>
              <div className="text-blue-100">{language === 'en' ? 'Uninterrupted availability' : 'Disponibilité sans interruption'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold botler-text-yellow mb-2">&lt; 3s</div>
              <div className="text-blue-100">{language === 'en' ? 'Average response time' : 'Temps de réponse moyen'}</div>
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
            {language === 'en' ? 'Ready to transform your customer relationship?' : 'Prêt à transformer votre relation client ?'}
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            {language === 'en' ? 'Contact us now to get a personalized demonstration tailored to your business.' : 'Contactez-nous dès maintenant pour obtenir une démonstration personnalisée adaptée à votre activité.'}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-botler-primary inline-flex items-center justify-center">
              {language === 'en' ? 'Request a demo' : 'Demander une démo'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/" className="btn-botler-secondary inline-flex items-center justify-center">
              {language === 'en' ? 'Back to home' : 'Retour à l\'accueil'}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;

