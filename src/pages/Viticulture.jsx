import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, CheckCircle, Grape, Wine, Award, Users } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateWinerySchema } from '../utils/schemaUtils';

// Import des images obligatoires
import botlerViticulture from '/Botler  pour vos voyageurs. (7).png';

const Viticulture = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // SEO metadata
  const seo = getPageMetadata({
    title: language === 'en' ? 'Viticulture Solutions | Botler 360' : 'Solutions pour la Viticulture | Botler 360',
    description: language === 'en' 
      ? 'AI-powered chatbot solutions for wineries and viticulture businesses. Enhance visitor experience and wine tourism with Botler 360.'
      : 'Solutions de chatbot IA pour les domaines viticoles et l\'œnotourisme. Améliorez l\'expérience visiteur et le tourisme viticole avec Botler 360.',
    canonicalPath: language === 'en' ? '/viticulture' : '/viticulture'
  });

  // JSON-LD structured data
  const wineryData = generateWinerySchema({
    name: language === 'en' ? 'Viticulture Solutions by Botler 360' : 'Solutions Viticulture par Botler 360',
    description: language === 'en' 
      ? 'AI solutions for the wine industry to enhance wine tourism experiences and automate customer interactions.'
      : 'Solutions d\'IA pour le secteur viticole pour améliorer l\'expérience œnotouristique et automatiser les interactions client.',
    url: buildCanonicalUrl('/viticulture'),
    image: 'https://www.botler360.com/viticulture-cover.jpg',
    openingHours: ['Mo-Sa 10:00-18:00'],
    rating: {
      value: 4.8,
      count: 36
    }
  });

  useEffect(() => {
    document.body.classList.add('chatbot-theme-viticulture');
    return () => {
      document.body.classList.remove('chatbot-theme-viticulture');
    };
  }, []);
  
  useEffect(() => {
    // Chargement du chatbot Digital Hawk pour Viticulture
    const loadChatbot = () => {
      // Ajout du CSS
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
      document.head.appendChild(link);

      // Ajout du script
      const script = document.createElement('script');
      script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
      script.onload = () => {
        // Configuration du chatbot Viticulture
        if (typeof window.DigitalHawkChatbot === 'function') {
          window.DigitalHawkChatbot_id = 'UnxoBeMG3BqdLJ2S7MQ4';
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
      };
      document.head.appendChild(script);
    };

    // Délai pour s'assurer que la page est chargée
    const timer = setTimeout(loadChatbot, 1000);

    return () => {
      clearTimeout(timer);
      // Nettoyage si nécessaire
      const container = document.getElementById('digitalhawk-chatbot-container');
      if (container) {
        container.remove();
      }
    };
  }, []);

  const challenges = [
    {
      title: t('viticulture.challenges.complex.title'),
      description: t('viticulture.challenges.complex.description')
    },
    {
      title: t('viticulture.challenges.availability.title'),
      description: t('viticulture.challenges.availability.description')
    },
    {
      title: t('viticulture.challenges.seasonality.title'),
      description: t('viticulture.challenges.seasonality.description')
    }
  ];

  const solutions = [
    {
      icon: <Wine className="w-8 h-8" />,
      title: t('viticulture.solutions.personalized.title'),
      description: t('viticulture.solutions.personalized.description')
    },
    {
      icon: <Grape className="w-8 h-8" />,
      title: t('viticulture.solutions.technical.title'),
      description: t('viticulture.solutions.technical.description')
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: t('viticulture.solutions.pairings.title'),
      description: t('viticulture.solutions.pairings.description')
    }
  ];

  const stats = [
    { value: t('viticulture.stats.visitors.value'), label: t('viticulture.stats.visitors.label') },
    { value: t('viticulture.stats.history.value'), label: t('viticulture.stats.history.label') },
    { value: t('viticulture.stats.response_time.value'), label: t('viticulture.stats.response_time.label') },
    { value: t('viticulture.stats.satisfaction.value'), label: t('viticulture.stats.satisfaction.label') },
    { value: t('viticulture.stats.availability.value'), label: t('viticulture.stats.availability.label') },
    { value: t('viticulture.stats.rating.value'), label: t('viticulture.stats.rating.label') }
  ];

  return (
    <div className="fade-in">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>
      
      {/* Données structurées JSON-LD */}
      <JsonLd data={wineryData} />
      
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding relative overflow-hidden">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold botler-text-navy leading-tight">
                  {t('viticulture.hero.title')}
                </h1>
                <p className="text-xl text-gray-700 leading-relaxed">
                  {t('viticulture.hero.subtitle')}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{t('viticulture.hero.features.advice')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{t('viticulture.hero.features.available')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{t('viticulture.hero.features.expertise')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">{t('viticulture.hero.features.pairings')}</span>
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
                className="btn-botler-primary inline-flex items-center"
              >
                {t('viticulture.hero.cta')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>

            <div className="relative">
              <div className="floating-animation">
                <img 
                  src={botlerViticulture} 
                  alt="Botler™ Viticulture - Sommelier virtuel expert" 
                  className="w-full max-w-md mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('viticulture.challenges.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('viticulture.challenges.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {challenges.map((challenge, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-red-600">{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold botler-text-navy mb-3">{challenge.title}</h3>
                <p className="text-gray-600">{challenge.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('viticulture.solutions.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('viticulture.solutions.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div key={index} className="botler-card text-center hover-scale">
                <div className="w-16 h-16 botler-bg-navy rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {solution.icon}
                </div>
                <h3 className="text-xl font-bold botler-text-navy mb-3">{solution.title}</h3>
                <p className="text-gray-600">{solution.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('viticulture.use_cases.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wine className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold botler-text-navy mb-3">{t('viticulture.use_cases.tasting.title')}</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• {t('viticulture.use_cases.tasting.bullets.0')}</li>
                <li>• {t('viticulture.use_cases.tasting.bullets.1')}</li>
                <li>• {t('viticulture.use_cases.tasting.bullets.2')}</li>
                <li>• {t('viticulture.use_cases.tasting.bullets.3')}</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold botler-text-navy mb-3">{t('viticulture.use_cases.recommendations.title')}</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• {t('viticulture.use_cases.recommendations.bullets.0')}</li>
                <li>• {t('viticulture.use_cases.recommendations.bullets.1')}</li>
                <li>• {t('viticulture.use_cases.recommendations.bullets.2')}</li>
                <li>• {t('viticulture.use_cases.recommendations.bullets.3')}</li>
              </ul>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold botler-text-navy mb-3">{t('viticulture.use_cases.food_pairing.title')}</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li>• {t('viticulture.use_cases.food_pairing.bullets.0')}</li>
                <li>• {t('viticulture.use_cases.food_pairing.bullets.1')}</li>
                <li>• {t('viticulture.use_cases.food_pairing.bullets.2')}</li>
                <li>• {t('viticulture.use_cases.food_pairing.bullets.3')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('viticulture.stats.title')}
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className="text-3xl md:text-4xl font-bold text-blue-600 mb-2"
                  dangerouslySetInnerHTML={{ __html: stat.value }}
                ></div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold botler-text-navy mb-4 text-center">{t('viticulture.stats.metrics.title')}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-blue-600">{t('viticulture.stats.response_time.value')}</div>
                <div className="text-sm text-gray-600">{t('viticulture.stats.response_time.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{t('viticulture.stats.satisfaction.value')}</div>
                <div className="text-sm text-gray-600">{t('viticulture.stats.satisfaction.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{t('viticulture.stats.availability.value')}</div>
                <div className="text-sm text-gray-600">{t('viticulture.stats.availability.label')}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">{t('viticulture.stats.rating.value')}</div>
                <div className="text-sm text-gray-600">{t('viticulture.stats.rating.label')}</div>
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
              {t('viticulture.video.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('viticulture.video.subtitle')}
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <video
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                {language === 'en' ? <source src="/[ENG] Botler - Demo Video (Viticulteurs_Luxury Wine).mp4" type="video/mp4" /> : <source src="/Botler - Demo Video (Viticulteurs_Luxury Wine).mp4" type="video/mp4" />}
                
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
            <div className="text-center mt-6">
              <p className="text-gray-600">
                {t('viticulture.video.caption')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-[#fefce8] via-[#fde68a] to-[#f7c00a] text-[#030259]">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#030259]">
            {t('viticulture.cta.title')}
          </h2>
          <p className="text-xl text-[#030259] max-w-3xl mx-auto mb-8">
            {t('viticulture.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-[#030259] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#030259]/90 transition-colors inline-flex items-center justify-center"
            >
              {t('viticulture.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Viticulture;
