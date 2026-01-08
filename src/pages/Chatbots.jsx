import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star, Users, Clock, Zap } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateOrganizationSchema, generateWebsiteSchema, generateFAQSchema } from '../utils/schemaUtils';
import '../styles/home-mobile.css';



// Import des images obligatoires uniformisées
import botlerMainCharacter from '/ChatGPT Image Apr 11, 2025, 03_41_02 PM.png';
import botlerTourisme from '/Botler  pour vos voyageurs. (4).png';
import botlerViticulture from '/Botler  pour vos voyageurs. (7).png';
import restaurantComparison from '/accueil_resto.png';
import boulangerieComparison from '/accueil_Boulangerie.png';
import immobilierComparison from '/Botler  pour vos voyageurs. (17).png';
import hebergementsComparison from '/hotel.png';
import { useLanguage } from '../contexts/LanguageContext';



const Chatbots = () => {
  const location = useLocation();
  const { t } = useTranslation();
  const { language } = useLanguage();


  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Import dynamique du script d'optimisation mobile
    import('../utils/mobileOptimizations.js').then(module => {
      // Le script se charge et s'exécute automatiquement
      console.log('Mobile optimizations loaded');
    });
  }, [location.pathname]);

  useEffect(() => {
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
    document.head.appendChild(script);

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
      // Supprimer tout nœud texte ou bloc contenant du code JS résiduel (ex: 'if (script && script.parentNode)') sous le footer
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
  }, []); // effet au montage uniquement, comme Demo.jsx
  
  const sectors = [
    {
      name: t('home.sectors.tourisme.name'),
      path: '/tourisme',
      image: language === 'en' ? '/Botler for Travelers.png' : botlerTourisme,
      description: t('home.sectors.tourisme.description'),
      stats: t('home.sectors.tourisme.stats')
    },
    {
      name: t('home.sectors.viticulture.name'),
      path: '/viticulture',
      image: language === 'en' ? '/Botler for Winemakers.png' : botlerViticulture,
      description: t('home.sectors.viticulture.description'),
      stats: t('home.sectors.viticulture.stats')
    },
    {
      name: t('home.sectors.restaurants.name'),
      path: '/restaurants',
      image: language === 'en' ? '/Botler for Restaurant Owners.png' : restaurantComparison,
      description: t('home.sectors.restaurants.description'),
      stats: t('home.sectors.restaurants.stats')
    },
    {
      name: t('home.sectors.boulangerie.name'),
      path: '/boulangerie',
      image: language === 'en' ? '/Botler for Bakeries.png' : boulangerieComparison,
      description: t('home.sectors.boulangerie.description'),
      stats: t('home.sectors.boulangerie.stats')
    },
    {
      name: t('home.sectors.immobilier.name'),
      path: '/immobilier',
      image: language === 'en' ? '/Botler for Real Estate Pro.png' : immobilierComparison,
      description: t('home.sectors.immobilier.description'),
      stats: t('home.sectors.immobilier.stats')
    },
    {
      name: t('home.sectors.hebergements.name'),
      path: '/hebergements',
      image: language === 'en' ? '/Botler for Immobility Providers.png' : hebergementsComparison,
      description: t('home.sectors.hebergements.description'),
      stats: t('home.sectors.hebergements.stats')
    }
  ];

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: t('home.features.installation'),
      description: t('home.mainFeatures.feature1')
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: t('home.features.support'),
      description: language === 'en' ? "Answer your customers' questions instantly 24/7" : "Répondez instantanément aux questions de vos clients 24h/24 et 7j/7"

    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t('home.features.automation'),
      description: language === 'en' ? "Automatically qualify your leads and increase your conversions." : "Qualifiez automatiquement vos prospects et augmentez vos conversions."

    }
  ];

  const testimonials = [
    {
      author: 'Best Of Tours',
      sector: language === 'en' ? "Tour operator" : "Tour opérateur"
,
      text: language === 'en' 
  ? "Botler has revolutionized the way we interact with our customers. Our customer service is now available 24/7. Simple requests are handled automatically, and our team can focus on complex cases. A real time saver and real added value." 
  : "Botler a révolutionné notre façon d'interagir avec nos clients. Notre service client est maintenant disponible 24h/24, 7j/7. Les demandes simples sont gérées automatiquement, et notre équipe peut se concentrer sur les dossiers complexes. Un vrai gain de temps et une vraie valeur ajoutée."
,
      stat: language === 'en' ? "+40% customer satisfaction" : "+40% de satisfaction client"

    },
    {
      author: 'Teletravel',
      sector: language === 'en' ? "Travel agency for remote workers" : "Agence de voyages pour télétravailleurs",
      text: language === 'en'
  ? '"Thanks to Botler, our travelers quickly find information about stays, destinations, and included services. The chatbot responds instantly, which has allowed us to reduce form abandonment and increase the number of qualified requests."'
  : '"Grâce à Botler, nos voyageurs trouvent rapidement les informations sur les séjours, les destinations et les services inclus. Le chatbot répond instantanément, ce qui nous a permis de réduire les abandons de formulaire et d’augmenter le nombre de demandes qualifiées."',
      stat: language === 'en' ? '+30% conversion on our forms' : '+30% de conversion sur nos formulaires'
    },
    {
      author: 'Your Local Eye',
      sector: language === 'en' ? "Responsible tourism platform" : "Plateforme de tourisme responsable",
      text: language === 'en'
  ? '"We use Botler on our local apps to recommend experiences, artisans, and accommodations nearby. Users love the responsiveness and personalized answers. It’s like having a local guide in your pocket."'
  : '"Nous utilisons Botler sur nos applis locales pour recommander des expériences, artisans et hébergements à proximité. Les utilisateurs adorent la réactivité et les réponses personnalisées. C’est comme avoir un guide local dans la poche."',
      stat: language === 'en' ? '94% user satisfaction on the app' : '94% de satisfaction utilisateur sur l’app'
    }
  ];

  const seo = getPageMetadata('chatbots', language);
  
  // Données structurées pour l'organisation
  const organizationData = generateOrganizationSchema({
    name: 'Botler 360',
    url: 'https://www.botler360.com',
    logo: 'https://www.botler360.com/BG.png',
    description: language === 'en' 
      ? 'Botler 360 offers customized AI solutions for businesses across different sectors.'
      : 'Botler 360 offre des solutions d\'IA personnalisées pour les entreprises de différents secteurs.',
    socialProfiles: {
      facebook: 'https://facebook.com/botler360',
      instagram: 'https://www.instagram.com/botler360?igsh=MWV4eGxqdjVnMjZkeQ==',
      linkedin: 'https://linkedin.com/company/botler360'
    },
    contactPoint: {
      telephone: '+33123456789',
      contactType: 'customer service',
      availableLanguage: ['fr', 'en']
    }
  });

  // Données structurées pour le site web
  const websiteData = generateWebsiteSchema({
    name: 'Botler 360',
    url: 'https://www.botler360.com',
    description: language === 'en' 
      ? 'Discover AI solutions for your business with Botler 360.'
      : 'Découvrez les solutions d\'IA pour votre entreprise avec Botler 360.',
    searchUrl: 'https://www.botler360.com/recherche?q={search_term_string}'
  });

  // Données structurées pour la FAQ
  const faqData = generateFAQSchema({
    questions: [
      {
        question: language === 'en' ? 'What is Botler 360?' : 'Qu\'est-ce que Botler 360 ?',
        answer: language === 'en' 
          ? 'Botler 360 is a platform that provides AI-powered chatbots and digital solutions for businesses across different sectors like tourism, restaurants, bakeries, real estate, and more.'
          : 'Botler 360 est une plateforme qui fournit des chatbots et des solutions digitales alimentés par l\'IA pour les entreprises de différents secteurs comme le tourisme, la restauration, les boulangeries, l\'immobilier, et plus encore.'
      },
      {
        question: language === 'en' ? 'How can Botler 360 help my business?' : 'Comment Botler 360 peut aider mon entreprise ?',
        answer: language === 'en'
          ? 'Botler 360 can help your business by automating customer interactions, providing personalized experiences, increasing engagement, and saving time and resources through AI-powered solutions tailored to your specific industry needs.'
          : 'Botler 360 peut aider votre entreprise en automatisant les interactions avec les clients, en offrant des expériences personnalisées, en augmentant l\'engagement et en économisant du temps et des ressources grâce à des solutions alimentées par l\'IA adaptées aux besoins spécifiques de votre secteur.'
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
      
      {/* Données structurées JSON-LD */}
      <JsonLd data={organizationData} />
      <JsonLd data={websiteData} />
      <JsonLd data={faqData} />
      
      {/* Hero Section */}
      <section className="botler-bg-cream pt-6 pb-4 md:pt-8 md:pb-6 relative overflow-hidden">
        <div className="container-max">
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-4 lg:gap-8 items-center w-full min-h-0">
            {/* Colonne texte à gauche */}
            <div className="w-full flex flex-col space-y-5 md:space-y-6">
              <div className="space-y-2 md:space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold botler-text-navy leading-tight break-words">
                  {t('home.title')}
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed">
                  {t('home.subtitle')}
                </p>
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3 text-xs md:text-sm">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span>{t('home.features.installation')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span>{t('home.features.support')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span>{t('home.features.automation')}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-green-600" />
                  <span>{t('home.features.customization')}</span>
                </div>
              </div>

              {/* Arguments rassurants */}
              <div className="flex flex-col sm:flex-row gap-2 md:gap-3 mt-2 md:mt-4 w-full max-w-xl">
                <div className="trust-badge flex-1 flex items-center bg-white/80 rounded-xl shadow px-3 py-1 md:px-4 md:py-2 gap-2">
                  <span className="icon text-base md:text-lg">⚙️</span>
                  <span className="text text-xs md:text-sm">{t('home.trustBadges.compatible')}</span>
                </div>
                <div className="trust-badge flex-1 flex items-center bg-white/80 rounded-xl shadow px-3 py-1 md:px-4 md:py-2 gap-2">
                  <span className="icon text-base md:text-lg">🔐</span>
                  <span className="text text-xs md:text-sm">{t('home.trustBadges.secure')}</span>
                </div>
                <div className="trust-badge flex-1 flex items-center bg-white/80 rounded-xl shadow px-3 py-1 md:px-4 md:py-2 gap-2">
                  <span className="icon text-base md:text-lg">🏢</span>
                  <span className="text text-xs md:text-sm">{t('home.trustBadges.ideal')}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md mt-1">
                <Link to="/demo" className="btn-botler-primary inline-flex items-center justify-center w-full sm:w-auto text-sm md:text-base">
                  {t('home.sectors.demoButton')}
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5 ml-2" />
                </Link>
              </div>
            </div>
            {/* Colonne illustration à droite + stat alignée badges */}
            <div className="w-full flex flex-col items-center justify-start mb-2 lg:mb-0 pt-0" style={{marginTop: '-64px'}}>
              <div className="hero-image-container max-w-[180px] sm:max-w-xs md:max-w-sm lg:max-w-md w-full mb-1 sm:mb-2" style={{marginTop: '-48px'}}>
                <div className="floating-animation">
                  <img 
                    src={botlerMainCharacter} 
                    alt="Botler™ - Assistant virtuel" 
                    className="hero-main-image w-full h-auto object-contain"
                    style={{ maxWidth: 220, width: '100%', height: 'auto', objectFit: 'contain', display: 'block', marginTop: '-32px' }}
                  />
                </div>
              </div>
              <div className="w-full max-w-xl flex items-center justify-center mt-0" style={{marginTop: '-32px'}}>
                <div className="golden-stat-card flex flex-col sm:flex-row items-center justify-center min-h-[48px] px-4 py-2 rounded-xl shadow-lg border-2 border-[#F7C00A] bg-white">
                  <div className="flex flex-row items-center justify-center">
                    <span className="stat-number text-xl sm:text-2xl md:text-3xl font-bold text-[#F7C00A] drop-shadow" style={{color: '#F7C00A'}}>{t('home.stats.hoursTitle')}</span>
                    <span className="stat-number text-xl sm:text-2xl md:text-3xl font-bold ml-2" style={{color: '#F7C00A'}}>{t('home.stats.hoursSubtitle')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistique Section */}
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
            {t('general.stats_header')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            {t('home.stats.hoursDescription')}
          </p>
          
          <div className="bg-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold botler-text-navy mb-4">
                {t('home.stats.percentageTitle')}
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                {t('home.stats.percentageDescription')}
                <br />
                <span className="green-highlight font-semibold">
                  {t('home.stats.percentageHighlight')}
                </span>
              </p>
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
                    {testimonial.text}
                  </blockquote>
                </div>
                <div className="border-t pt-4 mt-auto">
                  <p className="font-semibold botler-text-navy">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.sector}</p>
                  <p className="text-sm font-semibold text-green-600 mt-2">{testimonial.stat}</p>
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
            
            <h2 className="text-4xl md:text-5xl font-bold botler-text-navy">{language === 'en' ? "Rates" : "Tarifs"}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Pack Junior */}
            <div className="pricing-card bg-white rounded-2xl shadow-lg p-8 border border-[#CDB5D7]">
              <div className="pricing-card-header mb-6">
                <h3 className="pricing-card-title text-2xl font-bold mb-2 botler-text-navy">{language === 'en' ? "Junior Pack" : "Pack Junior"}</h3>
                <div className="pricing-card-price text-4xl font-bold mb-2 botler-text-navy">9€<span className="text-lg text-gray-500 font-normal">{language === 'en' ? "/month" : "/mois"}</span></div>
                <p className="pricing-card-note text-sm text-gray-600">{language === 'en' ? 'For every type of business' : 'Pour tous types d’entreprises'}</p>
              </div>
              <ul className="pricing-card-features mb-8">
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' ? "Quick installation" : "Installation rapide"}</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' ? "Customized to your graphic charter" : "Personnalisé à votre charte graphique"}</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' ? "Instant and tailored responses to your visitors' questions." : "Réponses instantanées et sur-mesure aux questions de vos visiteurs."}</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' ? "Multi-language" : "Multi-langues"}</span></li>
              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' ? "Choose this pack" : "Choisir ce pack"
}</Link>
            </div>

            {/* Pack Expert Micro-structures */}
            <div className="pricing-card bg-white rounded-2xl shadow-xl p-8 border-2 border-[#CDB5D7]">
              <div className="pricing-card-header mb-6">
                <h3 className="pricing-card-title text-2xl font-bold mb-2 botler-text-navy">{language === 'en' ? "Expert Pack" : "Pack Expert"
}</h3>
                <div className="pricing-card-price text-4xl font-bold mb-2 botler-text-navy">19€<span className="text-lg text-gray-500 font-normal">{language === 'en' ? "/month" : "/mois"
}</span></div>
                <p className="pricing-card-note text-sm text-gray-600">{language === 'en' ? 'Perfect for independents and micro teams' : 'Parfait pour indépendants et micro-équipes'}</p>
              </div>
              <ul className="pricing-card-features mb-8">
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Designed for freelancers, micro-businesses, and small teams" 
  : "Conçu pour les indépendants, micro-entreprises et petites équipes"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Smart matching on a targeted database" 
  : "Matching intelligent sur une base de données ciblée"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Simple and fast installation" 
  : "Installation simple et rapide"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Customized to your brand guidelines" 
  : "Personnalisé à votre charte graphique"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Built-in sales assistant (leads, email alerts, appointment scheduling)" 
  : "Assistant commercial intégré (prospects, alertes email, prise de rendez-vous)"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700"> {language === 'en' 
  ? "Multilingual" 
  : "Multilingue"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "1% commission on each sale completed entirely with Botler" 
  : "1% de commission sur chaque vente effectu\u00E9e enti\u00E8rement avec Botler"}
