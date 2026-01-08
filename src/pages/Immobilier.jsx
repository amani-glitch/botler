import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Check, CheckCircle, Home, Users, Clock, Star } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateRealEstateSchema } from '../utils/schemaUtils';

// Import des images obligatoires
import botlerImmobilier from '/Botler  pour vos voyageurs. (14).png';

const Immobilier = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // SEO metadata
  const seo = getPageMetadata({
    title: language === 'en' ? 'Real Estate Solutions | Botler 360' : 'Solutions Immobilières | Botler 360',
    description: language === 'en' 
      ? 'AI-powered chatbot solutions for real estate businesses. Enhance client experience and automate property inquiries with Botler 360.'
      : 'Solutions de chatbot IA pour les entreprises immobilières. Améliorez l\'expérience client et automatisez les demandes de biens avec Botler 360.',
    canonicalPath: language === 'en' ? '/real-estate' : '/immobilier'
  });

  // JSON-LD structured data
  const realEstateData = generateRealEstateSchema({
    name: language === 'en' ? 'Real Estate Solutions by Botler 360' : 'Solutions Immobilières par Botler 360',
    description: language === 'en' 
      ? 'AI solutions for the real estate sector to enhance client experiences and automate property inquiries.'
      : 'Solutions d\'IA pour le secteur immobilier pour améliorer l\'expérience client et automatiser les demandes de biens.',
    url: buildCanonicalUrl(language === 'en' ? '/real-estate' : '/immobilier'),
    image: 'https://www.botler360.com/immobilier-cover.jpg',
    openingHours: ['Mo-Fr 09:00-18:00'],
    rating: {
      value: 4.8,
      count: 32
    }
  });
  
  // Intégration du chatbot Digital Hawk
  useEffect(() => {
    // Chargement du chatbot Digital Hawk pour Immobilier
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
              window.DigitalHawkChatbot_id = 'EerkxL0lpTVUQ2iXW2yz';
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
    const timer = setTimeout(loadChatbot, 2000);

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
      <JsonLd data={realEstateData} />
      
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold botler-text-navy leading-tight">
                  {t('real_estate.hero.title')}
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {t('real_estate.hero.subtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.qualification')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.detailed_info')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.available')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.lead_qualification')}</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.appointment')}</span>
                </div>
                <div className="flex items-center">
                  <Check className="w-5 h-5 text-green-600 mr-2" />
                  <span>{t('real_estate.hero.features.estimation')}</span>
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
                {t('real_estate.hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
            
            <div className="relative">
              <img src={botlerImmobilier}
                alt={t('real_estate.hero.title')} 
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
              {t('real_estate.why.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('real_estate.why.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <Home className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('real_estate.why.features.qualification.title')}</h3>
              <p className="text-gray-600">{t('real_estate.why.features.qualification.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <Users className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('real_estate.why.features.appointments.title')}</h3>
              <p className="text-gray-600">{t('real_estate.why.features.appointments.description')}</p>
            </div>
            
            <div className="text-center p-6 bg-yellow-50 rounded-lg">
              <Clock className="w-12 h-12 botler-text-navy mx-auto mb-4" />
              <h3 className="text-xl font-bold botler-text-navy mb-3">{t('real_estate.why.features.availability.title')}</h3>
              <p className="text-gray-600">{t('real_estate.why.features.availability.description')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('real_estate.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('real_estate.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                {language === 'en' ? <source src="/[ENG] Botler - Demo Video (Immobilier - Rumah Elysia) (1).mp4" type="video/mp4" /> : <source src="/Botler - Demo Video (Immobilier - Rumah Elysia).mp4" type="video/mp4" />}

                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('real_estate.video.caption')}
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
              {t('real_estate.results.title')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('real_estate.results.conversion.value')}</div>
              <div className="text-gray-600">{t('real_estate.results.conversion.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('real_estate.results.qualified.value')}</div>
              <div className="text-gray-600">{t('real_estate.results.qualified.label')}</div>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold botler-text-yellow mb-2">{t('real_estate.results.availability.value')}</div>
              <div className="text-gray-600">{t('real_estate.results.availability.label')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('real_estate.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('real_estate.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('real_estate.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Immobilier;

