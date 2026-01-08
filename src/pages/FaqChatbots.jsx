import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import JsonLd from '../components/JsonLd';
import { generateFAQSchema } from '../utils/schemaUtils';
import { buildCanonicalUrl } from '../utils/seoUtils';

const chatbotFaqContent = {
  fr: [
    {
      question: "Qu'est-ce qu'un chatbot pour site internet et comment fonctionne-t-il ?",
      answer:
        "Un chatbot est un assistant virtuel qui répond automatiquement aux visiteurs de votre site. Botler analyse la question, cherche l'information pertinente dans vos contenus, répond instantanément et peut rediriger vers les bonnes pages. Il fonctionne 24h/24, même quand votre commerce est fermé."
    },
    {
      question: 'Un assistant virtuel peut-il répondre automatiquement 24/7 ? ',
      answer:
        'Oui. Botler reste actif en continu et répond immédiatement, de jour comme de nuit, même le week-end. Cela réduit les questions répétitives et améliore la satisfaction client.'
    },
    {
      question: 'Comment un chatbot peut-il aider une petite entreprise ou un commerce local ? ',
      answer:
        'Botler répond aux questions fréquentes (horaires, tarifs, produits, disponibilité), capte les demandes, réduit les appels qui interrompent votre journée et améliore vos conversions. Il est conçu pour les métiers de terrain comme le tourisme, le vin, l’artisanat ou le commerce.'
    },
    {
      question: 'Le chatbot peut-il répondre à des questions spécifiques à mon activité ? ',
      answer:
        'Oui. Botler apprend à partir de vos pages web, documents, menus, fiches produits et tarifs. Il peut répondre à des questions comme :\n- "Prenez-vous les animaux ?"\n- "Quels sont vos tarifs ?"\n- "Quels produits avez-vous en stock ?"'
    },
    {
      question: "Comment intégrer un chatbot si je n'ai pas de compétences techniques ? ",
      answer:
        "L'intégration est très simple : Botler vous fournit un code à copier-coller sur votre site et l'équipe vous accompagne si besoin."
    },
    {
      question: 'Le chatbot fonctionne-t-il sur tous les types de sites ? ',
      answer:
        'Oui. Il suffit d’ajouter le script fourni sur WordPress, Wix, Shopify, Prestashop, Squarespace ou tout site sur mesure. Il fonctionne évidemment sur les sites créés par Botler360.'
    },
    {
      question: 'Puis-je personnaliser le chatbot avec ma charte graphique ? ',
      answer:
        'Oui. Couleurs, logo, avatar et ton du chatbot sont personnalisables pour refléter votre marque.'
    },
    {
      question: 'Le chatbot peut-il gérer les demandes de rendez-vous, réservations ou devis ? ',
      answer:
        'Oui. Botler peut ouvrir un formulaire, connecter votre agenda, collecter les informations essentielles (dates, coordonnées, besoin) et même ouvrir une page de paiement.'
    },
    {
      question: 'Comment le chatbot apprend-il mes informations ? ',
      answer:
        'Botler lit vos pages web, brochures, FAQ et documents internes pour fournir des réponses précises et adaptées à chaque visiteur.'
    },
    {
      question: 'Combien de temps faut-il pour installer et configurer Botler ? ',
      answer:
        'Votre chatbot peut être prêt en 24 heures. Vous recevez un lien de test pour valider les réponses avant la mise en ligne.'
    },
    {
      question: 'Est-ce que l’assistant virtuel me fait gagner du temps ? ',
      answer:
        'Oui. Botler prend en charge 30 à 50 % des demandes courantes. Vous recevez moins d’appels et d’emails répétitifs et gagnez du temps pour vos tâches importantes.'
    },
    {
      question: 'Le chatbot peut-il répondre en plusieurs langues ? ',
      answer:
        'Oui. Botler répond automatiquement dans la langue du visiteur, par exemple en français, anglais ou espagnol.'
    },
    {
      question: 'Comment le chatbot gère-t-il les questions complexes ? ',
      answer:
        'S’il ne connaît pas une réponse, il collecte les coordonnées du visiteur et vous les transmet ou redirige vers une page ou un formulaire adapté.'
    },
    {
      question: 'Peut-il proposer mes produits/services et rediriger vers l’achat ? ',
      answer:
        'Oui. Botler oriente les visiteurs vers les bonnes pages (produits, tarifs, réservation) pour faciliter la conversion et peut même gérer la vente de A à Z, de la demande au paiement.'
    },
    {
      question: 'Le chatbot remplace-t-il le contact humain ? ',
      answer:
        'Non. Il gère les questions simples et répétitives afin que vous restiez disponible pour les demandes importantes ou personnalisées.'
    },
    {
      question: 'Puis-je voir les questions posées par les visiteurs ? ',
      answer:
        'Oui. Vous recevez un récapitulatif mensuel des questions collectées et des leads générés.'
    },
    {
      question: 'Le chatbot respecte-t-il le RGPD et la sécurité ? ',
      answer:
        'Oui. Botler est conforme au RGPD. Les données ne sont jamais revendues ni utilisées en dehors de votre activité.'
    },
    {
      question: 'Combien coûte un chatbot pour une petite structure ? ',
      answer:
        'Botler propose une tarification accessible à partir de 9 € par mois.'
    },
    {
      question: 'Y a-t-il un engagement ? ',
      answer:
        'Oui. L’abonnement repose sur un engagement de deux ans, avec un lien démo avant de démarrer et un mois de test gratuit.'
    },
    {
      question: 'Puis-je modifier les informations moi-même ? ',
      answer:
        'Vous ne modifiez pas l’assistant directement, mais l’équipe Botler reste disponible pour vos questions ou actualisations.'
    },
    {
      question: 'Le chatbot peut-il se connecter à mes outils ? ',
      answer:
        'Oui. Il peut se connecter à votre agenda, vos formulaires de réservation, vos pages produits et autres outils selon vos besoins.'
    },
    {
      question: 'Le chatbot peut-il envoyer un message proactif aux visiteurs ? ',
      answer:
        'Non. En revanche, il apparaît automatiquement en bas à droite de votre site avec un message d’accueil engageant.'
    },
    {
      question: 'Comment mesurer l’impact du chatbot ? ',
      answer:
        'Vous suivez le taux de réponse, le nombre de conversations, les leads collectés et d’autres indicateurs dans vos rapports.'
    },
    {
      question: 'Le chatbot fonctionne-t-il sur mobile ? ',
      answer:
        'Oui. Botler est entièrement responsive sur mobile et tablette.'
    },
    {
      question: "Que se passe-t-il s'il ne connaît pas une réponse ? ",
      answer:
        'Il propose une alternative, redirige vers une ressource utile ou collecte les coordonnées du visiteur pour vous transmettre la demande.'
    },
    {
      question: 'Le chatbot améliore-t-il mon référencement local (SEO) ? ',
      answer:
        'Oui. Il améliore l’expérience utilisateur, réduit le taux de rebond, augmente les interactions et optimise la conversion, ce qui envoie des signaux positifs à Google.'
    },
    {
      question: 'Peut-il être utilisé par des associations ou offices de tourisme ? ',
      answer:
        'Oui. Il gère les horaires, informations pratiques, programmes, événements et formulaires d’adhésion pour tout type de structure.'
    },
    {
      question: 'Comment le chatbot aide-t-il un artisan ou producteur local ? ',
      answer:
        'Il répond aux clients pendant que vous êtes sur le terrain. Dans le secteur viticole, par exemple, il fournit des réponses instantanées sur les vins, visites, prix ou expédition tout en réduisant les appels.'
    },
    {
      question: 'Le chatbot réduit-il les demandes répétitives ? ',
      answer:
        'Oui. C’est même sa première mission : parking, horaires, tarifs, animaux, stock ou disponibilité sont traités automatiquement.'
    },
    {
      question: "Que faut-il préparer avant d'installer Botler ? ",
      answer:
        'Nous avons simplement besoin de vos pages web actuelles, de vos tarifs ou documents, de votre logo et de vos horaires. Botler s’occupe du reste.'
    }
  ],
  en: [
    {
      question: 'What is a website chatbot and how does it work?',
      answer:
        'A chatbot is a virtual assistant that answers your website visitors automatically. Botler analyses each question, finds the right information in your content, replies instantly, and can redirect to relevant pages. It runs 24/7, even when your business is closed.'
    },
    {
      question: 'Can a virtual assistant really reply automatically 24/7?',
      answer:
        'Yes. Botler is always on and responds immediately day or night, including weekends. It removes repetitive questions and boosts customer satisfaction.'
    },
    {
      question: 'How can a chatbot help a small business or local shop?',
      answer:
        'Botler handles frequent requests such as opening hours, pricing, products, or availability, captures inbound leads, reduces disruptive phone calls, and improves conversions. It is designed for field businesses like tourism, wineries, artisans, and local shops.'
    },
    {
      question: 'Can the chatbot answer questions specific to my activity?',
      answer:
        'Yes. Botler learns from your web pages, documents, menus, product sheets, and price lists. It can answer questions like:\n- "Do you accept pets?"\n- "What are your prices?"\n- "Which products are in stock?"'
    },
    {
      question: 'How do I integrate a chatbot if I have no technical skills?',
      answer:
        'Integration is extremely simple: Botler provides a code snippet that you copy and paste on your site, and the team can help if needed.'
    },
    {
      question: 'Does the chatbot work on every type of website?',
      answer:
        'Yes. You only add the provided script whether you use WordPress, Wix, Shopify, Prestashop, Squarespace, or a custom-built site. It obviously works on Botler360 websites too.'
    },
    {
      question: 'Can I customize the chatbot with my brand identity?',
      answer:
        'Yes. Colors, logo, avatar, and tone can all be tailored so the assistant matches your brand.'
    },
    {
      question: 'Can the chatbot manage appointments, bookings, or quotes?',
      answer:
        'Yes. Botler can open a form, connect to your calendar, collect the required details (dates, contact info, needs), and even open a payment page.'
    },
    {
      question: 'How does the chatbot learn my information?',
      answer:
        'Botler reads your web pages, brochures, FAQs, and internal documents to provide accurate, tailored answers to each visitor.'
    },
    {
      question: 'How long does it take to install and configure Botler?',
      answer:
        'Your chatbot can be ready within 24 hours. You receive a test link to review the answers before going live.'
    },
    {
      question: 'Does the virtual assistant save me time?',
      answer:
        'Yes. Botler handles 30 to 50 percent of recurring requests. You receive fewer calls and repetitive emails and can focus on higher-value tasks.'
    },
    {
      question: 'Can the chatbot answer in multiple languages?',
      answer:
        'Yes. Botler automatically responds in the visitor’s language, such as French, English, or Spanish.'
    },
    {
      question: 'How does the chatbot handle complex questions?',
      answer:
        'If it does not know an answer, it collects the visitor’s contact details and forwards them to you, or redirects to a relevant page or form.'
    },
    {
      question: 'Can it showcase my products or services and drive purchases?',
      answer:
        'Yes. Botler guides visitors to the right product, pricing, or booking pages to smooth the conversion, and it can handle a full sale from request to payment.'
    },
    {
      question: 'Does the chatbot replace human contact?',
      answer:
        'No. It manages simple, repetitive questions so you stay available for high-value or personalized conversations.'
    },
    {
      question: 'Can I review the questions asked by visitors?',
      answer:
        'Yes. You receive a monthly recap with the collected questions and leads.'
    },
    {
      question: 'Is the chatbot GDPR compliant and secure?',
      answer:
        'Yes. Botler complies with GDPR. Data is never resold or used outside your activity.'
    },
    {
      question: 'How much does a chatbot cost for a small business?',
      answer:
        'Botler offers accessible pricing starting at €9 per month.'
    },
    {
      question: 'Is there a commitment period?',
      answer:
        'Yes. The subscription runs on a two-year commitment, with a demo link before you launch and a free one-month trial.'
    },
    {
      question: 'Can I update the information myself?',
      answer:
        'The assistant is managed for you, but the Botler team can process any request or update quickly.'
    },
    {
      question: 'Can the chatbot connect to my tools?',
      answer:
        'Yes. We can link it to your calendar, booking forms, product pages, and other tools depending on your needs.'
    },
    {
      question: 'Can the chatbot send proactive messages to visitors?',
      answer:
        'No. Instead, it appears automatically at the bottom right of your site with an engaging welcome message.'
    },
    {
      question: 'How can I measure the chatbot’s impact?',
      answer:
        'You track response rate, number of conversations, collected leads, and other metrics through your reports.'
    },
    {
      question: 'Does the chatbot work on mobile?',
      answer:
        'Yes. Botler is fully responsive on mobile and tablet.'
    },
    {
      question: 'What happens if it does not know an answer?',
      answer:
        'It offers an alternative, redirects to a useful resource, or captures the visitor’s contact details for follow-up.'
    },
    {
      question: 'Does the chatbot improve my local SEO?',
      answer:
        'Yes. It enhances user experience, lowers bounce rate, increases engagement, and improves conversions, which all send positive signals to Google.'
    },
    {
      question: 'Can associations or tourist offices use it?',
      answer:
        'Yes. It is perfect for managing opening hours, practical information, programs, events, or membership forms for any kind of structure.'
    },
    {
      question: 'How does the chatbot support artisans or local producers?',
      answer:
        'It answers customers while you are on the field. For wineries, for example, it delivers instant answers on wines, visits, prices, or shipping and reduces phone interruptions.'
    },
    {
      question: 'Does the chatbot reduce repetitive requests?',
      answer:
        'Yes. That is its primary mission: automating questions about parking, opening hours, pricing, pets, stock, or availability.'
    },
    {
      question: 'What should I prepare before installing Botler?',
      answer:
        'We only need your current web pages, price lists or documents, logo, and opening hours. Botler takes care of the rest.'
    }
  ]
};

