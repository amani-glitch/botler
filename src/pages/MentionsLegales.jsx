import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';

const MentionsLegales = () => {
  const { language } = useLanguage();
  const seo = getPageMetadata('mentions-legales', language);

  const defaultTitle = language === 'en' ? 'Legal Notice - Botler 360' : 'Mentions légales - Botler 360';
  const defaultDescription =
    language === 'en'
      ? 'Legal notice for the Botler 360 website: publisher, hosting, intellectual property, personal data and governing law.'
      : 'Mentions légales du site Botler 360.';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>{seo?.title || defaultTitle}</title>
        <meta name="description" content={seo?.description || defaultDescription} />
        {seo?.canonicalPath && <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />}
      </Helmet>

      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 sm:p-10 space-y-10">
        <MentionsLegalesContent language={language} />
      </div>
    </div>
  );
};

const MentionsLegalesContent = ({ language }) => {
  if (language === 'en') {
    return (
      <>
        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Legal Notice - Botler360</h1>
          <p className="text-gray-600">Last updated: 03 November 2025</p>
        </header>

        <section className="space-y-6 text-gray-700 leading-relaxed">
          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Website Publisher</h2>
            <p className="mt-2">
              The Botler360 website is published by the company:
            </p>
            <ul className="mt-2 space-y-1">
              <li><strong>Botler 360 Ltd</strong></li>
              <li>Company number: 10644529</li>
              <li>Company type: Private Limited Company</li>
              <li>Incorporation date: 1 March 2017</li>
              <li>Registered office: 10 Cousins Close, Yiewsley, West Drayton, England, UB7 8QG</li>
              <li>Company status: Active</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Legal Representative / Publishing Director</h2>
            <p className="mt-2">Yacine Bakouche</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Contact</h2>
            <ul className="mt-2 space-y-1">
              <li>Email: <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a></li>
              <li>Phone: +44 208 144 3218</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Hosting Provider</h2>
            <p className="mt-2">The site is hosted by:</p>
            <ul className="mt-2 space-y-1">
              <li><strong>Google Cloud EMEA Limited</strong></li>
              <li>Velasco, Clanwilliam Place, Dublin 2, Ireland</li>
              <li>VAT number: IE3668997OH</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Intellectual Property</h2>
            <p className="mt-2">
              The Botler name and logo are registered trademarks. Botler is registered with the EUIPO (European Union Intellectual Property Office)
              under number 019192088, filed on 10 September 2025 (expiry: 23 May 2035). Owner: Yacine Bakouche.
            </p>
            <p className="mt-2">
              All website contents (texts, images, videos, logos, graphics, databases, etc.) are protected by copyright and intellectual property law.
              Any reproduction, representation, adaptation or distribution, in whole or in part, is prohibited without the prior written consent of Botler 360 Ltd or the holders of the relevant rights.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Personal Data (GDPR / UK GDPR)</h2>
            <p className="mt-2">
              Data controller: Botler 360 Ltd - contact: <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
            </p>
            <p className="mt-2">Purpose: managing contact requests, improving services, customer follow-up and marketing communications (subject to consent).</p>
            <p className="mt-2">Data collected: name, surname, email address, phone number, connection data.</p>
            <p className="mt-2">Retention period: 3 years after the last contact or longer if required by law.</p>
            <p className="mt-2">Recipients: internal teams and technical providers (Google Cloud Platform, CRM tools, etc.) bound by confidentiality obligations.</p>
            <p className="mt-2">
              Your rights: access, rectification, erasure, restriction, objection and portability. To exercise them, contact <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>.
            </p>
            <p className="mt-2">
              UK users may contact the ICO (Information Commissioner's Office) - <a href="https://www.ico.org.uk" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.ico.org.uk</a>.
              EU users may contact the CNIL - <a href="https://www.cnil.fr" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Cookies</h2>
            <p className="mt-2">
              Botler360 uses cookies to ensure proper operation, improve user experience, produce analytics and display tailored content. Consent is managed with the Tarteaucitron tool.
            </p>
            <p className="mt-2">This system lets you:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>accept or refuse cookies via the banner shown on your first visit,</li>
              <li>update your choices at any time via the "Cookie settings" link available on the site,</li>
              <li>access the full list of services using trackers, their purposes and retention periods.</li>
            </ul>
            <p className="mt-2">
              Learn more in our <a href="/politique-cookies" className="text-blue-700 underline">Cookie Policy</a>.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Liability</h2>
            <p className="mt-2">
              The information published on the site is provided for guidance only. Botler 360 Ltd cannot be held liable for errors, omissions or damages resulting from use of the site.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Hyperlinks</h2>
            <p className="mt-2">
              The site may contain links to external websites. Botler 360 Ltd declines any responsibility for their content.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">Governing Law & Jurisdiction</h2>
            <p className="mt-2">
              This legal notice is governed by English law. Any dispute relating to its interpretation or execution falls under the exclusive jurisdiction of the British courts.
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Mentions légales - Botler360</h1>
        <p className="text-gray-600">Dernière mise à jour : 03 novembre 2025</p>
      </header>

      <section className="space-y-6 text-gray-700 leading-relaxed">
        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Éditeur du site</h2>
          <p className="mt-2">
            Le site Botler360 est édité par la société :
          </p>
          <ul className="mt-2 space-y-1">
            <li><strong>Botler 360 Ltd</strong></li>
            <li>Company number : 10644529</li>
            <li>Company type : Private Limited Company</li>
            <li>Date d'incorporation : 1 mars 2017</li>
            <li>Registered office address : 10 Cousins Close, Yiewsley, West Drayton, England, UB7 8QG</li>
            <li>Company status : Active</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Représentant légal / Directeur de la publication</h2>
          <p className="mt-2">Yacine Bakouche</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Contact</h2>
          <ul className="mt-2 space-y-1">
            <li>E-mail : <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a></li>
            <li>Téléphone : +44 208 144 3218</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Hébergeur</h2>
          <p className="mt-2">Le site Botler360 est hébergé par :</p>
          <ul className="mt-2 space-y-1">
            <li><strong>Google Cloud EMEA Limited</strong></li>
            <li>Velasco, Clanwilliam Place, Dublin 2, Ireland</li>
            <li>VAT number : IE3668997OH</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Propriété intellectuelle</h2>
          <p className="mt-2">
            Le nom et le logo Botler™ sont des marques déposées. La marque Botler est enregistrée auprès de l'EUIPO (European Union Intellectual Property Office)
            sous le numéro 019192088, enregistrée le 10 septembre 2025 (expiration : 23 mai 2035). Titulaire : Yacine Bakouche.
          </p>
          <p className="mt-2">
            L'ensemble des contenus du site (textes, images, vidéos, logos, graphismes, bases de données, etc.) est protégé par le droit d'auteur et la propriété intellectuelle.
            Toute reproduction, représentation, adaptation ou diffusion, totale ou partielle, est interdite sans autorisation écrite préalable de Botler 360 Ltd ou du titulaire des droits concernés.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Données personnelles (RGPD / UK GDPR)</h2>
          <p className="mt-2">
            Responsable du traitement : Botler 360 Ltd - contact : <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
          </p>
          <p className="mt-2">Finalités : gestion des demandes de contact, amélioration des services, suivi clients, communication marketing (sur consentement).</p>
          <p className="mt-2">Données collectées : nom, prénom, adresse e-mail, téléphone, données de connexion.</p>
          <p className="mt-2">Durée de conservation : 3 ans après dernier contact ou conformément aux obligations légales.</p>
          <p className="mt-2">Destinataires : services internes et prestataires techniques (Google Cloud Platform, outils CRM, etc.) soumis à des obligations de confidentialité.</p>
          <p className="mt-2">
            Vos droits : accès, rectification, effacement, limitation, opposition et portabilité. Pour les exercer, contactez <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>.
          </p>
          <p className="mt-2">
            Les utilisateurs basés au Royaume-Uni peuvent s'adresser à l'ICO (Information Commissioner's Office) - <a href="https://www.ico.org.uk" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.ico.org.uk</a>.
            Les utilisateurs basés dans l'UE peuvent s'adresser à la CNIL - <a href="https://www.cnil.fr" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Cookies</h2>
          <p className="mt-2">
            Le site Botler360 utilise des cookies pour assurer son bon fonctionnement, améliorer l'expérience utilisateur, réaliser des statistiques de visite et proposer des contenus adaptés.
            La gestion du consentement est assurée par Tarteaucitron.
          </p>
          <p className="mt-2">Ce système permet à l'utilisateur :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>d'accepter ou de refuser tout ou partie des cookies via un bandeau d'information dès la première visite,</li>
            <li>de modifier ses choix à tout moment depuis l'icône "Gestion des cookies" présente sur le site,</li>
            <li>d'obtenir la liste complète des services utilisant des traceurs, leurs finalités et leur durée de conservation.</li>
          </ul>
          <p className="mt-2">
            Pour plus d'informations, consultez notre <a href="/politique-cookies" className="text-blue-700 underline">Politique de cookies</a>.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Responsabilité</h2>
          <p className="mt-2">
            Les informations publiées sur le site le sont à titre indicatif. Botler 360 Ltd ne saurait être tenue responsable des erreurs, omissions ou dommages résultant de l'utilisation du site.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Liens hypertextes</h2>
          <p className="mt-2">
            Des liens vers d'autres sites peuvent être proposés. Botler 360 Ltd décline toute responsabilité quant à leur contenu.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">Droit applicable - Juridiction compétente</h2>
          <p className="mt-2">
            Les présentes mentions légales sont régies par le droit anglais. Tout litige relatif à leur interprétation ou exécution relève de la compétence exclusive des tribunaux britanniques.
          </p>
        </div>
      </section>
    </>
  );
};

export default MentionsLegales;
