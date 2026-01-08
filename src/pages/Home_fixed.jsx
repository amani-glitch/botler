import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Clock, Zap } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';

// Import des images obligatoires uniformisées
import botlerMainCharacter from '/ChatGPT Image Apr 11, 2025, 03_41_02 PM.png';
import botlerTourisme from '/Botler  pour vos voyageurs. (4).png';
import botlerViticulture from '/Botler  pour vos voyageurs. (7).png';
import restaurantComparison from '/accueil_resto.png';
import boulangerieComparison from '/accueil_Boulangerie.png';
import immobilierComparison from '/Botler  pour vos voyageurs. (17).png';
import hebergementsComparison from '/hotel.png';


const Home = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { language } = useLanguage();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    try {
      // Nettoyage immédiat à chaque rendu : supprime toute image ChatGPT Image hors Header
      document.querySelectorAll('img[src*="ChatGPT Image"]').forEach(img => {
        if (!img.closest('header')) {
          img.remove();
        }
      });

      // --- Harmonisation avec Demo.jsx ---
      // Supprimer d'abord tout script, CSS et conteneur existant du chatbot
      const removeDigitalHawkElements = () => {
        document.querySelectorAll('script[src*="chatbot-bestoftours"]').forEach(el => el.remove());
        document.querySelectorAll('link[href*="chatbot-bestoftours"]').forEach(el => el.remove());
        document.querySelectorAll('#digitalhawk-chatbot-container').forEach(el => el.remove());
      };
      removeDigitalHawkElements();

      // Ajouter la feuille de style du chatbot
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
      document.head.appendChild(link);

      // Ajouter le script du chatbot
      const script = document.createElement('script');
      script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
      script.onload = () => {
        setTimeout(() => {
          if (typeof window.DigitalHawkChatbot === 'function') {
            window.DigitalHawkChatbot_id = 'VxpsLAS4xEo0hjdaXdKm';
            window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
            const digitalhawk_chatbot_container = document.createElement('div');
            digitalhawk_chatbot_container.id = 'digitalhawk-chatbot-container';
            document.body.appendChild(digitalhawk_chatbot_container);
            window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
          }
        }, 1000);
      };
      document.body.appendChild(script);
      console.log('Home component mounted successfully');
      
      // Nettoyage lors du démontage du composant
      return () => {
        removeDigitalHawkElements();
        // Supprimer toute image flottante résiduelle (notamment ChatGPT Image) qui n'est pas dans le Header
        document.querySelectorAll('img[src*="ChatGPT Image"]').forEach(img => {
          if (!img.closest('header')) {
            img.remove();
          }
        });
        // Supprimer tout élément parasite ajouté à la fin du body (hors #root, header, et scripts React)
        Array.from(document.body.children).forEach(el => {
          if (
            el.id !== 'root' &&
            el.tagName.toLowerCase() !== 'header' &&
            el.tagName.toLowerCase() !== 'script' &&
            el.tagName.toLowerCase() !== 'style' &&
            el.tagName.toLowerCase() !== 'link'
          ) {
            el.remove();
          }
        });
        // Supprimer tout nœud texte ou bloc contenant du code JS résiduel
        const bodyChildren = Array.from(document.body.childNodes);
        bodyChildren.forEach(node => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.includes('if (script && script.parentNode)')) {
            node.remove();
          }
          if (node.nodeType === Node.ELEMENT_NODE && node.textContent && node.textContent.includes('if (script && script.parentNode)')) {
            node.remove();
          }
        });
      };
    } catch (error) {
      console.error("Error in chatbot initialization:", error);
    }
  }, []);

  // Définir les fonctionnalités principales
  const features = [
    {
      title: t('home.features.installation'),
      description: t('home.mainFeatures.feature1'),
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: t('home.features.support'),
      description: t('home.mainFeatures.feature2'),
      icon: <Users className="w-6 h-6" />
    },
    {
      title: t('home.features.automation'),
      description: t('home.mainFeatures.feature3'),
      icon: <Clock className="w-6 h-6" />
    }
  ];

  // Secteurs d'activité
  const sectors = [
    {
      name: t('home.sectors.tourisme.name'),
      description: t('home.sectors.tourisme.description'),
      stats: t('home.sectors.tourisme.stats'),
      image: botlerTourisme,
      path: '/tourisme'
    },
    {
      name: t('home.sectors.viticulture.name'),
      description: t('home.sectors.viticulture.description'),
      stats: t('home.sectors.viticulture.stats'),
      image: botlerViticulture,
      path: '/viticulture'
    },
    {
      name: t('home.sectors.restaurants.name'),
      description: t('home.sectors.restaurants.description'),
      stats: t('home.sectors.restaurants.stats'),
      image: restaurantComparison,
      path: '/restaurants'
    },
    {
      name: t('home.sectors.boulangerie.name'),
      description: t('home.sectors.boulangerie.description'),
      stats: t('home.sectors.boulangerie.stats'),
      image: boulangerieComparison,
      path: '/boulangerie'
    },
    {
      name: t('home.sectors.immobilier.name'),
      description: t('home.sectors.immobilier.description'),
      stats: t('home.sectors.immobilier.stats'),
      image: immobilierComparison,
      path: '/immobilier'
    },
    {
      name: t('home.sectors.hebergements.name'),
      description: t('home.sectors.hebergements.description'),
      stats: t('home.sectors.hebergements.stats'),
      image: hebergementsComparison,
      path: '/hebergements'
    }
  ];

  // Témoignages
  const testimonials = [
    {
      text: t('home.testimonials.testimonial1.text'),
      author: "Best of Tours - Tour Opérateur",
      sector: t('home.testimonials.testimonial1.sector'),
      stat: t('home.testimonials.testimonial1.stat')
    },
    {
      text: t('home.testimonials.testimonial2.text'),
      author: "Le Bureau Nomade - Agence de voyages pour travailleurs à distance",
      sector: t('home.testimonials.testimonial2.sector'),
      stat: t('home.testimonials.testimonial2.stat')
    },
    {
      text: t('home.testimonials.testimonial3.text'),
      author: "Tourisme Responsable - Plateforme de tourisme éthique",
      sector: t('home.testimonials.testimonial3.sector'),
      stat: t('home.testimonials.testimonial3.stat')
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center botler-bg-cream">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20">
            <div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold botler-text-navy leading-tight mb-6">
                {t('home.title')}
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                {t('home.subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/contact" className="btn-botler-primary inline-flex items-center justify-center">
                  {language === 'en' ? 'Get my chatbot' : 'Obtenir mon chatbot'}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/demo" className="btn-botler-secondary inline-flex items-center justify-center">
                  {language === 'en' ? 'See demos' : 'Voir les démos'}
                </Link>
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="flex items-center bg-white rounded-lg shadow-sm p-3">
                  <CheckCircle className="w-5 h-5 botler-text-navy mr-2" />
                  <span className="text-sm">{t('home.trustBadges.compatible')}</span>
                </div>
                <div className="flex items-center bg-white rounded-lg shadow-sm p-3">
                  <CheckCircle className="w-5 h-5 botler-text-navy mr-2" />
                  <span className="text-sm">{t('home.trustBadges.secure')}</span>
                </div>
                <div className="flex items-center bg-white rounded-lg shadow-sm p-3">
                  <CheckCircle className="w-5 h-5 botler-text-navy mr-2" />
                  <span className="text-sm">{t('home.trustBadges.ideal')}</span>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="flex justify-center lg:justify-end">
              <img 
                src={botlerMainCharacter} 
                alt="Botler™ Character" 
                className="max-w-full h-auto lg:max-h-[60vh]" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-6">
              {t('general.stats_header')}
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="botler-stat-card text-center">
                <h3 className="text-3xl md:text-5xl font-bold botler-text-navy">
                  {t('home.stats.hoursTitle')}
                </h3>
                <p className="text-lg text-gray-600">{t('home.stats.hoursSubtitle')}</p>
                <p className="mt-4 text-gray-700">{t('home.stats.hoursDescription')}</p>
              </div>
            </div>
            <div>
              <div className="botler-stat-card text-center mb-6">
                <p className="text-lg md:text-xl text-gray-700 mb-4">
                  {t('home.stats.percentageTitle')}
                </p>
                <p className="text-gray-600">{t('home.stats.percentageDescription')}</p>
              </div>
              <div className="bg-red-50 text-center p-4 rounded-lg">
                <p className="text-red-600 font-bold">{t('home.stats.percentageHighlight')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('general.chatbot_header')}
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              {t('general.chatbot_desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="botler-card text-center hover-scale">
                <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold botler-text-navy mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('home.sectors.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
              {t('home.sectors.subtitle')}
            </p>
          </div>

          <div className="sectors-grid">
            {sectors.map((sector, index) => (
              <Link
                key={index}
                to={sector.path}
                className="sector-card group"
              >
                <div className="sector-image-container mb-4">
                  <img 
                    src={sector.image} 
                    alt={`Botler™ ${sector.name}`}
                    className="sector-image"
                  />
                </div>
                <div className="sector-content">
                  <h3 className="text-xl font-bold botler-text-navy mb-2">{sector.name}</h3>
                  <p className="text-gray-600 mb-3">
                    <span className="green-highlight">{sector.description}</span>
                  </p>
                </div>
                <div className="sector-footer flex items-center justify-between">
                  <span className="text-sm font-semibold text-green-600">{sector.stats}</span>
                  <ArrowRight className="w-5 h-5 botler-text-navy group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="mb-4">
              <p className="text-lg text-gray-600 mb-6">
                {t('home.sectors.demoIntro')}
              </p>
            </div>
            <Link to="/demo" className="btn-enhanced inline-flex items-center">
              {t('home.sectors.demoButton')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {t('pricing.testimonials_header')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="botler-card h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-gray-700 mb-4 italic">
                    {t('language') === 'fr' ? testimonial.text : 
                      idx === 0 ? '"Botler has revolutionized how we interact with our customers. Our customer service is now available 24/7. Simple requests are handled automatically, and our team can focus on complex cases. A real time saver and a real added value."' :
                      idx === 1 ? '"Thanks to Botler, our travelers quickly find information about stays, destinations, and included services. The chatbot responds instantly, which has helped us reduce form abandonment and increase the number of qualified inquiries."' :
                      '"We use Botler on our local apps to recommend experiences, artisans, and accommodations nearby. Users love the responsiveness and personalized answers. It\'s like having a local guide in your pocket."'
                    }
                  </blockquote>
                </div>
                <div className="border-t pt-4 mt-auto">
                  <p className="font-semibold botler-text-navy">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{t('language') === 'fr' ? testimonial.sector : 
                    idx === 0 ? 'Tour Operator' :
                    idx === 1 ? 'Travel agency for remote workers' :
                    'Responsible tourism platform'
                  }</p>
                  <p className="text-sm font-semibold text-green-600 mt-2">{t('language') === 'fr' ? testimonial.stat :
                    idx === 0 ? '+40% customer satisfaction' :
                    idx === 1 ? '+30% conversion on our forms' :
                    '94% user satisfaction on the app'
                  }</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Section Tarifs caramel */}
      <section className="py-20 bg-white font-bevietnam">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold botler-text-navy">{t('pricing.title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Pack Junior */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#CDB5D7] flex flex-col justify-between">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 botler-text-navy">{t('pricing.junior.name')}</h3>
                <div className="text-4xl font-bold mb-2 botler-text-navy">{t('pricing.junior.price')}<span className="text-lg text-gray-500 font-normal">/{t('pricing.perMonth')}</span></div>
                <p className="text-sm text-gray-600">{t('pricing.junior.for')}</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Quick installation' : 'Installation rapide'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Customized to your branding' : 'Personnalisé à votre charte graphique'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Instant and tailored responses to your visitors\' questions' : 'Réponses instantanées et sur-mesure aux questions de vos visiteurs'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Multi-language support' : 'Multi-langues'}</span></li>

              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' ? 'Choose this pack' : 'Choisir ce pack'}</Link>
            </div>

            {/* Pack Expert Micro-structures */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-[#CDB5D7] flex flex-col justify-between">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 botler-text-navy">{t('pricing.expert_micro.name')}</h3>
                <div className="text-4xl font-bold mb-2 botler-text-navy">{t('pricing.expert_micro.price')}<span className="text-lg text-gray-500 font-normal">/{t('pricing.perMonth')}</span></div>
                <p className="text-sm text-gray-600">{language === 'en' ? 'Solution designed for micro-businesses, freelancers, small teams and/or limited product/service catalogs' : 'Solution taillée pour les micro-entreprises, indépendants, petites équipes et/ou catalogues de produits/services limités'}</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Designed for freelancers, micro-businesses and small teams' : 'Conçu pour les indépendants, micro-entreprises et petites équipes'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Precise answers thanks to intelligent matching on a targeted database' : 'Réponses précises grâce à un matching intelligent sur une base de données ciblée'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Fast, simple, effective: ideal for a limited catalog' : 'Rapide, simple, efficace : idéal pour un catalogue limité'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Easy installation and customized to your branding' : 'Installation facile et personnalisée à votre charte graphique'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Integrated sales assistant (prospects, email alerts, appointment scheduling)' : 'Assistant commercial intégré (prospects, alertes email, prise de rendez-vous)'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Multilingual support' : 'Multilingue'}</span></li>
                <li className="flex items-center"><span className="text-gray-700">👉 {language === 'en' ? 'The turnkey solution to generate your first leads without complexity' : 'La solution clé en main pour générer vos premiers leads sans complexité'}</span></li>


              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' ? 'Choose this pack' : 'Choisir ce pack'}</Link>
            </div>

            {/* Pack Expert PME */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-[#CDB5D7] flex flex-col justify-between">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 botler-text-navy">{t('pricing.expert_pme.name')}</h3>
                <div className="text-4xl font-bold mb-2 botler-text-navy">{t('pricing.expert_pme.price')}<span className="text-lg text-gray-500 font-normal">/{t('pricing.perMonth')}</span></div>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Designed for small and medium businesses' : 'Pensé pour les petites et moyennes entreprises'}</span></li>
                <li className="flex items-center">
                  <span className="text-gray-700">
                    <CheckCircle className="inline w-5 h-5 text-[#F7C00A] mr-2 mb-1" />
                    <strong>{language === 'en' ? 'Intelligent filtering' : 'Filtrage intelligent'} </strong>
                    <span className="ml-8">
                      <strong> {language === 'en' ? '+ advanced matching:' : '+ matching avancé:'}</strong> <p className="ml-8"> {language === 'en' ? 'the bot first sorts through your voluminous data, then chooses the most relevant response' : 'le bot trie d\'abord dans vos données volumineuses, puis choisit la réponse la plus pertinente'}</p>
                    </span>
                  </span>
                </li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Optimized for a' : 'Optimisé pour un catalogue'} <strong>{language === 'en' ? 'large and complex catalog' : 'large et complexe'}</strong></span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Always customized to your brand identity and multilingual' : 'Toujours personnalisé à votre image et multilingue'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Integrated sales assistant with alerts and automatic prospect creation' : 'Assistant commercial intégré avec alertes et création automatique de prospects'}</span></li>
                <li className="flex items-center"><span className="text-gray-700">👉 {language === 'en' ? 'A robust bot capable of handling a larger volume of requests with precision and reliability' : 'Un bot robuste, capable de gérer un volume plus important de demandes avec précision et fiabilité'}</span></li>


              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' ? 'Choose this pack' : 'Choisir ce pack'}</Link>
            </div>

            {/* Sur devis */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-[#CDB5D7] flex flex-col justify-between">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2 botler-text-navy">{t('pricing.custom.name')}</h3>
                <div className="text-3xl font-bold mb-2 botler-text-navy">{t('pricing.custom.price')}</div>
                <p className="text-sm text-gray-700">{t('pricing.custom.for')}</p>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Custom features' : 'Fonctionnalités sur mesure'}</span></li>
                <li className="flex items-center"><CheckCircle className="w-5 h-5 text-[#F7C00A] mr-3 flex-shrink-0" /><span className="text-gray-700">{language === 'en' ? 'Specific integrations' : 'Intégrations spécifiques'}</span></li>
              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' ? 'Request a quote' : 'Demander un devis'}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section CTA Final */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-700 text-white text-center">
        <div className="container-max">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('home.cta.title')}
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            {t('home.cta.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              {t('home.cta.button')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
