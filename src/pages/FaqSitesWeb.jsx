import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import JsonLd from '../components/JsonLd';
import { generateFAQSchema } from '../utils/schemaUtils';
import { buildCanonicalUrl } from '../utils/seoUtils';

const websiteFaqContent = {
  fr: [
    {
      question: 'Proposez-vous vraiment un site à 249 € ? ',
      answer:
        "Oui. Le forfait inclut un site vitrine complet avec un chatbot offert pendant un mois. Le site est optimisé pour la visibilité sur les moteurs de recherche et les outils d'intelligence artificielle comme ChatGPT."
    },
    {
      question: 'Comment fonctionne le paiement à la mise en ligne ? ',
      answer:
        'Nous livrons une version démo complète. Vous la testez, demandez un lot de corrections si nécessaire, nous ajustons, puis nous mettons en ligne la version finale. Vous payez uniquement une fois le site validé.'
    },
    {
      question: 'Pourquoi le prix est-il aussi bas ? ',
      answer:
        "Parce que nous utilisons l'intelligence artificielle à chaque étape de production. Résultat : des coûts humains réduits et un tarif très compétitif."
    },
    {
      question: 'Quel délai pour être en ligne ? ',
      answer:
        'La plupart des sites sont finalisés en trois jours ouvrés après réception de vos contenus. Le délai dépend surtout de la rapidité de vos retours.'
    },
    {
      question: 'Puis-je ajouter des options plus tard ? ',
      answer:
        "Oui. Vous pouvez démarrer avec l'offre à 249 € puis demander un devis pour des fonctionnalités supplémentaires quand vous en avez besoin."
    },
    {
      question: 'Qui possède le site, le domaine et l’hébergement ? ',
      answer:
        'Vous restez propriétaire de votre site. Nous l’hébergeons dans notre infrastructure sans surcoût et gérons le nom de domaine pour vous.'
    },
    {
      question: 'Que se passe-t-il si je n’ai pas tous les contenus ? ',
      answer:
        'Nous intégrons des textes temporaires et des images libres de droits pour produire une version démo, puis nous attendons vos contenus définitifs avant la mise en ligne.'
    },
    {
      question: 'Proposez-vous l’e-commerce ? ',
      answer:
        'Non, nous réalisons uniquement des sites vitrines. En revanche, nous proposons des applications mobiles pour créer votre boutique en ligne et nos chatbots peuvent vendre vos produits.'
    },
    {
      question: 'Faites-vous la maintenance ? ',
      answer:
        'Oui. Notre équipe prend en charge les modifications nécessaires et assure la maintenance courante dans la limite du raisonnable.'
    },
    {
      question: 'Et si je ne suis pas satisfait(e) ? ',
      answer:
        "La validation sur l'environnement de préproduction et les allers-retours de corrections garantissent le résultat attendu. Au-delà, nous pouvons chiffrer des ajustements supplémentaires."
    },
    {
      question: 'Qu’est-ce qu’un site vitrine et à quoi sert-il pour une petite entreprise ? ',
      answer:
        'Un site vitrine présente votre activité, vos services et vos coordonnées afin d’améliorer votre visibilité locale et de gagner en crédibilité.'
    },
    {
      question: 'Combien coûte la création d’un site vitrine avec Botler360 ? ',
      answer:
        'Le tarif est de 249 € tout compris : création, design, contenu, hébergement et maintenance.'
    },
    {
      question: 'Est-ce que Botler360 peut créer un site pour mon commerce, mon artisanat ou mon association ? ',
      answer:
        'Oui. Nous accompagnons toutes les petites entreprises, artisans, associations et structures locales.'
    },
    {
      question: 'Ai-je besoin de compétences techniques pour utiliser Botler360 ? ',
      answer:
        'Aucune compétence n’est nécessaire. Nous nous occupons de tout, de la conception à la mise en ligne.'
    },
    {
      question: 'Mon site sera-t-il optimisé pour le référencement local (SEO) ? ',
      answer:
        'Oui. Nous optimisons automatiquement votre site pour le SEO local afin d’améliorer votre visibilité sur Google.'
    },
    {
      question: 'Puis-je connecter mon site Botler360 à Google Maps et Google Business Profile ? ',
      answer:
        'Oui. Nous intégrons Google Maps, votre fiche Google Business et vos réseaux sociaux si vous le souhaitez.'
    },
    {
      question: 'Le site créé par Botler360 sera-t-il responsive ? ',
      answer:
        'Oui. Votre site est 100 % responsive et s’adapte à tous les supports, mobiles comme tablettes.'
    },
    {
      question: 'Est-ce que Botler360 peut écrire mes textes et descriptions ? ',
      answer:
        'Oui. Nous générons des contenus professionnels adaptés à votre activité, même si vos propres textes restent idéaux quand ils sont disponibles.'
    },
    {
      question: 'Qui s’occupe de la maintenance et des mises à jour du site Botler360 ? ',
      answer:
        'Botler360 gère la maintenance technique, les mises à jour et les optimisations dans la durée.'
    },
    {
      question: 'Est-ce que je peux modifier mon site Botler360 après sa mise en ligne ? ',
      answer:
        'Oui. Vous pouvez demander des modifications à tout moment, toujours dans la limite du raisonnable.'
    },
    {
      question: 'Botler360 m’aide-t-il à choisir le design et la structure du site ? ',
      answer:
        'Oui. Nous vous proposons un design aligné sur votre activité et votre identité visuelle pour que le site vous ressemble.'
    },
    {
      question: 'Mon site Botler360 sera-t-il rapide et performant ? ',
      answer:
        'Oui. Les sites sont optimisés pour offrir un chargement rapide et une expérience fluide.'
    },
    {
      question: 'Peut-on intégrer des photos, vidéos ou une galerie dans mon site Botler360 ? ',
      answer:
        'Oui. Nous intégrons vos photos, vidéos et galeries pour valoriser vos réalisations.'
    },
    {
      question: 'Botler360 peut-il créer un site vitrine multilingue ? ',
      answer:
        'Oui. Nous pouvons proposer plusieurs langues sur votre site.'
    },
    {
      question: 'Mon site Botler360 sera-t-il sécurisé (HTTPS, RGPD, anti-spam) ? ',
      answer:
        'Oui. Les sites sont sécurisés, conformes RGPD et protégés contre le spam.'
    },
    {
      question: 'Comment Botler360 personnalise mon site selon mon activité ? ',
      answer:
        'Nous analysons votre activité, votre localisation et vos besoins pour créer un site sur mesure.'
    },
    {
      question: 'Puis-je intégrer un module de prise de rendez-vous ou de contact avec Botler360 ? ',
      answer:
        'Oui. Nous ajoutons des formulaires et des outils de prise de rendez-vous. Vous pouvez aussi tester gratuitement pendant un mois un chatbot qui s’occupe des demandes.'
    },
    {
      question: 'Mon site vitrine peut-il être relié à mon chatbot Botler360 ? ',
      answer:
        'Oui. Nous intégrons directement votre chatbot sur le site.'
    },
    {
      question: 'Botler360 propose-t-il l’hébergement et le nom de domaine ? ',
      answer:
        'Oui. L’hébergement et le nom de domaine sont inclus dans l’offre.'
    },
    {
      question: 'Quelles sont les étapes pour créer mon site avec Botler360 ? ',
      answer:
        'Vous répondez à quelques questions, Botler crée le site, vous validez, vous payez, puis nous le mettons en ligne.'
    },
    {
      question: 'Que faire si je n’ai pas de logo ou d’identité visuelle ? ',
      answer:
        'Nous pouvons créer un logo simple et une identité visuelle adaptée à votre activité.'
    },
    {
      question: 'Botler360 optimise-t-il mes textes pour Google et la recherche vocale (GSO) ? ',
      answer:
        'Oui. Tous les contenus sont optimisés pour le SEO et la recherche vocale.'
    },
    {
      question: 'Pourquoi choisir Botler360 plutôt qu’une agence web ? ',
      answer:
        'Parce que Botler360 est plus rapide, plus simple, plus économique et demande beaucoup moins d’efforts qu’une agence traditionnelle.'
    },
    {
      question: 'Puis-je migrer mon ancien site vers Botler360 ? ',
      answer:
        'Oui. Nous pouvons reprendre et moderniser votre site existant.'
    },
    {
      question: 'Que se passe-t-il si j’ai besoin d’ajouter des pages plus tard ? ',
      answer:
        'Nous pouvons ajouter de nouvelles pages quand vous le souhaitez.'
    },
    {
      question: 'Botler360 peut-il gérer mon site sur le long terme ? ',
      answer:
        'Oui. Nous assurons la maintenance, les mises à jour et les optimisations continues.'
    }
  ],
  en: [
    {
      question: 'Do you really offer a website for €249? ',
      answer:
        'Yes. The package includes a complete showcase website with a chatbot offered for one month. The site is optimized for search engines and AI tools such as ChatGPT.'
    },
    {
      question: 'How does the pay-on-go-live promise work? ',
      answer:
        'We deliver a full demo version. You test it, request one batch of revisions if needed, we adjust it, and then we publish the final version. You only pay once the site is validated.'
    },
    {
      question: 'Why is the price so low? ',
      answer:
        'Because we leverage artificial intelligence at every production step, which dramatically reduces human costs and keeps pricing very competitive.'
    },
    {
      question: 'How fast can the site go live? ',
      answer:
        'Most projects are completed within three business days after we receive your content. Timing mainly depends on how fast you provide feedback.'
    },
    {
      question: 'Can I add options later? ',
      answer:
        'Yes. Start with the €249 package and request a custom quote for advanced features whenever you need them.'
    },
    {
      question: 'Who owns the website, domain, and hosting? ',
      answer:
        'You remain the owner of your site. We host it in our infrastructure at no extra cost and manage the domain name for you.'
    },
    {
      question: 'What if I do not have all my content ready? ',
      answer:
        'We can insert temporary copy and royalty-free images to build a demo, then wait for your final content before the official launch.'
    },
    {
      question: 'Do you offer e-commerce? ',
      answer:
        'No, we focus on showcase websites. However, we provide mobile apps to build your online shop and our chatbots can also sell your products.'
    },
    {
      question: 'Do you handle maintenance? ',
      answer:
        'Yes. Our team manages reasonable updates and keeps your site maintained.'
    },
    {
      question: 'What happens if I am not satisfied? ',
      answer:
        'The staging approval and revision loop secure the result you expect. Beyond that, we can scope additional adjustments if required.'
    },
    {
      question: 'What is a showcase website and why is it useful for a small business? ',
      answer:
        'A showcase site highlights your activity, services, and contact details to boost local visibility and credibility.'
    },
    {
      question: 'How much does a showcase site cost with Botler360? ',
      answer:
        'The all-inclusive price is €249 covering design, content, hosting, and maintenance.'
    },
    {
      question: 'Can Botler360 build a site for my shop, craft business, or association? ',
      answer:
        'Yes. We support all kinds of small businesses, artisans, associations, and local organisations.'
    },
    {
      question: 'Do I need technical skills to work with Botler360? ',
      answer:
        'No skills are required. We handle everything from design to launch.'
    },
    {
      question: 'Will my site be optimised for local SEO? ',
      answer:
        'Yes. We automatically optimise your site for local SEO to improve your visibility on Google.'
    },
    {
      question: 'Can you connect my Botler360 site to Google Maps and Google Business Profile? ',
      answer:
        'Yes. We integrate Google Maps, your Business Profile, and your social accounts on request.'
    },
    {
      question: 'Will the site be responsive? ',
      answer:
        'Yes. Your site is fully responsive and adapts to every device, including phones and tablets.'
    },
    {
      question: 'Can Botler360 write my copy and descriptions? ',
      answer:
        'Yes. We generate professional copy tailored to your activity, though your own content is always welcome when available.'
    },
    {
      question: 'Who looks after maintenance and updates? ',
      answer:
        'Botler360 takes care of technical maintenance, updates, and ongoing optimisations.'
    },
    {
      question: 'Can I request changes after the site is live? ',
      answer:
        'Yes. You can request updates anytime, within reasonable scope.'
    },
    {
      question: 'Will Botler360 help me choose the design and structure? ',
      answer:
        'Yes. We propose a layout aligned with your activity and brand identity so the site feels like you.'
    },
    {
      question: 'Will my Botler360 site be fast and performant? ',
      answer:
        'Yes. We optimise each project for excellent loading speed and a smooth experience.'
    },
    {
      question: 'Can you integrate photos, videos, or a gallery? ',
      answer:
        'Yes. We showcase your photos, videos, and galleries to highlight your work.'
    },
    {
      question: 'Can Botler360 create a multilingual site? ',
      answer:
        'Yes. We can provide several languages on your site.'
    },
    {
      question: 'Is my Botler360 site secure (HTTPS, GDPR, anti-spam)? ',
      answer:
        'Yes. All sites are secure, GDPR compliant, and protected against spam.'
    },
    {
      question: 'How does Botler360 tailor the site to my business? ',
      answer:
        'We analyse your activity, location, and goals to craft a tailored experience.'
    },
    {
      question: 'Can I integrate booking or contact modules? ',
      answer:
        'Yes. We add forms and booking tools, and you can test a chatbot for free during one month to manage requests.'
    },
    {
      question: 'Can my showcase site connect to my Botler360 chatbot? ',
      answer:
        'Yes. We plug your chatbot directly into the website.'
    },
    {
      question: 'Do you provide hosting and the domain name? ',
      answer:
        'Yes. Hosting and the domain name are included.'
    },
    {
      question: 'What are the steps to build my site with Botler360? ',
      answer:
        'Answer a few questions, Botler builds your site, you validate it, you pay, and we go live.'
    },
    {
      question: 'What if I do not have a logo or visual identity? ',
      answer:
        'We can design a simple logo and a visual identity suited to your business.'
    },
    {
      question: 'Do you optimise my copy for Google and voice search? ',
      answer:
        'Yes. All content is optimised for SEO and voice search.'
    },
    {
      question: 'Why choose Botler360 instead of a traditional agency? ',
      answer:
        'Because Botler360 is faster, simpler, more affordable, and requires no effort from you compared with a classic agency.'
    },
    {
      question: 'Can I migrate my existing site to Botler360? ',
      answer:
        'Yes. We can rebuild and modernise your current website.'
    },
    {
      question: 'What if I need to add pages later? ',
      answer:
        'We can add new pages whenever you need them.'
    },
    {
      question: 'Can Botler360 manage my site long term? ',
      answer:
        'Yes. We handle maintenance, updates, and continuous improvements over time.'
    }
  ]
};

