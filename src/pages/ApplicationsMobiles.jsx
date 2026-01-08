import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import JsonLd from '../components/JsonLd';
import { generateServiceSchema, generateFAQSchema } from '../utils/schemaUtils';
import { buildCanonicalUrl } from '../utils/seoUtils';

const mobileAppContent = {
  fr: {
    hero: {
      title: 'Votre application mobile, prête en 7 jours.',
      subtitle: 'Pour seulement 249€.',
      description:
        "Une technologie premium, enfin à la portée des petites structures, créateurs et indépendants.",
      cta: 'Demander mon application',
      badge: 'LA TRANSITION NUMÉRIQUE, C\'EST POUR TOUT LE MONDE'
    },
    highlights: [
      {
        emoji: '💰',
        title: "L'app la moins chère du marché",
        description: '249€ pour la création. Pas d\'abonnement caché chez nous.'
      },
      {
        emoji: '⚡',
        title: 'Livraison express',
        description: 'En ligne en une semaine maximum.'
      },
      {
        emoji: '🔍',
        title: 'Transparence totale',
        description: 'Paiement unique pour l\'app à vie (seuls les frais officiels des stores restent à votre charge).'        
      },
      {
        emoji: '✅',
        title: 'Zéro risque',
        description: 'Vous testez votre app réelle AVANT de payer.'
      }
    ],
    benefits: {
      title: 'Pourquoi une application mobile ?',
      subtitle:
        'Grâce à Botler360, plus besoin de budget de 5000+ € pour avoir votre propre application.',
      items: [
        {
          emoji: '📲',
          title: 'Push Notifications',
          description: 'Communiquez directement avec vos clients via des notifications personnalisées.'
        },
        {
          emoji: '💝',
          title: 'Fidélisation',
          description: 'Gardez vos clients engagés avec une présence permanente sur leur téléphone.'
        },
        {
          emoji: '📴',
          title: 'Disponibilité Offline',
          description: 'Vos contenus accessibles même sans connexion internet.'
        },
        {
          emoji: '🎨',
          title: 'Image Professionnelle',
          description: 'Renforcez votre crédibilité avec une application à votre marque.'
        },
        {
          emoji: '🚀',
          title: 'Accès Direct',
          description: "Présence sur l'écran d'accueil de vos clients pour un accès instantané."        
        },
        {
          emoji: '📊',
          title: 'Meilleur Engagement',
          description: 'Taux d\'engagement supérieur à un site web classique.'
        }
      ]
    },
    promise: {
      title: 'Pourquoi Botler360 ?',
      subtitle: '',
      items: [
        {
          emoji: '💰',
          title: 'Les moins chers du marché',
          description: '249€ à vie, là où d\'autres facturent des milliers d\'euros ou des abonnements mensuels.'
        },
        {
          emoji: '📱',
          title: 'App native iOS + Android',
          description: 'Applications compatibles avec Apple et Android.'
        },
        {
          emoji: '⚡',
          title: '1 semaine max pour la livraison',
          description: 'Votre application prête en 7 jours maximum.'
        },
        {
          emoji: '🎨',
          title: '100% personnalisée',
          description: 'À votre marque, vos couleurs, votre identité.'
        },
        {
          emoji: '✅',
          title: 'Testez avant de payer',
          description: 'Vous voyez une version complète avant tout engagement financier.'
        },
        {
          emoji: '🛟',
          title: 'Support inclus',
          description: 'Accompagnement et maintenance compris dans le prix.'
        },
        {
          emoji: '🔧',
          title: 'Technologie stable et évolutive',
          description: 'Solution fiable et pérenne.'
        },
        {
          emoji: '⭐',
          title: 'Expérience validée',
          description: 'Déjà utilisé par des agences, domaines viticoles, commerces, offices de tourisme...'
        },
        {
          emoji: '🏆',
          title: 'Propriété garantie',
          description: 'Votre app est publiée sur VOS comptes stores (Apple & Google).'
        }
      ]
    },
    deliverables: {
      title: 'Ce que vous obtenez pour 249€',
      subtitle: 'Payé une fois. Valable à vie. Pas d\'abonnement, pas de frais cachés.',
      items: [
        { emoji: '🏪', text: 'Aide au déploiement App Store + Play Store' },
        { emoji: '📲', text: 'Push notifications (500 000 / mois)' },
        { emoji: '✏️', text: 'Gestion de contenu simple' },
        { emoji: '🗺️', text: 'Cartes intéractives' },
        { emoji: '📝', text: 'Formulaires de contact' },
        { emoji: '🔗', text: 'Connexions externes (YouTube, blog, calendriers...)' },
        { emoji: '👤', text: 'Espace membre et favoris' },
        { emoji: '🤖', text: 'Chatbot Botler 1 mois offert' },
        { emoji: '🎨', text: 'Templates design professionnels' },
        { emoji: '🛟', text: 'Support + maintenance' },
        { emoji: '🔍', text: 'SEO interne optimisé' },
        { emoji: '📊', text: 'Statistiques et analytics' },
        { emoji: '🌍', text: 'Compatibilité multi-langues' }
      ]
    },
    capabilities: {
      title: 'Tout ce dont vous avez besoin',
      items: [
        {
          emoji: '📝',
          title: 'Contenu toujours à jour',
          description: 'Mettez à jour votre contenu facilement grâce à notre équipe.'
        },
        {
          emoji: '📸',
          title: 'Galerie & Vidéos',
          description: 'Présentez vos produits et services avec des médias riches.'
        },
        {
          emoji: '🛒',
          title: 'E-commerce simple',
          description: 'Vendez vos produits ou abonnements directement dans l\'app.'
        },
        {
          emoji: '📊',
          title: 'CRM Ready',
          description: 'Gérez vos contacts et relations clients efficacement.'
        },
        {
          emoji: '📍',
          title: 'Notifications géolocalisées',
          description: 'Envoyez des messages ciblés selon la localisation.'
        },
        {
          emoji: '📅',
          title: 'Calendrier & Réservation',
          description: 'Permettez à vos clients de réserver directement.'
        },
        {
          emoji: '👑',
          title: 'Espace VIP',
          description: 'Créez des contenus exclusifs pour vos membres premium.'
        },
        {
          emoji: '💬',
          title: 'Communauté',
          description: 'Chat intégré et système de commentaires pour l\'engagement.'
        }
      ]
    },
    steps: {
      title: 'Votre app en 3 étapes',
      items: [
        {
          title: 'Vous nous dites ce que vous voulez',
          description: 'Remplissez notre formulaire de contact avec vos besoins et votre vision.'
        },
        {
          title: 'Nous créons votre app en 7 jours',
          description: 'Notre équipe développe votre application personnalisée en une semaine maximum.'
        },
        {
          title: 'Vous validez → vous payez',
          description: 'Testez votre app complète. Si elle vous convient, vous payez 249€ une seule fois.'
        }
      ]
    },
    sectors: {
      title: 'Des apps pour tous les secteurs',
      items: [
        {
          emoji: '✈️',
          title: 'Agences de voyage',
          quote: '"Une app qui facilite la découverte de nos circuits et la réservation."'
        },
        {
          emoji: '🍷',
          title: 'Domaines viticoles',
          quote: '"Nos visiteurs peuvent maintenant explorer notre domaine via leur téléphone."'
        },
        {
          emoji: '🏪',
          title: 'Commerces',
          quote: '"Fidélisation client améliorée grâce aux notifications de nos offres."'
        },
        {
          emoji: '🗺️',
          title: 'Offices de tourisme',
          quote: '"Toutes les infos touristiques accessibles offline pour nos visiteurs."'
        },
        {
          emoji: '🤝',
          title: 'Associations',
          quote: '"Communication simplifiée avec nos membres via l\'application."'
        },
        {
          emoji: '🏠',
          title: 'Immobilier',
          quote: '"Nos biens immobiliers présentés de manière professionnelle et interactive."'
        }
      ]
    },
    faq: [
      {
        question: 'Est-ce vraiment 249€ pour toujours ?',
        answer: 'Oui ! 249€ payés une seule fois, sans abonnement mensuel ou annuel. Votre application reste active à vie.'
      },
      {
        question: 'Combien de temps pour recevoir mon app ?',
        answer: 'Maximum 7 jours ouvrés. Nous nous engageons à livrer votre application en une semaine.'
      },
      {
        question: 'Puis-je tester avant de payer ?',
        answer: 'Absolument ! Vous recevez une version complète de votre application à tester. Vous ne payez que si vous êtes satisfait.'
      },
      {
        question: 'Est-ce que je peux la mettre à jour moi-même ?',
        answer: 'Oui, vous disposez d\'une interface simple pour gérer votre contenu, vos images, vos actualités, etc.'
      },
      {
        question: 'Est-ce compatible iPhone + Android ?',
        answer: 'Oui, votre application fonctionne sur iOS (App Store) et Android (Play Store) sans surcoût.'
      },
      {
        question: 'Et si je n\'ai pas beaucoup de contenu ?',
        answer: 'Pas de problème ! Nous vous aidons à structurer votre contenu et à créer une application cohérente même avec peu de matériel de départ.'
      },
      {
        question: 'Quelles options existent ?',
        answer: 'Vous pouvez ajouter des fonctionnalités supplémentaires comme le e-commerce avancé, des intégrations spécifiques, ou des modules personnalisés. Contactez-nous pour un devis.'
      },
      {
        question: 'Est-ce adapté aux petites structures ?',
        answer: 'C\'est exactement notre cible ! Nous avons créé cette offre pour rendre les applications mobiles accessibles aux TPE, PME, associations, et indépendants.'
      }
    ],
    cta: {
      title: 'Prêt à avoir votre application mobile ?',
      subtitle: 'Rejoignez les centaines de structures qui ont déjà fait le choix de Botler360',
      button: 'Demander mon application'
    },
    seo: {
      title: 'Applications mobiles | Botler 360',
      description:
        'Application mobile iOS & Android prête en 7 jours pour 249€ : push notifications, contenus offline, e-commerce, support inclus et test avant paiement.',
      serviceName: 'Application mobile Botler 360',
      serviceDescription:
        "Création d'une application mobile native iOS et Android à 249€, livraison en 7 jours, push notifications illimitées et support inclus."
    }
  }
};

