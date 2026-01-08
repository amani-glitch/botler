import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Trophy, Eye, Target, Sparkles, Bot, MessageCircleQuestion, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateServiceSchema, generateFAQSchema } from '../utils/schemaUtils';

const Solutions = () => {
  const { language } = useLanguage();
  const isEnglish = language === 'en';

  useEffect(() => {
    const stylesheetHref = 'https://chatbot-bestoftours.fly.dev/chatbot.css';
    const scriptSrc = 'https://chatbot-bestoftours.fly.dev/chatbot.js';

    let stylesheet = document.querySelector(`link[href="${stylesheetHref}"]`);
    let addedStylesheet = false;

    if (!stylesheet) {
      stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = stylesheetHref;
      document.head.appendChild(stylesheet);
      addedStylesheet = true;
    }

    const initializeChatbot = () => {
      if (typeof window.DigitalHawkChatbot === 'function') {
        window.DigitalHawkChatbot_id = 'Cncg3YHHFeks30dGXDI9';
        window.DigitalHawkChatbot_baseUrl = 'https://chatbot-bestoftours.fly.dev/';

        const existingContainer = document.getElementById('digitalhawk-chatbot-container');
        if (existingContainer) {
          existingContainer.remove();
        }

        const container = document.createElement('div');
        container.id = 'digitalhawk-chatbot-container';
        document.body.appendChild(container);

        window.DigitalHawkChatbot('#digitalhawk-chatbot-container');
      }
    };

    let script = document.querySelector(`script[src="${scriptSrc}"]`);
    let addedScript = false;

    if (script && typeof window.DigitalHawkChatbot === 'function') {
      initializeChatbot();
    } else {
      script = document.createElement('script');
      script.src = scriptSrc;
      script.onload = initializeChatbot;
      document.head.appendChild(script);
      addedScript = true;
    }

    return () => {
      const container = document.getElementById('digitalhawk-chatbot-container');
      if (container) {
        container.remove();
      }

      if (addedScript && script?.parentNode) {
        script.parentNode.removeChild(script);
      }

      if (addedStylesheet && stylesheet?.parentNode) {
        stylesheet.parentNode.removeChild(stylesheet);
      }
    };
  }, []);

  const seo = getPageMetadata('solutions', language);

  const serviceSchema = generateServiceSchema({
    name: isEnglish ? 'Botler 360 Digital Solutions' : 'Solutions digitales Botler 360',
    url: 'https://www.botler360.com/websites',
    description: isEnglish
      ? 'Discover our turnkey offer: a professional website delivered before payment, with chatbot support included.'
      : 'Découvrez notre offre clé en main : un site professionnel livré avant paiement, avec chatbot inclus.',
    provider: 'Botler 360',
    image: 'https://www.botler360.com/BG.png',
    offers: {
      price: '249',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock'
    },
    aggregateRating: {
      ratingValue: 4.8,
      reviewCount: 56
    }
  });

  const faqSchema = generateFAQSchema({
    questions: [
      {
        question: isEnglish ? 'How fast can you deliver my website?' : 'En combien de temps livrez-vous mon site ?',
        answer: isEnglish
          ? 'We deliver most turnkey sites in less than two weeks and provide you with a preview before any payment is made.'
          : 'Nous livrons la plupart des sites clé en main en moins de deux semaines et vous partageons un aperçu avant tout paiement.'
      },
      {
        question: isEnglish ? 'What do I get with the €249 package?' : 'Que comprend l’offre à 249€ ?',
        answer: isEnglish
          ? 'You get design, development, hosting for one year, and a chatbot included for the first month so you can convert visitors from day one.'
          : 'Vous profitez du design, du développement, d’un hébergement offert pendant un an et d’un chatbot inclus le premier mois pour convertir vos visiteurs dès le premier jour.'
      }
    ]
  });

  const columnHeaders = [
    {
      key: 'botler',
      label: 'Botler 360',
      accent: isEnglish ? 'Best choice' : 'Meilleur choix'
    },
  {
    key: 'diy',
    label: isEnglish ? 'DIY platforms' : 'Plateformes DIY',
    note: '(Wix, Squarespace, WordPress, …)'
  },
  {
    key: 'freelance',
    label: isEnglish ? 'Freelancers' : 'Freelance',
  },
    {
      key: 'agency',
      label: isEnglish ? 'Web agency' : 'Agence web'
    }
  ];

  const comparisonRows = [
    {
      key: 'pricing',
      label: isEnglish ? 'One-time price' : 'Prix unique',
      botler: { status: '✅', note: isEnglish ? '€249' : '249€' },
      diy: { status: '❌', note: isEnglish ? '€120-€250/year' : '120-250€/an' },
      freelance: { status: '❌', note: isEnglish ? '€300-€1,000' : '300-1000€' },
      agency: { status: '❌', note: isEnglish ? '€1,000-€3,000+' : '1000-3000€+' }
    },
    {
      key: 'turnkey',
      label: isEnglish ? 'Turnkey (zero effort)' : 'Clé en main (zéro effort)',
      botler: { status: '✅' },
      diy: { status: '❌', note: isEnglish ? 'Do-it-yourself' : 'À créer soi-même' },
      freelance: { status: '✅', note: isEnglish ? 'With guidance' : 'Avec accompagnement' },
      agency: { status: '✅', note: isEnglish ? 'Full service' : 'Service complet' }
    },
    {
      key: 'design',
      label: isEnglish ? 'Custom modern design' : 'Design moderne personnalisé',
      botler: { status: '✅' },
      diy: { status: '✅', note: isEnglish ? 'Limited templates' : 'Templates limités' },
      freelance: { status: '✅', note: isEnglish ? 'Custom possible' : 'Sur mesure possible' },
      agency: { status: '✅', note: isEnglish ? '100% bespoke' : '100% personnalisé' }
    },
    {
      key: 'hosting',
      label: isEnglish ? 'Hosting included' : 'Hébergement inclus',
      botler: { status: '✅', note: isEnglish ? '1 year included' : '1 an inclus' },
      diy: { status: '✅', note: isEnglish ? 'Part of subscription' : "Dans l'abonnement" },
      freelance: { status: '❌', note: isEnglish ? 'Extra fee' : 'En supplément' },
      agency: { status: '✅', note: isEnglish ? 'Depends on quote' : 'Selon devis' }
    },
    {
      key: 'chatbot',
      label: isEnglish ? 'Chatbot included' : 'Chatbot offert',
      botler: { status: '✅', note: isEnglish ? '1st month on us' : '1 mois offert' },
      diy: { status: '❌', note: isEnglish ? 'Paid add-on' : 'Payant en plus' },
      freelance: { status: '❌', note: isEnglish ? 'Custom build required' : 'Développement sur mesure' },
      agency: { status: '❌', note: isEnglish ? 'Extra cost' : 'Coût supplémentaire' }
    },
    {
      key: 'skills',
      label: isEnglish ? 'No technical skills needed' : 'Zéro compétence technique',
      botler: { status: '✅' },
      diy: { status: '✅', note: isEnglish ? 'Simple interface' : 'Interface simple' },
      freelance: { status: '❌', note: isEnglish ? 'Knowledge required' : 'Connaissances requises' },
      agency: { status: '✅', note: isEnglish ? 'Handled for you' : 'Pris en charge' }
    },
    {
      key: 'delivery',
      label: isEnglish ? 'Delivery speed' : 'Rapidité de livraison',
      botler: { status: '✅', note: isEnglish ? 'Fast delivery' : 'Livraison rapide' },
      diy: { status: '✅', note: isEnglish ? 'At your pace' : 'Selon votre rythme' },
      freelance: { status: '❌', note: isEnglish ? 'Variable timelines' : 'Délais variables' },
      agency: { status: '❌', note: isEnglish ? 'Long lead times' : 'Délais longs' }
    },
    {
      key: 'value',
      label: isEnglish ? 'Value for money' : 'Rapport qualité/prix',
      botler: { status: '✅', note: isEnglish ? 'Unbeatable' : 'Imbattable' },
      diy: { status: '✅', note: isEnglish ? 'Fair' : 'Correct' },
      freelance: { status: '❌', note: isEnglish ? 'Depends' : 'Variable' },
      agency: { status: '❌', note: isEnglish ? 'High cost' : 'Coût élevé' }
    }
  ];

  return (
    <div className="fade-in bg-gradient-to-br from-blue-50 via-[#fff9ed] to-yellow-100">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>

      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />

      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              {isEnglish ? 'Your professional website.' : 'Votre site web professionnel.'}{' '}
              <span className="text-white">{isEnglish ? 'Turnkey.' : 'Clé en main.'}</span>{' '}
              <span className="text-white">{isEnglish ? 'Affordable.' : '249€ tout compris... à vie'}</span>{' '}
              <span className="text-[#f7c00a]">{isEnglish ? 'Delivered before payment.' : ''}</span>
            </h1>
            <p className="mt-6 text-xl text-gray-700 leading-relaxed">
              {isEnglish
                ? 'Botler gives small businesses, freelancers, and non-profits the visibility of big brands—without huge budgets, technical skills, or long delays.'
                : 'Botler donne aux petites entreprises, indépendants et associations la même visibilité que les grandes marques — sans budget colossal, sans compétences techniques, livré rapidement.'}
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center justify-center rounded-full bg-[#030259] px-8 py-4 text-lg font-semibold text-white shadow-lg hover:shadow-xl hover:bg-[#030259]/90 transition-all duration-300"
            >
              {isEnglish ? 'Launch my site with Botler' : 'Je lance mon site avec Botler'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid gap-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#fefce8] via-[#fde68a] to-[#f7c00a] p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-[#030259]">
              <div className="flex flex-col items-center text-center space-y-6 text-[#030259]">
                <div className="w-20 h-20 bg-white/40 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-[#030259]" />
                </div>
                <h3 className="text-2xl font-bold text-[#030259]">{isEnglish ? 'Stop hiding.' : 'Ne vous cachez plus.'}</h3>
                <p className="leading-relaxed text-lg text-[#030259]">
                  {isEnglish ? 'A ' : 'Un '}
                  <span className="font-bold text-[#f7c00a]">
                    {isEnglish ? 'modern website' : 'site web moderne'}
                  </span>{' '}
                  {isEnglish
                    ? 'you will be proud of. Authentic, aligned with your story. Show clients who you really are.'
                    : 'dont vous serez fier. Authentique, à votre image. Pour la première fois, vos clients vous verront tel que vous le méritez.'}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#f7c00a] to-[#f59e0b] p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-gray-900">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Eye className="w-10 h-10 text-gray-900" />
                </div>
                <h3 className="text-2xl font-bold">{isEnglish ? 'Be visible.' : 'Soyez visible.'}</h3>
                <p className="text-gray-800 leading-relaxed text-lg">
                  {isEnglish
                    ? 'Websites are no longer reserved for big companies. With Botler, even a solo business gets a site worthy of industry leaders.'
                    : 'Les sites web ne sont plus réservés aux grandes entreprises. Avec Botler, même un indépendant ou une petite société peut avoir un site digne des plus grands.'}
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#cdb5d7] to-[#a855f7] p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-gray-900">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold">
                  {isEnglish ? 'Create opportunities.' : 'Créez des opportunités.'}
                </h3>
                <p className="text-gray-800 leading-relaxed">
                  {isEnglish
                    ? 'Every visitor becomes an opportunity. With an optimized, visible site you never miss the clients looking for you.'
                    : 'Chaque visiteur est une opportunité. Avec un site optimisé et visible, vous ne laissez plus passer vos clients entre les mailles du filet.'}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#fdf2f8] via-[#fee2f3] to-[#fb7185] p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-[#030259]">
              <div className="flex flex-col items-center text-center space-y-4 text-[#030259]">
                <div className="w-16 h-16 bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-[#030259]" />
                </div>
                <h3 className="text-xl font-bold text-[#030259]">{isEnglish ? 'Zero effort.' : 'Zéro effort.'}</h3>
                <p className="leading-relaxed text-[#030259]">
                  {isEnglish ? 'Everything is ' : 'Tout est '}
                  <span className="font-bold text-[#f97316]">
                    {isEnglish ? 'turnkey' : 'clé en main'}
                  </span>
                  {isEnglish
                    ? '. No tools to learn, no code to touch. We handle everything so you can focus on your business.'
                    : ". Vous n'avez rien à apprendre, rien à coder. On s'occupe de tout et vous vous concentrez sur votre activité."}
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#f7c00a] to-[#fb923c] p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-gray-900">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Bot className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-bold">
                  {isEnglish ? 'A standout bonus.' : 'Un bonus différenciant'}
                </h3>
                <p className="text-gray-800 leading-relaxed">
                  {isEnglish
                    ? 'An integrated chatbot offered for the first month to turn visitors into clients from day one.'
                    : 'Un chatbot intégré offert le premier mois pour transformer vos visiteurs en clients — dès le premier jour.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white/80">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl	font-bold text-center text-gray-900 mb-12">
            {isEnglish
              ? 'Comparison of website creation solutions'
              : 'Comparatif des solutions de création de sites vitrines'}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr>
                  <th className="px-4 py-6 text-left font-semibold text-gray-900 bg-gray-100">
                    {isEnglish ? 'Criteria' : 'Critères'}
                  </th>
                  {columnHeaders.map((column) => (
                    <th
                      key={column.key}
                      className={
                        column.key === 'botler'
                          ? 'px-4 py-6 text-center font-bold text-[#030259] bg-gradient-to-r from-[#fde68a] via-[#fcd34d] to-[#f7c00a]'
                          : 'px-4 py-6 text-center font-semibold text-gray-900 bg-gray-200 text-sm'
                      }
                    >
                      <div className="flex flex-col items-center">
                        <span className={column.key === 'botler' ? 'text-base' : ''}>{column.label}</span>
                        {column.accent && (
                          <span className="bg-[#f7c00a] text-[#030259] text-xs px-2 py-1 rounded-full font-bold mt-1">
                            {column.accent}
                          </span>
                        )}
                        {column.note && (
                          <span className="text-xs font-normal mt-1">
                            {column.note}
                          </span>
                        )}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.key} className="border-t">
                    <td className="px-4 py-4 font-medium text-gray-900 text-sm bg-gray-50">
                      {row.label}
                    </td>
                    {columnHeaders.map((column) => {
                      const cell = row[column.key];
                      const isBotler = column.key === 'botler';
                      const status = cell?.status ?? '';
                      const note = cell?.note;
                      const baseColor = isBotler
                        ? 'bg-green-50 border-l-4 border-green-500'
                        : status === '✅'
                          ? 'bg-yellow-50'
                          : 'bg-red-50';
                      return (
                        <td key={column.key} className={`px-4 py-4 text-center ${baseColor}`}>
                          <span className="text-xl">{status}</span>
                          {note && (
                            <div
                              className={`text-xs mt-1 ${
                                isBotler ? 'text-green-700 font-semibold' : 'text-gray-600'
                              }`}
                            >
                              {note}
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-[#fff7ed] via-[#fff1c2] to-[#fef3c7] rounded-2xl p-8 shadow-lg text-[#030259]">
            <MessageCircleQuestion className="w-16 h-16 text-[#f7c00a] mx-auto mb-6" />
            <p className="text-lg text-[#030259] leading-relaxed">
              {isEnglish
                ? 'Have questions? Ask them directly to our chatbot at the bottom right of your screen. It answers you in real time.'
                : 'Des questions ? Posez-les directement à notre chatbot, disponible en bas à droite de votre écran. Il vous répond en temps réel.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-[#fefce8] via-[#fde68a] to-[#f7c00a] rounded-3xl p-12 text-center text-[#030259] shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#030259]">
              {isEnglish
                ? 'Give your business the visibility it deserves.'
                : "Vous aussi, donnez à votre entreprise la visibilité qu'elle mérite."}
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#030259] text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-[#030259]/90 transition-all duration-300"
            >
              {isEnglish ? 'Launch my site with Botler' : 'Je lance mon site avec Botler'}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;
