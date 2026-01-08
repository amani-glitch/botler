import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Globe, Zap, Heart, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import JsonLd from '../components/JsonLd';
import { generateServiceSchema } from '../utils/schemaUtils';
import { buildCanonicalUrl } from '../utils/seoUtils';

const DemoWebsites = () => {
  const { language } = useLanguage();

  const content = {
    fr: {
      meta: {
        title: "Démos Sites Web | Botler360 - Sites Professionnels en quelques jours",
        description: "Découvrez nos sites web professionnels créés avec l'IA, optimisés pour Google et livrés en quelques jours pour seulement 249€.",
        keywords: "site web démo, création site internet, IA web design, site professionnel, e-commerce, blog, B2B"
      },
      hero: {
        badge: "LA TRANSITION NUMÉRIQUE, C'EST POUR TOUT LE MONDE",
        title: "Explorez nos sites web",
        description: "Découvrez une sélection de sites web, conçus avec l'IA et livrés en quelques jours. Ces démos illustrent la puissance, la rapidité et la diversité des solutions que Botler360 peut déployer pour votre activité.",
        cta: "Démarrer mon site internet"
      },
      realisations: {
        title: "Nos réalisations",
        subtitle: "Des sites web professionnels créés avec l'IA, optimisés pour gagner en visibilité sur Google et toutes les plateformes d'IA.",
        items: [
          {
            id: "ecommerce",
            badge: "🛒 E-Commerce",
            title: "Site E-Commerce B2C",
            description: "Optimisé pour la conversion mobile",
            image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop",
            demoUrl: "https://demo-ecommerce.botler360.com"
          },
          {
            id: "legal",
            badge: "⚖️ Services B2B",
            title: "Plateforme de Services Juridiques",
            description: "Design minimaliste et statutaire",
            image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
            demoUrl: "https://demo-legal.botler360.com"
          },
          {
            id: "blog",
            badge: "📝 Blog IA",
            title: "Blog de Niche IA",
            description: "Interface éditoriale moderne",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
            demoUrl: "https://demo-blog.botler360.com"
          },
          {
            id: "b2b",
            badge: "💼 Services B2B",
            title: "Plateforme B2B Services",
            description: "Solutions professionnelles sur mesure",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
            demoUrl: "https://demo-b2b.botler360.com"
          }
        ]
      },
      excellence: {
        title: "L'excellence Botler360, pour tous.",
        items: [
          {
            icon: "⚡️",
            title: "Rapidité",
            description: "Nos sites sont prêts en quelques jours, pas en plusieurs semaines."
          },
          {
            icon: "💡",
            title: "Simplicité",
            description: "On rend la tech simple, même pour ceux qui n'y connaissent rien."
          },
          {
            icon: "💚",
            title: "Accessibilité",
            description: "Parce que tout le monde devrait accéder aux outils digitaux, peu importe le budget."
          }
        ]
      },
      pricing: {
        title: "249€ tout inclus",
        description: "Prix unique. Hébergement 1 an inclus. Chatbot offert le premier mois. Zéro compétence technique requise.",
        features: [
          "✅ Clé en main",
          "✅ Livré rapidement",
          "✅ Design moderne"
        ]
      },
      cta: {
        title: "Ne vous contentez pas d'une démo",
        description: "Lancez la création d'un site sur mesure, adapté à vos objectifs, dès aujourd'hui.",
        button: "Demander mon site internet"
      }
    },
    en: {
      meta: {
        title: "Website Demos | Botler360 - Professional Sites in Days",
        description: "Discover our professional websites created with AI, optimized for Google and delivered in days for only €249.",
        keywords: "website demo, website creation, AI web design, professional site, e-commerce, blog, B2B"
      },
      hero: {
        badge: "DIGITAL TRANSFORMATION IS FOR EVERYONE",
        title: "Explore our websites",
        description: "Discover a selection of websites, designed with AI and delivered in days. These demos illustrate the power, speed and diversity of solutions that Botler360 can deploy for your business.",
        cta: "Start my website"
      },
      realisations: {
        title: "Our achievements",
        subtitle: "Professional websites created with AI, optimized to gain visibility on Google and all AI platforms.",
        items: [
          {
            id: "ecommerce",
            badge: "🛒 E-Commerce",
            title: "B2C E-Commerce Site",
            description: "Optimized for mobile conversion",
            image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop",
            demoUrl: "https://demo-ecommerce.botler360.com"
          },
          {
            id: "legal",
            badge: "⚖️ B2B Services",
            title: "Legal Services Platform",
            description: "Minimalist and statutory design",
            image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
            demoUrl: "https://demo-legal.botler360.com"
          },
          {
            id: "blog",
            badge: "📝 AI Blog",
            title: "AI Niche Blog",
            description: "Modern editorial interface",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
            demoUrl: "https://demo-blog.botler360.com"
          },
          {
            id: "b2b",
            badge: "💼 B2B Services",
            title: "B2B Services Platform",
            description: "Custom professional solutions",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
            demoUrl: "https://demo-b2b.botler360.com"
          }
        ]
      },
      excellence: {
        title: "Botler360 excellence, for everyone.",
        items: [
          {
            icon: "⚡️",
            title: "Speed",
            description: "Our sites are ready in days, not weeks."
          },
          {
            icon: "💡",
            title: "Simplicity",
            description: "We make tech simple, even for those who know nothing about it."
          },
          {
            icon: "💚",
            title: "Accessibility",
            description: "Because everyone should have access to digital tools, regardless of budget."
          }
        ]
      },
      pricing: {
        title: "€249 all inclusive",
        description: "Single price. 1 year hosting included. Chatbot offered the first month. Zero technical skills required.",
        features: [
          "✅ Turnkey",
          "✅ Delivered quickly",
          "✅ Modern design"
        ]
      },
      cta: {
        title: "Don't settle for a demo",
        description: "Launch the creation of a custom site, adapted to your goals, today.",
        button: "Request my website"
      }
    }
  };

  const t = content[language] || content.fr;

  const serviceSchema = generateServiceSchema({
    name: 'Démonstration Sites Web Botler360',
    url: 'https://www.botler360.com/demo-websites',
    description: t.meta.description,
    provider: 'Botler 360',
    image: 'https://www.botler360.com/demo-ecommerce.png',
    offers: {
      price: '249',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock'
    }
  });

  return (
    <div className="fade-in">
      <Helmet>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="keywords" content={t.meta.keywords} />
        <link rel="canonical" href={buildCanonicalUrl('/demo-websites')} />
        
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:url" content={buildCanonicalUrl('/demo-websites')} />
        <meta property="og:type" content="website" />
        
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
              <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-xs md:text-sm font-bold uppercase tracking-wider mb-6">
                {t.hero.badge}
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[#030259]">
                {t.hero.title}
              </h1>
              
              <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
                {t.hero.description}
              </p>

              <Link
                to="/websites"
                className="inline-block bg-yellow-400 hover:bg-yellow-500 text-[#030259] font-bold px-8 py-4 rounded-lg transition-all transform hover:scale-105 shadow-xl"
              >
                {t.hero.cta} <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Réalisations Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-4 text-center">
              {t.realisations.title}
            </h2>
            <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
              {t.realisations.subtitle}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              {t.realisations.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-[#030259]">
                        {item.badge}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-[#030259] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Excellence Section */}
        <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-12 text-center">
              {t.excellence.title}
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {t.excellence.items.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow text-center"
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-[#030259] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-4">
              {t.pricing.title}
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              {t.pricing.description}
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {t.pricing.features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-green-50 text-green-800 px-6 py-3 rounded-full font-semibold"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fbbf24]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#030259] mb-4">
              {t.cta.title}
            </h2>
            <p className="text-lg text-[#030259]/80 mb-8">
              {t.cta.description}
            </p>

            <Link
              to="/websites"
              className="inline-block bg-[#030259] text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl hover:bg-[#030259]/90 hover:scale-105 transition-all duration-300"
            >
              {t.cta.button} <ArrowRight className="inline-block ml-2 w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DemoWebsites;