</span></li>
                <li className="pricing-card-feature"><span className="feature-icon text-[#F7C00A]">👉</span><span className="feature-text text-gray-700">{language === 'en' 
  ? "The turnkey solution to generate your first leads without complexity." 
  : "La solution clé en main pour générer vos premiers leads sans complexité."}</span></li>


              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' 
  ? "Choose this pack" 
  : "Choisir ce pack"
}</Link>
            </div>

            {/* Pack Expert PME */}
            <div className="pricing-card bg-white rounded-2xl shadow-xl p-8 border-2 border-[#CDB5D7]">
              <div className="pricing-card-header mb-6">
                <h3 className="pricing-card-title text-2xl font-bold mb-2 botler-text-navy">{language === 'en' 
  ? "Expert Pack PME" 
  : "Pack Expert PME"
}</h3>
                <div className="pricing-card-price text-4xl font-bold mb-2 botler-text-navy">49€<span className="text-lg text-gray-500 font-normal">{language === 'en' 
  ? "/month" 
  : "/mois"
}</span></div>
                <p className="pricing-card-note text-sm text-gray-600">{language === 'en' ? 'Built for growing small and mid-sized businesses' : 'Conçu pour les PME en croissance'}</p>
              </div>
              <ul className="pricing-card-features mb-8">
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Designed for small and medium-sized enterprises" 
  : "Pensé pour les petites et moyennes entreprises"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Smart filtering + advanced matching" 
  : "Filtrage intelligent + matching avancé"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Optimized for high-volume content" 
  : "Optimisé pour un contenu volumineux"}
