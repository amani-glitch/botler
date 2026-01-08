import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Rocket, Users, Cpu } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateOrganizationSchema, generateWebsiteSchema, generateFAQSchema, generateOfferCatalogSchema } from '../utils/schemaUtils';
import { useChatbot, CHATBOT_IDS } from '../hooks/useChatbot';

const content = {
  fr: {
    hero: {
      eyebrow: 'La transition numérique, c’est pour tout le monde.',
      title: 'Des outils digitaux de pro. À des prix imbattables.',
      subtitle:
        "Sites web, chatbots, applications mobiles, vidéos 360°, podcasts et musiques personnalisées — créés avec l'IA, livrés en quelques jours, accessibles à tous.",
      primaryCta: 'Créer mon projet maintenant',
      secondaryCta: 'Découvrir les offres',
      badge: 'Optimisé par IA + experts',
      statLabel: 'Score performance visé',
      statValue: '90+',
      benefits: [
        'Images compressées & CDN configuré',
        'Scripts tiers chargés à la demande',
        'Parcours mobile pensé pour convertir'
      ]
    },
    introHighlight: 'Botler360, c’est la technologie sans complexité.',
    values: [
      {
        emoji: '⚡️',
        title: 'Rapidité',
        description: 'Nos outils sont prêts en quelques jours, pas en plusieurs semaines.',
        border: 'border-[#00C6AE]'
      },
      {
        emoji: '💡',
        title: 'Simplicité',
        description: "On rend la tech simple, même pour ceux qui n'y connaissent rien.",
        border: 'border-[#FFC328]'
      },
      {
        emoji: '💚',
        title: 'Accessibilité',
        description: 'Parce que tout le monde devrait accéder aux outils digitaux, peu importe le budget.',
        border: 'border-[#FF7B9C]'
      }
    ],
    stepsTitle: 'Simple. Rapide. Transparent.',
    stepsSubtitle: 'Votre projet digital en trois étapes.',
    steps: [
      {
        number: '1',
        title: 'Vous choisissez vos outils',
        description: 'Aucun jargon technique. Aucun cahier des charges. Aucune prise de tête.'
      },
      {
        number: '2',
        title: 'On crée, vous validez',
        description: "On développe votre projet avec l'IA. Vous validez chaque étape. Aucune surprise."
      },
      {
        number: '3',
        title: 'Vous êtes en ligne en quelques jours',
        description: 'Livraison rapide. Formation incluse. Support continu.'
      }
    ],
    services: [
      {
        emoji: '🤖',
        title: 'Chatbots intelligents',
        description: 'Des assistants virtuels pour répondre 24h/24, automatiser et booster vos conversions.',
        price: 'À partir de 9€/mois',
        border: 'border-[#8C52FF]',
        to: '/chatbots'
      },
      {
        emoji: '🌐',
        title: 'Sites web professionnels',
        description: 'Sites vitrines, e-commerce, landing pages... créés avec l\'IA, optimisés SEO & mobile.',
        price: '249€ tout inclus',
        border: 'border-[#0095FF]',
        to: '/websites'
      },
      {
        emoji: '📱',
        title: 'Applications mobiles',
        description: 'Apps iOS & Android pour gérer votre business et fidéliser vos clients.',
        price: '249€',
        border: 'border-[#FF8A00]'
      },
      {
        emoji: '🎥',
        title: 'Vidéos 360° immersives',
        description: 'Visites virtuelles pour hôtels, restaurants, musées - une expérience immersive.',
        price: 'À partir de 125€',
        border: 'border-[#FF5F5F]'
      },
      {
        emoji: '🎧',
        title: 'Musiques & podcasts',
        description: 'Identité sonore sur-mesure : musiques d\'ambiance, annonces, podcasts brandés.',
        price: 'À partir de 5€',
        border: 'border-[#00C6AE]'
      },
      {
        emoji: '✨',
        title: 'Projets sur-mesure',
        description: 'Dashboards, automatisations, outils métier : on concrétise votre idée avec l\'IA.',
        price: 'Sur devis',
        border: 'border-[#FFC328]'
      }
    ],
    ownership: {
      title: 'Vous gardez 100% la propriété de vos outils.',
      highlight: "Tous vos outils digitaux, créés avec l'IA et livrés clé en main.",
      primaryCta: 'Lancer mon projet rapidement'
    },
    human: {
      title: 'Derrière nos outils IA, il y a une équipe humaine.',
      description:
        "On vous accompagne à chaque étape, avec écoute, transparence et bienveillance. Vous voulez un chatbot ? On l'adapte à votre ton. Vous voulez un site web ? On le personnalise à votre image.",
      tagline: 'Botler360, c’est la technologie avec le sourire.',
      team: 'Équipe basée en France & Royaume-Uni',
      ethics: 'IA éthique et transparente'
    },
    closing: {
      title: 'Prêt à booster votre visibilité et vos ventes ?',
      subtitle: 'Votre transformation digitale commence ici.',
      primaryCta: 'Je veux tester un outil',
      secondaryCta: "Prendre rendez-vous avec l'équipe"
    },
    faq: [
      {
        question: 'En combien de temps livrez-vous mon projet ?',
        answer: 'Nous livrons la plupart des projets en quelques jours seulement, avec validation à chaque étape.'
      },
      {
        question: "Quels outils sont inclus dans l'offre Botler360 ?",
        answer:
          'Sites web, chatbots, applications mobiles, contenus audio et vidéos immersives : tout est livré clé en main avec formation.'
      },
      {
        question: 'Suis-je accompagné pendant la mise en place ?',
        answer:
          'Oui, un chef de projet dédié vous accompagne sans jargon technique et reste disponible après la mise en ligne.'
      }
    ]
  },
  en: {
    hero: {
      eyebrow: 'Digital transformation is for everyone.',
      title: 'Professional digital tools. At unbeatable prices.',
      subtitle:
        'Websites, chatbots, mobile apps, 360° videos, podcasts and music — crafted with AI, delivered in a few days, accessible to everyone.',
      primaryCta: 'Start my project now',
      secondaryCta: 'Explore the offers',
      badge: 'Optimised by AI + humans',
      statLabel: 'Target performance score',
      statValue: '90+',
      benefits: [
        'Compressed hero media delivered fast',
        'Third-party scripts loaded on demand',
        'Mobile-first journeys that convert'
      ]
    },
    introHighlight: 'Botler360 means technology without complexity.',
    values: [
      {
        emoji: '⚡️',
        title: 'Speed',
        description: 'Your tools are ready in days, not weeks.',
        border: 'border-[#00C6AE]'
      },
      {
        emoji: '💡',
        title: 'Simplicity',
        description: 'No jargon, no stress. We guide you step by step.',
        border: 'border-[#FFC328]'
      },
      {
        emoji: '💚',
        title: 'Accessibility',
        description: 'Digital tools for every budget and every team.',
        border: 'border-[#FF7B9C]'
      }
    ],
    stepsTitle: 'Simple. Fast. Transparent.',
    stepsSubtitle: 'Your digital project in three easy steps.',
    steps: [
      {
        number: '1',
        title: 'You choose your tools',
        description: 'No technical jargon. No 30-page briefs. No headaches.'
      },
      {
        number: '2',
        title: 'We build, you approve',
        description: 'We craft your project with AI. You approve each milestone.'
      },
      {
        number: '3',
        title: 'You go live in days',
        description: 'Fast delivery. Training included. Continuous support.'
      }
    ],
    services: [
      {
        emoji: '🤖',
        title: 'Intelligent chatbots',
        description: 'Virtual assistants available 24/7 to automate and convert.',
        price: 'Starting at €9/mo',
        border: 'border-[#8C52FF]',
        to: '/chatbots'
      },
      {
        emoji: '🌐',
        title: 'Professional websites',
        description: 'Showcase or e-commerce sites built with AI, optimized for SEO & mobile.',
        price: '€249 all-inclusive',
        border: 'border-[#0095FF]',
        to: '/websites'
      },
      {
        emoji: '📱',
        title: 'Mobile applications',
        description: 'iOS & Android apps to run your business and delight customers.',
        price: '€249',
        border: 'border-[#FF8A00]'
      },
      {
        emoji: '🎥',
        title: 'Immersive 360° videos',
        description: 'Virtual tours and immersive storytelling for your venues.',
        price: 'Starting at €125',
        border: 'border-[#FF5F5F]'
      },
      {
        emoji: '🎧',
        title: 'Custom audio & podcasts',
        description: 'Your sonic identity: background music, announcements, branded podcasts.',
        price: 'Starting at €5',
        border: 'border-[#00C6AE]'
      },
      {
        emoji: '✨',
        title: 'Tailor-made projects',
        description: 'Dashboards, automations, vertical tools… tell us your idea.',
        price: 'On request',
        border: 'border-[#FFC328]'
      }
    ],
    ownership: {
      title: 'You keep 100% ownership of your tools.',
      highlight: 'Every digital asset is crafted with AI and delivered ready-to-use.',
      primaryCta: 'Kick off my project quickly'
    },
    human: {
      title: 'Behind our AI tools stands a human team.',
      description:
        'We stay by your side with empathy and clarity. Need a chatbot? We match your tone. Need a website? We shape it to your brand.',
      tagline: 'Botler360 means technology delivered with a smile.',
      team: 'Team based in France & the UK',
      ethics: 'Ethical and transparent AI'
    },
    closing: {
      title: 'Ready to boost your visibility and sales?',
      subtitle: 'Your digital transformation starts here.',
      primaryCta: 'Start my project for free',
      secondaryCta: 'Book a project in 2 clicks'
    },
    faq: [
      {
        question: 'How fast do you deliver my project?',
        answer: 'Most projects go live within a few days, with your approval at every milestone.'
      },
      {
        question: "What tools are included in Botler360's offer?",
        answer:
          'Websites, chatbots, mobile apps, audio content and immersive videos — all delivered turnkey with training.'
      },
      {
        question: 'Do you support me during the launch?',
        answer: 'Absolutely. A dedicated project lead guides you without jargon and stays available after go-live.'
      }
    ]
  }
};