const ApplicationsMobiles = () => {
  const { language } = useLanguage();
  const page = mobileAppContent[language] ?? mobileAppContent.fr;
  const canonicalUrl = buildCanonicalUrl('/applications-mobiles');
  const appendLangParam = (url, lang) => {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('lang', lang);
      return parsed.toString();
    } catch (error) {
      return url;
    }
  };
  const alternateUrls = {
    fr: appendLangParam(canonicalUrl, 'fr'),
    en: appendLangParam(canonicalUrl, 'en'),
    xDefault: canonicalUrl
  };

  const schema = generateServiceSchema({
    name: page.seo.serviceName,
    url: 'https://www.botler360.com/applications-mobiles',
    description: page.seo.serviceDescription,
    provider: 'Botler 360',
    image: 'https://www.botler360.com/BG.png',
    offers: {
      price: '249',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      ratingValue: 4.9,
      reviewCount: 68
    }
  });

  const faqSchema = generateFAQSchema({ questions: page.faq });

  // Digital Hawk Chatbot initialization
  useEffect(() => {
    // Load CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
    document.head.appendChild(link);

    // Load Script
    const script = document.createElement('script');
    script.src = 'https://chatbot-bestoftours.fly.dev/chatbot.js';
    script.async = true;

    script.onload = () => {
      if (typeof window.DigitalHawkChatbot === 'function') {
        window.DigitalHawkChatbot_id = 'Bf0ItpoUThbjcLsrPuiI';
        window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';
        
        const digitalhawk_chatbot_container = document.createElement('div');
        digitalhawk_chatbot_container.id = 'digitalhawk-chatbot-container';
        document.body.appendChild(digitalhawk_chatbot_container);
        
        window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
      }
    };

    document.body.appendChild(script);

    // Cleanup function
    return () => {
      // Remove chatbot container
      const container = document.getElementById('digitalhawk-chatbot-container');
      if (container) {
        container.remove();
      }
      
      // Remove all chatbot related elements
      const chatbotWidget = document.querySelector('.digitalhawk-chatbot-widget');
      if (chatbotWidget) {
        chatbotWidget.remove();
      }
      
      const chatbotButton = document.querySelector('.digitalhawk-chatbot-button');
      if (chatbotButton) {
        chatbotButton.remove();
      }
      
      // Remove script
      if (script.parentNode) {
        script.remove();
      }
      
      // Remove CSS
      if (link.parentNode) {
        link.remove();
      }
      
      // Clean up global variables
      delete window.DigitalHawkChatbot_id;
      delete window.DigitalHawkChatbot_baseUrl;
      delete window.DigitalHawkChatbot;
    };
  }, []);

  return (
    <div className="fade-in bg-gradient-to-b from-[#fff9ed] via-white to-white">
      <Helmet>
        <title>{page.seo.title}</title>
        <meta name="description" content={page.seo.description} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="fr-FR" href={alternateUrls.fr} />
        <link rel="alternate" hrefLang="en-GB" href={alternateUrls.en} />
        <link rel="alternate" hrefLang="x-default" href={alternateUrls.xDefault} />
      </Helmet>

      <JsonLd data={schema} />
      <JsonLd data={faqSchema} />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fbbf24] opacity-60" aria-hidden="true"></div>
        <div className="relative max-w-6xl mx-auto text-center space-y-6">
          <span className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#030259] bg-white/90 rounded-full shadow-md">
            {page.hero.badge}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#030259] leading-tight">
            {page.hero.title}
            <br />
            <span className="text-[#f97316]">{page.hero.subtitle}</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-[#030259]/80 leading-relaxed font-medium">
            {page.hero.description}
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#030259] text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:shadow-xl hover:bg-[#030259]/90 hover:scale-105 transition-all duration-300"
          >
            {page.hero.cta}
          </Link>
        </div>
      </section>

      {/* Highlights Section - LES BÉNÉFICES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="sr-only">Les bénéfices</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {page.highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl shadow-md p-6 border border-[#fef3c7] hover:shadow-xl hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-bold text-[#030259] mb-2 leading-snug">{item.title}</h3>
                <p className="text-[#030259]/75 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - POURQUOI UNE APPLICATION MOBILE */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/70">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259]">{page.benefits.title}</h2>
            <p className="text-[#030259]/70 max-w-3xl mx-auto text-base md:text-lg">{page.benefits.subtitle}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.benefits.items.map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-100 text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-base font-bold text-[#030259] mb-2">{item.title}</h3>
                <p className="text-[#030259]/75 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise Section - POURQUOI BOTLER360 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259] text-center">{page.promise.title}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.promise.items.map((item) => (
              <div key={item.title} className="bg-gradient-to-br from-white to-[#fffbf0] rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-[#fde68a]/40 text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-base font-bold text-[#030259] mb-2">{item.title}</h3>
                <p className="text-[#030259]/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables Section - CE QUE VOUS OBTENEZ POUR 249€ */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259]">{page.deliverables.title}</h2>
            <p className="text-[#030259]/70 text-base">{page.deliverables.subtitle}</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {page.deliverables.items.map((item) => (
              <div key={item.text} className="flex items-center gap-3 bg-[#f8fafc] rounded-xl px-5 py-3 shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300">
                <span className="text-2xl flex-shrink-0">{item.emoji}</span>
                <span className="text-[#030259]/85 text-sm md:text-base font-medium">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Section - TOUT CE DONT VOUS AVEZ BESOIN */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#fff7ed]">
        <div className="max-w-6xl mx-auto space-y-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259] text-center">{page.capabilities.title}</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {page.capabilities.items.map((item) => (
              <div key={item.title} className="bg-white/90 backdrop-blur rounded-xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-white/60 text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-base font-bold text-[#030259] mb-2">{item.title}</h3>
                <p className="text-[#030259]/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps Section - SIMPLE ET RAPIDE */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center">
            <p className="text-xs uppercase tracking-wider text-[#030259]/60 mb-2 font-bold">SIMPLE ET RAPIDE</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259]">{page.steps.title}</h2>
          </div>
          <ol className="space-y-6">
            {page.steps.items.map((item, index) => (
              <li key={item.title} className="bg-white rounded-2xl shadow-md p-6 flex gap-5 items-start border border-gray-100 hover:shadow-lg hover:scale-105 transition-all duration-300">
                <span className="text-3xl font-extrabold text-[#f97316] w-12 flex-shrink-0">{index + 1}</span>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-[#030259]">{item.title}</h3>
                  <p className="text-[#030259]/75 text-sm md:text-base leading-relaxed">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sectors Section - ILS NOUS FONT CONFIANCE */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="text-center">
            <p className="text-xs uppercase tracking-wider text-[#030259]/60 mb-2 font-bold">ILS NOUS FONT CONFIANCE</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259]">{page.sectors.title}</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {page.sectors.items.map((item) => (
              <div key={item.title} className="bg-gradient-to-br from-white via-[#fffaf0] to-[#fef3c7] rounded-2xl p-6 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 border border-[#fde68a]/40 text-center">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <h3 className="text-base font-bold text-[#030259] mb-3">{item.title}</h3>
                <p className="text-[#030259]/70 italic text-sm leading-relaxed">{item.quote}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - QUESTIONS FRÉQUENTES */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center">
            <p className="text-xs uppercase tracking-wider text-[#030259]/60 mb-2 font-bold">QUESTIONS FRÉQUENTES</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259]">FAQ</h2>
          </div>
          <div className="space-y-4">
            {page.faq.map((item, index) => (
              <details
                key={item.question}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow group"
                open={index === 0}
              >
                <summary className="font-bold text-base text-[#030259] cursor-pointer flex items-center justify-between group-hover:text-[#f97316] transition-colors">
                  <span>{item.question}</span>
                  <span className="text-[#f97316] ml-2">▼</span>
                </summary>
                <p className="mt-4 text-[#030259]/75 leading-relaxed text-sm md:text-base">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fbbf24] rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#030259] mb-4">{page.cta.title}</h2>
          <p className="text-[#030259]/80 mb-8 text-lg leading-relaxed">{page.cta.subtitle}</p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center bg-[#030259] text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:bg-[#030259]/90 hover:scale-105 transition-all duration-300"
          >
            {page.cta.button}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ApplicationsMobiles;