const FaqChatbots = () => {
  const { language } = useLanguage();
  const faqs = language === 'en' ? chatbotFaqContent.en : chatbotFaqContent.fr;
  const schema = generateFAQSchema({ questions: faqs });
  const pageTitle = language === 'en' ? 'Chatbot FAQ | Botler 360' : 'FAQ Chatbots | Botler 360';
  const pageDescription =
    language === 'en'
      ? 'Find answers to the most common questions about Botler 360 chatbots: setup, pricing, customization, integrations, and performance.'
      : 'Toutes les réponses aux questions fréquentes sur les chatbots Botler 360 : installation, tarifs, personnalisation, intégrations et performances.';

  return (
    <div className="fade-in">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={buildCanonicalUrl('/faq-chatbots')} />
      </Helmet>

      <JsonLd data={schema} />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-sm uppercase tracking-wide text-blue-600 font-semibold">
              {language === 'en' ? 'Botler 360 Support' : 'Support Botler 360'}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold botler-text-navy">
              {language === 'en' ? 'Chatbot frequently asked questions' : 'FAQ complète sur les chatbots'}
            </h1>
            <p className="text-lg text-gray-600">
              {language === 'en'
                ? 'Explore everything you need to know about deploying and scaling a Botler chatbot for your activity.'
                : 'Découvrez toutes les informations essentielles pour déployer et faire évoluer un chatbot Botler pour votre activité.'}
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="max-w-5xl mx-auto space-y-4">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                open={index === 0}
              >
                <summary className="font-semibold text-lg text-[#030259] cursor-pointer flex items-center">
                  <span>{item.question}</span>
                </summary>
                <p className="mt-4 text-gray-700 leading-relaxed whitespace-pre-line">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FaqChatbots;