const Home = () => {
  // Initialiser le chatbot avec le hook réutilisable
  useChatbot(CHATBOT_IDS.HOME, 'Home');
  
  const { language } = useLanguage();
  const copy = content[language] || content.fr;

  const seo = getPageMetadata('home', language);
  const canonicalUrl = buildCanonicalUrl(seo.canonicalPath);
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

  const faqSchema = generateFAQSchema({ questions: copy.faq });
  const catalogSchema = generateOfferCatalogSchema({
    name: language === 'en' ? 'Botler360 digital services catalog' : 'Catalogue des services digitaux Botler360',
    url: canonicalUrl,
    description:
      language === 'en'
        ? 'Chatbot provider, website provider, mobile application provider, 360° video capture and AI music delivered by Botler360.'
        : 'Fournisseur de chatbots, créateur de sites web, d’applications mobiles, de vidéos 360° et de musiques générées par IA pour Botler360.',
    services: [
      {
        name: language === 'en' ? 'Chatbot provider' : 'Fournisseur de chatbots',
        description:
          language === 'en'
            ? 'Custom conversational AI assistants for tourism, retail, hospitality, and local services.'
            : 'Assistants conversationnels personnalisés pour le tourisme, la restauration, l’hôtellerie et les commerces locaux.',
        url: 'https://www.botler360.com/chatbots',
        serviceType: language === 'en' ? 'Chatbot provider' : 'Solution chatbot',
        areaServed: ['France', 'Europe']
      },
      {
        name: language === 'en' ? 'Website provider' : 'Créateur de sites web',
        description:
          language === 'en'
            ? 'Turnkey websites optimised for SEO, speed, and multilingual content.'
            : 'Sites web clés en main optimisés pour le SEO, la vitesse et le multilingue.',
        url: 'https://www.botler360.com/websites',
        serviceType: language === 'en' ? 'Website provider' : 'Solution site web',
        areaServed: ['France', 'Europe']
      },
      {
        name: language === 'en' ? 'Mobile application provider' : 'Créateur d’applications mobiles',
        description:
          language === 'en'
            ? 'Native iOS and Android applications delivered in seven days with push notifications and offline content.'
            : 'Applications natives iOS et Android livrées en sept jours avec notifications push et contenus hors ligne.',
        url: 'https://www.botler360.com/applications-mobiles',
        serviceType: language === 'en' ? 'Mobile app provider' : 'Solution application mobile',
        areaServed: ['France', 'Europe']
      },
      {
        name: language === 'en' ? '360° video experiences' : 'Vidéos 360° immersives',
        description:
          language === 'en'
            ? 'Immersive 360° capture and virtual tours for destinations and brands.'
            : 'Captation 360° immersive et visites virtuelles pour destinations et marques.',
        url: 'https://www.botler360.com/#services',
        serviceType: language === 'en' ? '360 video provider' : 'Prestation vidéo 360°',
        areaServed: ['France', 'Europe']
      },
      {
        name: language === 'en' ? 'AI-powered music studio' : 'Studio musical IA',
        description:
          language === 'en'
            ? 'Original music scores and branded podcasts produced with ethical artificial intelligence.'
            : 'Musiques originales et podcasts de marque créés avec une intelligence artificielle éthique.',
        url: 'https://www.botler360.com/#services',
        serviceType: language === 'en' ? 'AI music provider' : 'Création musicale IA',
        areaServed: ['France', 'Europe']
      }
    ]
  });

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonicalUrl} />
        <link rel="alternate" hrefLang="fr-FR" href={alternateUrls.fr} />
        <link rel="alternate" hrefLang="en-GB" href={alternateUrls.en} />
        <link rel="alternate" hrefLang="x-default" href={alternateUrls.xDefault} />
      </Helmet>

      <JsonLd data={generateOrganizationSchema({ description: copy.hero.subtitle })} />
      <JsonLd data={generateWebsiteSchema({ description: copy.hero.subtitle })} />
      <JsonLd data={faqSchema} />
      <JsonLd data={catalogSchema} />

      <div className="space-y-24 text-brand-primary">
        {/* Hero */}
        <section className="relative overflow-hidden py-20">
          <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-8">
              <span className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
                {copy.hero.eyebrow}
              </span>
              <h1 className="text-4xl font-black leading-tight text-brand-primary md:text-5xl lg:text-6xl">
                {copy.hero.title}
              </h1>
              <p className="text-lg leading-relaxed opacity-80">{copy.hero.subtitle}</p>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/contact"
                  className="btn-botler-primary inline-flex items-center justify-center gap-2 text-lg"
                >
                  <Rocket className="h-5 w-5" />
                  {copy.hero.primaryCta}
                </Link>
                <a
                  href="#services"
                  className="btn-botler-secondary inline-flex items-center justify-center gap-2 text-lg"
                >
                  <ArrowRight className="h-5 w-5" />
                  {copy.hero.secondaryCta}
                </a>
              </div>
            </div>
            <div className="flex-1">
              <div className="home-hero-visual" aria-hidden="true">
                <img src="/BG.png" alt="" className="home-hero-visual__image" />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto w-full max-w-6xl px-4">
          <p className="text-center text-lg font-semibold text-brand-accent">{copy.introHighlight}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {copy.values.map((value) => (
              <div
                key={value.title}
                className="rounded-3xl border border-panel bg-white p-8 text-center shadow-[0_15px_40px_rgba(3,2,89,0.08)]"
              >
                <div className="text-4xl">{value.emoji}</div>
                <h3 className="mt-4 text-2xl font-bold text-brand-primary">{value.title}</h3>
                <p className="mt-3 text-base opacity-80">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="mb-10 text-center">
              <p className="text-sm uppercase tracking-[0.4em] text-brand-accent">Nos expertises</p>
              <h2 className="mt-3 text-3xl font-black text-brand-primary md:text-4xl">{language === 'en' ? 'All your digital tools, crafted with AI and delivered turnkey.' : 'Tous vos outils digitaux, créés avec l’IA et livrés clé en main.'}</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {copy.services.map((service) =>
                service.to ? (
                  <Link
                    key={service.title}
                    to={service.to}
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E0E3C]"
                  >
                    <div className="flex h-full flex-col rounded-3xl border border-panel bg-white p-8 shadow-[0_25px_45px_rgba(3,2,89,0.1)] transition hover:-translate-y-1">
                      <div className="text-3xl">{service.emoji}</div>
                      <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
                      <p className="mt-3 flex-1 opacity-80">{service.description}</p>
                      <p className="mt-4 text-lg font-semibold text-brand-accent">{service.price}</p>
                    </div>
                  </Link>
                ) : (
                  <div
                    key={service.title}
                    className="flex h-full flex-col rounded-3xl border border-panel bg-white p-8 shadow-[0_25px_45px_rgba(3,2,89,0.1)] transition hover:-translate-y-1"
                  >
                    <div className="text-3xl">{service.emoji}</div>
                    <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
                    <p className="mt-3 flex-1 opacity-80">{service.description}</p>
                    <p className="mt-4 text-lg font-semibold text-brand-accent">{service.price}</p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="py-20">
          <div className="mx-auto w-full max-w-6xl px-4 text-center">
            <div className="text-5xl">⚡️</div>
            <h2 className="mt-4 text-3xl font-black text-brand-primary md:text-4xl">{copy.stepsTitle}</h2>
            <p className="mt-2 text-lg opacity-80">{copy.stepsSubtitle}</p>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {copy.steps.map((step) => (
                <div key={step.title} className="rounded-3xl bg-white/80 p-8 shadow-[0_20px_45px_rgba(14,14,60,0.12)]">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f7c00a] via-[#ff7b9c] to-[#8c52ff] text-2xl font-bold text-white shadow-inner">
                    {step.number}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 opacity-80">{step.description}</p>
                </div>
              ))}
            </div>
            <p className="mt-10 text-lg font-semibold text-brand-primary">{copy.ownership.title}</p>
            <p className="text-md opacity-80">{copy.ownership.highlight}</p>
            <Link
              to="/contact"
              className="btn-botler-primary mt-6 inline-flex items-center justify-center gap-2"
            >
              🎁 {copy.ownership.primaryCta}
            </Link>
          </div>
        </section>

        {/* Human */}
        <section className="py-20">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="rounded-3xl border border-panel bg-white/95 p-10 shadow-[0_20px_50px_rgba(3,2,89,0.08)]">
              <div className="text-4xl">🤝</div>
              <h2 className="mt-4 text-3xl font-black text-brand-primary md:text-4xl">{copy.human.title}</h2>
              <p className="mt-4 text-lg opacity-80">{copy.human.description}</p>
              <div className="mt-6 flex flex-col gap-4 text-brand-accent md:flex-row md:items-center md:gap-8">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span className="font-semibold text-brand-primary">{copy.human.team}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="h-5 w-5" />
                  <span className="font-semibold text-brand-primary">{copy.human.ethics}</span>
                </div>
              </div>
              <p className="mt-6 text-lg font-semibold text-brand-accent">{copy.human.tagline}</p>
            </div>
          </div>
        </section>

        {/* Closing */}
        <section className="mx-auto w-full max-w-4xl px-4 pb-20 text-center">
          <h2 className="text-3xl font-black text-brand-primary md:text-4xl">{copy.closing.title}</h2>
          <p className="mt-3 text-lg opacity-80">{copy.closing.subtitle}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="btn-botler-primary inline-flex items-center justify-center gap-2 text-lg"
            >
              🚀 {copy.closing.primaryCta}
            </Link>
            <Link
              to="/demo"
              className="btn-botler-secondary inline-flex items-center justify-center gap-2 text-lg"
            >
              📞 {copy.closing.secondaryCta}
            </Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
