import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';

const PolitiqueCookies = () => {
  const { language } = useLanguage();
  const seo = getPageMetadata('politique-cookies', language);

  const defaultTitle = language === 'en' ? 'Cookie Policy - Botler 360' : 'Politique de cookies - Botler 360';
  const defaultDescription =
    language === 'en'
      ? 'Cookie policy for the Botler 360 website: consent management with Tarteaucitron, categories used, retention and browser settings.'
      : "Politique d'utilisation des cookies du site Botler 360 : gestion du consentement via Tarteaucitron, types de cookies utilisés, durée de conservation et paramétrage.";

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>{seo?.title || defaultTitle}</title>
        <meta name="description" content={seo?.description || defaultDescription} />
        {seo?.canonicalPath && <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />}
      </Helmet>

      <article className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 sm:p-10 space-y-10 text-gray-700 leading-relaxed">
        <CookieContent language={language} />
      </article>
    </div>
  );
};

const CookieContent = ({ language }) => {
  if (language === 'en') {
    return (
      <>
        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Cookie Policy - Botler360</h1>
          <p className="text-gray-600">Last updated: 03 November 2025</p>
        </header>

        <section className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-blue-800">1. Introduction</h2>
            <p className="mt-2">
              This policy explains how cookies and similar trackers are used on the Botler360 website. When you browse the site, cookies can be stored on your device (computer, smartphone, tablet).
            </p>
            <p className="mt-2">
              You can manage or withdraw your consent at any time via our Tarteaucitron consent banner accessible from the "Cookie settings" link displayed at the bottom of every page.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">2. What is a cookie?</h2>
            <p className="mt-2">
              A cookie is a small text file stored on your device when you visit a website. It can:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Ensure the site runs properly;</li>
              <li>Remember your preferences;</li>
              <li>Measure traffic and performance;</li>
              <li>Display content tailored to your interests.</li>
            </ul>
            <p className="mt-2">
              Cookies may be first-party (placed by botler360.com) or third-party (placed by partners such as Google or YouTube).
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">3. Consent management with Tarteaucitron</h2>
            <p className="mt-2">
              Botler360 uses the Tarteaucitron.js consent manager, compliant with CNIL and GDPR recommendations. It allows you to:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Accept or refuse cookies by service category (analytics, media, social networks, etc.);</li>
              <li>Change your choices at any time;</li>
              <li>View the full list of services and their respective policies.</li>
            </ul>
            <p className="mt-2">Consent is stored for a maximum of 6 months before being requested again.</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-blue-800">4. Types of cookies used on Botler360</h2>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-blue-700">a) Strictly necessary cookies</h3>
              <p>Essential for the website to function correctly and cannot be disabled in our systems.</p>
              <p>Examples: session management, security, storage of consent choices.</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-blue-700">b) Audience measurement (analytics) cookies</h3>
              <p>
                These cookies help us understand traffic and usage so we can improve the experience. They are only set if you consent via Tarteaucitron.
              </p>
              <p>Examples: Google Analytics, Matomo or equivalent tools.</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-blue-700">c) External content and social media cookies</h3>
              <p>
                Third-party services (YouTube, Vimeo, LinkedIn, Google Maps, etc.) may place cookies to display videos, maps or sharing buttons. These cookies require your explicit consent.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">5. Cookie retention</h2>
            <p className="mt-2">
              Cookies are stored for a maximum of 13 months from the date they are placed on your device. Information collected through cookies is kept for up to 25 months.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">6. Managing cookies</h2>
            <p className="mt-2">
              You can accept or refuse cookies using the Tarteaucitron banner or by clicking the "Cookie settings" link available on the site.
            </p>
            <p className="mt-2">
              You can also configure your browser to refuse cookies (note: some features may no longer work properly).
            </p>
            <p className="mt-2">Learn more about managing cookies in different browsers:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li><a className="text-blue-700 underline" href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
              <li><a className="text-blue-700 underline" href="https://support.mozilla.org/en-US/kb/clear-cookies-and-site-data-firefox" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
              <li><a className="text-blue-700 underline" href="https://support.apple.com/guide/safari/manage-cookies-and-website-data-sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
              <li><a className="text-blue-700 underline" href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">7. Contact</h2>
            <p className="mt-2">For any question about this policy or the processing of your personal data:</p>
            <p className="mt-2">
              <strong>Botler 360 Ltd</strong>
              <br />
              Email: <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Politique de cookies - Botler360</h1>
        <p className="text-gray-600">Dernière mise à jour : 03 novembre 2025</p>
      </header>

      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-blue-800">1. Introduction</h2>
          <p className="mt-2">
            La présente politique informe les utilisateurs du site Botler360 sur l’utilisation des cookies et autres traceurs. Lors de la consultation du site, des cookies peuvent être déposés sur votre appareil (ordinateur, smartphone, tablette).
          </p>
          <p className="mt-2">
            Vous pouvez gérer ou retirer votre consentement à tout moment grâce au module Tarteaucitron accessible via le lien « Gestion des cookies » en bas de chaque page.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">2. Qu’est-ce qu’un cookie ?</h2>
          <p className="mt-2">
            Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite d’un site internet. Il permet :
          </p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>d’assurer le bon fonctionnement du site ;</li>
            <li>de mémoriser vos préférences ;</li>
            <li>d’établir des statistiques de fréquentation ;</li>
            <li>d’afficher des contenus adaptés à vos centres d’intérêt.</li>
          </ul>
          <p className="mt-2">
            Les cookies peuvent être internes (botler360.com) ou tiers (Google, YouTube, etc.).
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">3. Gestion du consentement avec Tarteaucitron</h2>
          <p className="mt-2">
            Le site utilise le gestionnaire de consentement Tarteaucitron.js, conforme aux recommandations de la CNIL et du RGPD. Ce système permet :
          </p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>d’accepter ou de refuser le dépôt de cookies par catégorie de service ;</li>
            <li>de modifier vos choix à tout moment ;</li>
            <li>d’accéder à la liste complète des services utilisés et à leurs politiques.</li>
          </ul>
          <p className="mt-2">Le consentement est conservé au maximum 6 mois.</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-blue-800">4. Types de cookies utilisés sur Botler360</h2>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-blue-700">a) Cookies strictement nécessaires</h3>
            <p>Indispensables au bon fonctionnement du site et ne pouvant pas être désactivés.</p>
            <p>Exemples : gestion de session, sécurité, mémorisation des choix de consentement.</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-blue-700">b) Cookies de mesure d’audience</h3>
            <p>
              Ces cookies permettent d’analyser la fréquentation et l’utilisation du site afin d’améliorer l’expérience. Ils ne sont déposés qu’avec votre consentement via Tarteaucitron.
            </p>
            <p>Exemples : Google Analytics, Matomo ou outils équivalents.</p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-blue-700">c) Cookies de contenu externe et réseaux sociaux</h3>
            <p>
              Des services tiers (YouTube, Vimeo, LinkedIn, Google Maps, etc.) peuvent déposer des cookies pour afficher des vidéos, cartes ou boutons de partage. Leur dépôt nécessite votre consentement explicite.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">5. Durée de conservation</h2>
          <p className="mt-2">
            Les cookies sont conservés pendant 13 mois maximum à compter de leur dépôt sur votre terminal. Les informations associées peuvent être conservées jusqu’à 25 mois.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">6. Paramétrage des cookies</h2>
          <p className="mt-2">
            Vous pouvez accepter ou refuser les cookies via le bandeau Tarteaucitron ou en cliquant sur le lien « Gestion des cookies » disponible sur le site.
          </p>
          <p className="mt-2">
            Il est également possible de configurer votre navigateur pour bloquer les cookies (attention : certaines fonctionnalités pourraient être limitées).
          </p>
          <p className="mt-2">Pour en savoir plus :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li><a className="text-blue-700 underline" href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">Google Chrome</a></li>
            <li><a className="text-blue-700 underline" href="https://support.mozilla.org/fr/kb/activer-desactiver-cookies-preferences" target="_blank" rel="noopener noreferrer">Mozilla Firefox</a></li>
            <li><a className="text-blue-700 underline" href="https://support.apple.com/fr-fr/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">Safari</a></li>
            <li><a className="text-blue-700 underline" href="https://support.microsoft.com/fr-fr/microsoft-edge/supprimer-les-cookies-dans-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer">Microsoft Edge</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">7. Contact</h2>
          <p className="mt-2">Pour toute question concernant cette politique ou le traitement de vos données personnelles :</p>
          <p className="mt-2">
            <strong>Botler 360 Ltd</strong>
            <br />
            E-mail : <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
          </p>
        </div>
      </section>
    </>
  );
};

export default PolitiqueCookies;