const FaqSitesWeb = () => {
  const { language } = useLanguage();
  const faqs = language === 'en' ? websiteFaqContent.en : websiteFaqContent.fr;
  const schema = generateFAQSchema({ questions: faqs });
  const pageTitle = language === 'en' ? 'Website FAQ | Botler 360' : 'FAQ Sites web | Botler 360';
  const pageDescription =
    language === 'en'
      ? 'Answers to every question about Botler 360 turnkey websites: delivery, pricing, ownership, SEO, maintenance, and options.'
      : 'Toutes les réponses sur les sites vitrines Botler 360 : livraisons, tarifs, propriété, SEO, maintenance et options.';

  return (
    <div className="fade-in">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={buildCanonicalUrl('/faq-sites-web')} />
      </Helmet>

      <JsonLd data={schema} />

      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-sm uppercase tracking-wide text-blue-600 font-semibold">
              {language === 'en' ? 'Botler 360 Support' : 'Support Botler 360'}
            </p>
            <h1 className="text-3xl md:text-5xl font-bold botler-text-navy">
              {language === 'en' ? 'Website frequently asked questions' : 'FAQ complète sur les sites web'}
            </h1>
            <p className="text-lg text-gray-600">
              {language === 'en'
                ? 'Understand how Botler 360 designs, launches, and maintains turnkey showcase websites for small businesses.'
                : 'Comprenez comment Botler 360 conçoit, met en ligne et maintient des sites vitrines clés en main pour les petites entreprises.'}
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

export default FaqSitesWeb;
