import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Bed, Users, Clock, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateLodgingSchema } from '../utils/schemaUtils';

// Import des images obligatoires
import botlerHebergements from '/hotel.png';

const Hebergements = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // SEO metadata
  const seo = getPageMetadata({
    title: language === 'en' ? 'Accommodation Solutions | Botler 360' : 'Solutions pour l\'Hébergement | Botler 360',
    description: language === 'en' 
      ? 'AI-powered chatbot solutions for hotels, resorts, and accommodation businesses. Enhance guest experience and automate customer service with Botler 360.'
      : 'Solutions de chatbot IA pour les hôtels, résidences et entreprises d\'hébergement. Améliorez l\'expérience client et automatisez le service avec Botler 360.',
    canonicalPath: language === 'en' ? '/accommodation' : '/hebergements'
  });

  // JSON-LD structured data
  const lodgingData = generateLodgingSchema({
    name: language === 'en' ? 'Accommodation Solutions by Botler 360' : 'Solutions d\'Hébergement par Botler 360',
    description: language === 'en' 
      ? 'AI solutions for the accommodation sector to enhance guest experiences and automate customer service.'
      : 'Solutions d\'IA pour le secteur de l\'hébergement pour améliorer l\'expérience client et automatiser le service.',
    url: buildCanonicalUrl(language === 'en' ? '/accommodation' : '/hebergements'),
    image: 'https://www.botler360.com/hebergements-cover.jpg',
    amenities: [
      language === 'en' ? '24/7 Chatbot' : 'Chatbot 24/7', 
      language === 'en' ? 'Automated Responses' : 'Réponses automatisées', 
      language === 'en' ? 'Multilingual Support' : 'Support multilingue'
    ]
  });
  
  // Intégration du chatbot Digital Hawk
  useEffect(() => {
    // Chargement du chatbot Digital Hawk pour Hébergements
    const loadChatbot = () => {
      try {
        // Nettoyage des chatbots existants
        const existingChatbot = document.getElementById('digitalhawk-chatbot-container');
        if (existingChatbot) {
          existingChatbot.remove();
        }

        // Chargement du CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
        link.onerror = (e) => {
          console.error('Erreur lors du chargement du CSS du chatbot:', e);
        };
        document.head.appendChild(link);

        // Chargement du script
        const script = document.createElement('script');
        script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
        script.onload = () => {
          try {
            if (typeof window.DigitalHawkChatbot === 'function') {
              window.DigitalHawkChatbot_id = 'TK3JqWuwO8Xo77tYPezN';
              window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
              
              // Création du conteneur
              let container = document.getElementById('digitalhawk-chatbot-container');
              if (!container) {
                container = document.createElement('div');
                container.id = 'digitalhawk-chatbot-container';
                document.body.appendChild(container);
              }
              
              // Initialisation du chatbot
              window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
            }
          } catch (error) {
            console.error('Erreur lors de l\'initialisation du chatbot:', error);
          }
        };
        script.onerror = (e) => {
          console.error('Erreur lors du chargement du script du chatbot:', e);
        };
        document.head.appendChild(script);
      } catch (error) {
        console.error('Erreur lors du chargement du chatbot:', error);
      }
    };
    // Délai pour s'assurer que la page est chargée
    const timer = setTimeout(loadChatbot, 1000);

    return () => {
      clearTimeout(timer);
      // Nettoyage lors du démontage du composant
      const chatbotContainer = document.getElementById('digitalhawk-chatbot-container');
      if (chatbotContainer) {
        chatbotContainer.remove();
      }
    };
  }, []);

  return (
    <div className="fade-in">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>
      
      {/* Données structurées JSON-LD */}
      <JsonLd data={lodgingData} />
      
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold botler-text-navy leading-tight">
                  {t('accommodations.hero.title')}
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {t('accommodations.hero.subtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('accommodations.hero.features.bookings')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('accommodations.hero.features.availability')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('accommodations.hero.features.information')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('accommodations.hero.features.multilingual')}</span>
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
                {t('accommodations.hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            
            <div className="relative">
              <img
                src={botlerHebergements}
                alt="Botler™ pour hébergeurs"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('accommodations.why.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('accommodations.why.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <Bed className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('accommodations.why.features.automated.title')}</h3>
              <p className="text-gray-600">{t('accommodations.why.features.automated.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <Users className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('accommodations.why.features.service.title')}</h3>
              <p className="text-gray-600">{t('accommodations.why.features.service.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <Clock className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('accommodations.why.features.revenue.title')}</h3>
              <p className="text-gray-600">{t('accommodations.why.features.revenue.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('accommodations.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('accommodations.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                
                {language === 'en' ? <source src="/[ENG] Botler - Demo Video (Hébergeurs - Chez Mrs. Céléstine).mp4" type="video/mp4" /> : <source src="/Botler - Demo Video (Hébergeurs - Chez Mrs. Céléstine).mp4" type="video/mp4" />}

                Your browser does not support video playback.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('accommodations.video.caption')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('accommodations.results.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('accommodations.results.occupancy.value')}</div>
              <div className="text-gray-600">{t('accommodations.results.occupancy.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('accommodations.results.satisfaction.value')}</div>
              <div className="text-gray-600">{t('accommodations.results.satisfaction.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('accommodations.results.availability.value')}</div>
              <div className="text-gray-600">{t('accommodations.results.availability.label')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('accommodations.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('accommodations.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('accommodations.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hebergements;