</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Always customized to your brand image and multilingual" 
  : "Toujours personnalisé à votre image et multilingue"
} </span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Built-in sales assistant with alerts and automatic lead generation" 
  : "Assistant commercial intégré avec alertes et création automatique de prospects"
} </span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "1% commission on each sale completed entirely with Botler" 
  : "1% de commission sur chaque vente effectu\u00E9e enti\u00E8rement avec Botler"}
</span></li>
                <li className="pricing-card-feature"><span className="feature-icon text-[#F7C00A]">👉</span><span className="feature-text text-gray-700">{language === 'en' 
  ? "A robust bot, capable of handling a larger volume of requests with precision and reliability." 
  : "Un bot robuste, capable de gérer un volume plus important de demandes avec précision et fiabilité."
                }</span></li>


              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' 
  ? "Choose this pack" 
  : "Choisir ce pack"
              }</Link>
            </div>

            {/* Sur devis */}
            <div className="pricing-card bg-white rounded-2xl shadow-lg p-8 border border-[#CDB5D7]">
              <div className="pricing-card-header mb-6">
                <h3 className="pricing-card-title text-2xl font-bold mb-2 botler-text-navy">{language === 'en' 
  ? "Specific request or need" 
  : "Demande ou besoin spécifique"
}&nbsp;?</h3>
                <div className="pricing-card-price text-3xl font-bold mb-2 botler-text-navy">{language === 'en' 
  ? "On quotation" 
  : "Sur devis"
                }</div>
                <p className="pricing-card-note text-sm text-gray-700">{language === 'en' 
  ? "Customized solution tailored to your specific needs." 
  : "Solution personnalisée selon vos besoins spécifiques."
}</p>
              </div>
              <ul className="pricing-card-features mb-8">
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Tailor-made support" 
  : "Accompagnement sur-mesure"
 }</span></li>
                <li className="pricing-card-feature"><CheckCircle className="feature-icon text-[#F7C00A]" size={18} /><span className="feature-text text-gray-700">{language === 'en' 
  ? "Advanced features à la carte" 
  : "Fonctionnalités avancées à la carte"
 }</span></li>
              </ul>
              <Link to="/contact" className="w-full bg-white text-[#030259] border border-[#CDB5D7] py-3 px-6 rounded-lg font-semibold hover:bg-[#F7C00A] hover:text-[#030259] transition-colors text-center block mt-auto">{language === 'en' 
  ? "Request a quote" 
  : "Demander un devis"
}</Link>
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

export default Chatbots;

