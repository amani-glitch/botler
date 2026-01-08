import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check, MessageCircle, CreditCard, Package, MapPin, Users, TrendingUp } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import JsonLd from '../components/JsonLd';
import { generateServiceSchema } from '../utils/schemaUtils';
import { buildCanonicalUrl } from '../utils/seoUtils';
import { useChatbot, CHATBOT_IDS } from '../hooks/useChatbot';

const Boutique = () => {
  const { language } = useLanguage();
  
  // Intégration du chatbot spécifique pour les boutiques
  useChatbot(CHATBOT_IDS.BOUTIQUE, 'Boutique');

  const content = {
    fr: {
      meta: {
        title: "Botler™ pour les Boutiques & Commerçants | Assistant Commercial Intelligent",
        description: "Découvrez comment Botler™ transforme votre boutique avec l'achat direct via chat, Click & Collect simplifié et réponses instantanées personnalisées.",
        keywords: "chatbot commerce, assistant commercial, achat conversationnel, click and collect, boutique en ligne, vente instantanée"
      },
      hero: {
        emoji: "🛍️",
        title: "Botler360 pour les Boutiques & Commerçants",
        subtitle: "Botler™, expert du secteur du Commerce",
        tagline: "Votre assistant commercial pour vos clients",
        cta: "Voir Botler™ Commerce en action →"
      },
      highlights: [
        { icon: "💳", title: "Achat direct via le chat", bold: true },
        { icon: "✅", title: "Personnalisé à votre charte graphique", bold: false },
        { icon: "✅", title: "Réponses", subtitle: "instantanées et sur-mesure", bold: "Réponses" },
        { icon: "✅", title: "Click & Collect", subtitle: "simplifié", bold: "Click & Collect" }
      ],
      challenges: {
        title: "Les défis du secteur du Commerce",
        items: [
          {
            number: "1.",
            title: "L'exigence d'instantanéité",
            description: "Les clients attendent des réponses immédiates à leurs questions sur les produits, stocks et prix."
          },
          {
            number: "2.",
            title: "La conversion client ciblée",
            description: "Le processus d'achat traditionnel manque de fluidité, entraînant des abandons de panier ou de vente."
          },
          {
            number: "3.",
            title: "La gestion du catalogue et du stock",
            description: "Maintenir des informations produits précises et à jour, et les rendre facilement accessibles à l'acheteur."
          },
          {
            number: "4.",
            title: "Le service client chronophage",
            description: "Les questions répétitives sur les prix et la disponibilité accaparent le temps de vos équipes de vente."
          }
        ]
      },
      solutions: {
        title: "Nos solutions pour le Commerce",
        subtitle: "Découvrez comment Botler™ résout les problématiques spécifiques de votre secteur",
        items: [
          {
            icon: "✅",
            title: "Achat conversationnel intégré",
            description: "Le client peut finaliser son achat directement dans la fenêtre de chat, transformant instantanément la conversation en transaction.",
            highlight: "finaliser son achat directement dans la fenêtre de chat"
          },
          {
            icon: "✅",
            title: "Réponses précises",
            description: "Grâce à un matching intelligent (Pack Expert/PME), Botler™ donne des informations ultra-précises sur la disponibilité (taille, couleur) et le prix.",
            highlight: "matching intelligent"
          },
          {
            icon: "✅",
            title: "Simplification du Click & Collect",
            description: "Fluidifiez l'option de retrait en magasin (Click & Collect) et les services disponibles directement via le chatbot.",
            highlight: "retrait en magasin"
          },
          {
            icon: "✅",
            title: "Génération de contacts qualifiés",
            description: "Recevez un email d'alerte quand un client manifeste un intérêt ou demande à être recontacté, transformant les conversations en prospects qualifiés.",
            highlight: "email d'alerte"
          }
        ]
      },
      useCases: {
        title: "Cas d'utilisation",
        categories: [
          {
            emoji: "📍",
            title: "Informations pratiques",
            items: [
              "Horaires d'ouverture / Accès",
              "Services disponibles en boutique",
              "Logistique : retours et garantie"
            ]
          },
          {
            emoji: "🛍️",
            title: "Achat direct et Click & Collect",
            items: [
              { text: "Achat immédiat via le chat", bold: true },
              "Vérification de stock et prix",
              { text: "Confirmation et instructions Click & Collect", bold: "Click & Collect" }
            ]
          },
          {
            emoji: "🤝",
            title: "Assistance Commerciale",
            items: [
              { text: "Prise de rendez-vous", detail: "(avec un vendeur)", bold: "Prise de rendez-vous" },
              { text: "Envoi d'email d'intérêt", detail: "aux équipes de vente", bold: "Envoi d'email d'intérêt" },
              "Réclamations et feedback client"
            ]
          }
        ]
      },
      stats: {
        title: "Des résultats mesurables",
        market: [
          { value: "78%", label: "des acheteurs en ligne utilisent un outil instantané avant l'achat" },
          { value: "62%", label: "font confiance aux recommandations du chatbot" }
        ],
        performance: {
          title: "Indicateurs de performance :",
          items: [
            { value: "< 2s", label: "temps de réponse moyen de Botler™" },
            { value: "95%", label: "de résolution au premier contact" },
            { value: "99.9%", label: "de disponibilité garantie" },
            { value: "4.8/5", label: "de satisfaction client" }
          ]
        }
      }
    },
    en: {
      meta: {
        title: "Botler™ for Retail & Shops | Smart Sales Assistant",
        description: "Discover how Botler™ transforms your shop with direct chat purchases, simplified Click & Collect and instant personalized responses.",
        keywords: "retail chatbot, sales assistant, conversational commerce, click and collect, online shop, instant sales"
      },
      hero: {
        emoji: "🛍️",
        title: "Botler360 for Retail & Shops",
        subtitle: "Botler™, retail sector expert",
        tagline: "Your commercial assistant for your customers",
        cta: "See Botler™ Commerce in action →"
      },
      highlights: [
        { icon: "💳", title: "Direct purchase via chat", bold: true },
        { icon: "✅", title: "Customized to your brand", bold: false },
        { icon: "✅", title: "Instant", subtitle: "custom responses", bold: "Instant" },
        { icon: "✅", title: "Simplified", subtitle: "Click & Collect", bold: "Simplified" }
      ],
      challenges: {
        title: "Retail Sector Challenges",
        items: [
          {
            number: "1.",
            title: "The demand for instant responses",
            description: "Customers expect immediate answers to their questions about products, stock and prices."
          },
          {
            number: "2.",
            title: "Targeted customer conversion",
            description: "Traditional purchasing process lacks fluidity, leading to cart or sale abandonment."
          },
          {
            number: "3.",
            title: "Catalog and inventory management",
            description: "Maintaining accurate, up-to-date product information and making it easily accessible to buyers."
          },
          {
            number: "4.",
            title: "Time-consuming customer service",
            description: "Repetitive questions about prices and availability consume your sales team's time."
          }
        ]
      },
      solutions: {
        title: "Our Commerce Solutions",
        subtitle: "Discover how Botler™ solves your sector-specific challenges",
        items: [
          {
            icon: "✅",
            title: "Integrated conversational commerce",
            description: "Customers can complete purchases directly in the chat window, instantly turning conversation into transaction.",
            highlight: "complete purchases directly in the chat window"
          },
          {
            icon: "✅",
            title: "Precise answers",
            description: "Through intelligent matching (Expert/SME Pack), Botler™ provides ultra-precise information on availability (size, color) and pricing.",
            highlight: "intelligent matching"
          },
          {
            icon: "✅",
            title: "Simplified Click & Collect",
            description: "Streamline in-store pickup (Click & Collect) options and available services directly via chatbot.",
            highlight: "in-store pickup"
          },
          {
            icon: "✅",
            title: "Qualified lead generation",
            description: "Receive email alerts when customers show interest or request callback, turning conversations into qualified prospects.",
            highlight: "email alerts"
          }
        ]
      },
      useCases: {
        title: "Use Cases",
        categories: [
          {
            emoji: "📍",
            title: "Practical Information",
            items: [
              "Opening hours / Access",
              "Available in-store services",
              "Logistics: returns and warranty"
            ]
          },
          {
            emoji: "🛍️",
            title: "Direct Purchase & Click & Collect",
            items: [
              { text: "Instant purchase via chat", bold: true },
              "Stock and price verification",
              { text: "Click & Collect confirmation and instructions", bold: "Click & Collect" }
            ]
          },
          {
            emoji: "🤝",
            title: "Sales Assistance",
            items: [
              { text: "Appointment booking", detail: "(with sales staff)", bold: "Appointment booking" },
              { text: "Interest email", detail: "to sales teams", bold: "Interest email" },
              "Customer complaints and feedback"
            ]
          }
        ]
      },
      stats: {
        title: "Measurable Results",
        market: [
          { value: "78%", label: "of online shoppers use instant tools before purchasing" },
          { value: "62%", label: "trust chatbot recommendations" }
        ],
        performance: {
          title: "Performance indicators:",
          items: [
            { value: "< 2s", label: "average Botler™ response time" },
            { value: "95%", label: "first contact resolution" },
            { value: "99.9%", label: "guaranteed availability" },
            { value: "4.8/5", label: "customer satisfaction" }
          ]
        }
      }
    }
  };

  const t = content[language] || content.fr;

  // Schema markup pour le SEO
  const serviceSchema = generateServiceSchema({
    name: t.meta.title,
    description: t.meta.description,
    provider: {
      name: 'Botler360',
      url: 'https://www.botler360.com'
    },
    areaServed: 'FR',
    availableChannel: {
      url: 'https://www.botler360.com/boutique'
    }
  });

  return (
    <>
      <Helmet>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="keywords" content={t.meta.keywords} />
        <link rel="canonical" href={buildCanonicalUrl('/boutique')} />
        
        {/* Open Graph */}
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={buildCanonicalUrl('/boutique')} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={t.meta.title} />
        <meta name="twitter:description" content={t.meta.description} />
      </Helmet>

      <JsonLd data={serviceSchema} />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                Sector Retail & Shops
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[#030259]">
                {t.hero.emoji} {t.hero.title}
              </h1>
              <hr className="border-t-2 border-gray-300 my-8 mx-auto max-w-4xl" />
              
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-[#030259]">
                {t.hero.subtitle}
              </h2>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                {t.hero.tagline}
              </p>

              {/* Highlights Grid */}
              <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-4xl mx-auto">
                {t.highlights.map((highlight, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 p-4 rounded-lg text-left shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{highlight.icon}</span>
                      <div>
                        <p className="text-[#030259]">
                          {highlight.bold && typeof highlight.title === 'string' ? (
                            <>
                              <span className="font-bold">{highlight.bold}</span>
                              {highlight.title.replace(highlight.bold, '')}
                            </>
                          ) : (
                            <span className={highlight.bold === true ? 'font-bold' : ''}>
                              {highlight.title}
                            </span>
                          )}
                          {highlight.subtitle && (
                            <span> {highlight.subtitle}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/contact"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-[#030259] font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-xl"
              >
                {t.hero.cta}
              </Link>
            </div>
          </div>
        </section>

        {/* Challenges Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-2">
              {t.challenges.title}
            </h2>
            
            <div className="space-y-6 mt-8">
              {t.challenges.items.map((challenge, index) => (
                <div key={index}>
                  <h3 className="font-bold text-[#030259] text-lg mb-2">
                    {challenge.number} {challenge.title}
                  </h3>
                  {challenge.description && (
                    <p className="text-gray-700 ml-6">{challenge.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-gray-200 my-0" />

        {/* Solutions Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-2">
              {t.solutions.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {t.solutions.subtitle}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {t.solutions.items.map((solution, index) => (
                <div
                  key={index}
                  className="border border-gray-300 p-6 rounded-lg"
                >
                  <h3 className="font-bold text-lg text-[#030259] mb-3">
                    {solution.icon} {solution.title}
                  </h3>
                  <p className="text-gray-700">
                    {solution.highlight ? (
                      <>
                        {solution.description.split(solution.highlight)[0]}
                        <span className="font-bold">{solution.highlight}</span>
                        {solution.description.split(solution.highlight)[1]}
                      </>
                    ) : (
                      solution.description
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-gray-200 my-0" />

        {/* Use Cases Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-8">
              {t.useCases.title}
            </h2>

            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <div className="grid md:grid-cols-3 divide-x divide-gray-300">
                {t.useCases.categories.map((category, index) => (
                  <div key={index} className="p-6">
                    <h3 className="font-bold text-lg text-[#030259] mb-6 flex items-center gap-2">
                      <span className="text-2xl">{category.emoji}</span>
                      {category.title}
                    </h3>
                    <ul className="space-y-4">
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="text-gray-700">
                          {typeof item === 'string' ? (
                            <span>* {item}</span>
                          ) : (
                            <span>
                              * {item.bold && typeof item.text === 'string' ? (
                                <>
                                  <span className="font-bold">{item.bold}</span>
                                  {item.text.replace(item.bold, '')}
                                </>
                              ) : (
                                <span className={item.bold === true ? 'font-bold' : ''}>
                                  {item.text}
                                </span>
                              )}
                              {item.detail && (
                                <span className="text-gray-600"> {item.detail}</span>
                              )}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <hr className="border-t-2 border-gray-200 my-0" />

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-8">
              {t.stats.title}
            </h2>

            {/* Market Stats */}
            <div className="border border-gray-300 rounded-lg overflow-hidden mb-8">
              <div className="grid md:grid-cols-6 divide-x divide-gray-300">
                {t.stats.market.map((stat, index) => (
                  <React.Fragment key={index}>
                    <div className="p-6 text-center">
                      <div className="text-3xl font-bold text-[#030259]">{stat.value}</div>
                    </div>
                    <div className="md:col-span-2 p-6 flex items-center">
                      <p className="text-gray-700">{stat.label}</p>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Performance Stats */}
            <h3 className="text-xl font-bold text-[#030259] mb-4">
              {t.stats.performance.title}
            </h3>
            <div className="border border-gray-300 rounded-lg overflow-hidden">
              <div className="grid md:grid-cols-4 divide-x divide-gray-300">
                {t.stats.performance.items.map((stat, index) => (
                  <div key={index} className="p-6">
                    <div className="text-3xl font-bold text-[#030259] mb-3">{stat.value}</div>
                    <p className="text-gray-700 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-100 border border-yellow-300 px-6 py-3 rounded-lg mb-8">
              <MessageCircle className="w-5 h-5 text-yellow-700" />
              <span className="text-yellow-800 font-medium">
                {language === 'fr' 
                  ? 'Cliquez sur le chatbot en bas à droite pour tester l\'achat direct !' 
                  : 'Click the chatbot in the bottom right to test direct purchase!'}
              </span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-6">
              {language === 'fr' ? 'Prêt à transformer votre boutique ?' : 'Ready to transform your shop?'}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {language === 'fr'
                ? 'Découvrez comment Botler™ peut augmenter vos ventes et améliorer l\'expérience client.'
                : 'Discover how Botler™ can increase your sales and improve customer experience.'}
            </p>
            <Link
              to="/contact"
              className="inline-block bg-[#f97316] hover:bg-[#ea580c] text-white font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-xl"
            >
              {language === 'fr' ? 'Demander une démo personnalisée' : 'Request a personalized demo'}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Boutique;
