import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';

const PolitiqueConfidentialite = () => {
  const { language } = useLanguage();
  const seo = getPageMetadata('politique-confidentialite', language);

  const defaultTitle = language === 'en' ? 'Privacy Policy - Botler 360' : 'Politique de confidentialité - Botler 360';
  const defaultDescription =
    language === 'en'
      ? 'Privacy policy for the Botler 360 website: collection, use, protection and retention of personal data under GDPR and UK GDPR.'
      : 'Politique de confidentialité de Botler 360 : collecte, utilisation, protection et durée de conservation des données personnelles conformément au RGPD et au UK GDPR.';

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>{seo?.title || defaultTitle}</title>
        <meta name="description" content={seo?.description || defaultDescription} />
        {seo?.canonicalPath && <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />}
      </Helmet>

      <article className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6 sm:p-10 space-y-10 text-gray-700 leading-relaxed">
        <PrivacyContent language={language} />
      </article>
    </div>
  );
};

const PrivacyContent = ({ language }) => {
  if (language === 'en') {
    return (
      <>
        <header className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Privacy Policy - Botler360</h1>
          <p className="text-gray-600">Last updated: 03 November 2025</p>
        </header>

        <section className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-blue-800">1. Introduction</h2>
            <p className="mt-2">
              This privacy policy explains how Botler 360 Ltd, publisher of the Botler360 website, collects, uses and protects personal data in accordance with the EU GDPR and the UK GDPR. By using the site, you accept the practices described below.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">2. Identity of the data controller</h2>
            <p className="mt-2">Data controller:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Botler 360 Ltd</li>
              <li>Company number: 10644529</li>
              <li>10 Cousins Close, Yiewsley, West Drayton, England, UB7 8QG</li>
              <li>
                Email: <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">3. Personal data collected</h2>
            <p className="mt-2">
              We only collect the data strictly necessary for the stated purposes. This may include:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Identification data: name, surname, email address, phone number;</li>
              <li>Browsing data: IP address, device type, browser, pages viewed, session duration;</li>
              <li>Form data: messages, preferences, contact or quote requests;</li>
              <li>Cookies and trackers managed through the Tarteaucitron consent module.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">4. Purposes of processing</h2>
            <p className="mt-2">Your data are used to:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Answer contact or information requests;</li>
              <li>Manage customer and prospect relationships;</li>
              <li>Ensure the proper operation and security of the site;</li>
              <li>Analyze traffic and improve our content;</li>
              <li>Send marketing communications (only with explicit consent).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">5. Legal basis</h2>
            <p className="mt-2">Processing is based on:</p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Performance of a contract or pre-contractual measures (contact form, service request);</li>
              <li>User consent (cookies, newsletters, marketing);</li>
              <li>The company’s legitimate interest (continuous improvement, security);</li>
              <li>Compliance with legal obligations (accounting, dispute management).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">6. Data recipients</h2>
            <p className="mt-2">
              Data are processed by Air Drone Productions internal teams and, when necessary, by service providers bound by confidentiality agreements:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Hosting: Google Cloud EMEA Limited, Dublin, Ireland;</li>
              <li>Analytics and measurement tools (if enabled), such as Google Analytics, only with consent.</li>
            </ul>
            <p className="mt-2">No data are sold or transferred to third parties for commercial purposes.</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">7. Transfers outside the UK / EU</h2>
            <p className="mt-2">
              Some providers (notably Google) may transfer data outside the European Economic Area. These transfers rely on Standard Contractual Clauses (SCCs) and safeguards validated by the European Commission and the UK ICO.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">8. Data retention</h2>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Contact data: 3 years after the last interaction;</li>
              <li>Customer data: duration of the contract plus legal obligations (up to 10 years for accounting);</li>
              <li>Cookies: up to 13 months from deposit;</li>
              <li>Consent records: 6 months (renewed through Tarteaucitron).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">9. Your rights</h2>
            <p className="mt-2">
              Under GDPR and UK GDPR you can exercise the following rights:
            </p>
            <ul className="mt-2 space-y-1 list-disc list-inside">
              <li>Access your data;</li>
              <li>Rectify inaccurate information;</li>
              <li>Request erasure (“right to be forgotten”);</li>
              <li>Request restriction of processing;</li>
              <li>Object to processing;</li>
              <li>Obtain data portability in a readable format.</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, contact <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a> and specify your identity and request.
            </p>
            <p className="mt-2">
              If you believe your rights are not respected you may lodge a complaint with the ICO (<a href="https://www.ico.org.uk" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.ico.org.uk</a>) or with the CNIL (<a href="https://www.cnil.fr" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">10. Data security</h2>
            <p className="mt-2">
              We implement appropriate technical and organizational measures to ensure the confidentiality and security of your data: encryption, firewalls, backups, access controls, etc. In the event of a personal data breach, authorities and impacted users will be notified in accordance with regulations.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">11. External links</h2>
            <p className="mt-2">
              The site may contain links to third-party websites. We are not responsible for their content or privacy practices. Please review their privacy policies.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-blue-800">12. Policy updates</h2>
            <p className="mt-2">
              This policy may be updated to reflect legal or technical changes. The version displayed on the site at the time of your visit is the one in force.
            </p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900">Politique de confidentialité - Botler360</h1>
        <p className="text-gray-600">Dernière mise à jour : 03 novembre 2025</p>
      </header>

      <section className="space-y-8">
        <div>
          <h2 className="text-2xl font-semibold text-blue-800">1. Introduction</h2>
          <p className="mt-2">
            La présente politique de confidentialité décrit la manière dont Botler 360 Ltd, société éditrice du site Botler360, collecte, utilise et protège les données personnelles des utilisateurs conformément au RGPD (UE) et au UK GDPR. En utilisant notre site, vous acceptez les pratiques décrites dans cette politique.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">2. Identité du responsable du traitement</h2>
          <p className="mt-2">Responsable du traitement :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Botler 360 Ltd</li>
            <li>Company number : 10644529</li>
            <li>10 Cousins Close, Yiewsley, West Drayton, England, UB7 8QG</li>
            <li>
              E-mail : <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">3. Données personnelles collectées</h2>
          <p className="mt-2">
            Nous collectons uniquement les données strictement nécessaires à nos finalités. Les informations concernées peuvent inclure :
          </p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Données d’identification : nom, prénom, adresse e-mail, téléphone ;</li>
            <li>Données de navigation : adresse IP, type d’appareil, navigateur, pages consultées, durée de la visite ;</li>
            <li>Données issues des formulaires : messages, préférences, demandes de contact ou de devis ;</li>
            <li>Cookies et traceurs gérés via le module de consentement Tarteaucitron.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">4. Finalités du traitement</h2>
          <p className="mt-2">Vos données sont utilisées pour :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Répondre à vos demandes de contact ou d’information ;</li>
            <li>Gérer les relations clients et prospects ;</li>
            <li>Assurer le fonctionnement et la sécurité du site ;</li>
            <li>Analyser l’audience et améliorer nos contenus ;</li>
            <li>Diffuser des communications marketing (uniquement sur consentement explicite).</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">5. Base légale du traitement</h2>
          <p className="mt-2">Les traitements reposent sur :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>L’exécution d’un contrat ou de mesures précontractuelles (formulaire de contact, demande de service) ;</li>
            <li>Le consentement de l’utilisateur (cookies, newsletters, marketing) ;</li>
            <li>L’intérêt légitime de la société (amélioration continue du site, sécurité) ;</li>
            <li>Le respect d’obligations légales (comptabilité, gestion des litiges).</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">6. Destinataires des données</h2>
          <p className="mt-2">
            Les données sont traitées par les équipes internes de Botler 360 Ltd et, le cas échéant, par des prestataires techniques soumis à des obligations de confidentialité :
          </p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Hébergement : Google Cloud EMEA Limited, Dublin, Ireland ;</li>
            <li>Outils d’analyse et de mesure (si activés) : ex. Google Analytics, uniquement avec consentement.</li>
          </ul>
          <p className="mt-2">Aucune donnée n’est vendue ni transférée à des tiers à des fins commerciales.</p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">7. Transferts hors Royaume-Uni / Union européenne</h2>
          <p className="mt-2">
            Certains prestataires (notamment Google) peuvent transférer des données hors de l’Espace économique européen. Ces transferts sont encadrés par des clauses contractuelles types (SCC) et des garanties validées par la Commission européenne et l’ICO.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">8. Durée de conservation</h2>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Données de contact : 3 ans après le dernier échange ;</li>
            <li>Données clients : durée du contrat + obligations légales (jusqu’à 10 ans pour la comptabilité) ;</li>
            <li>Cookies : jusqu’à 13 mois à compter du dépôt ;</li>
            <li>Consentement : conservé 6 mois (renouvelé via Tarteaucitron).</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">9. Vos droits</h2>
          <p className="mt-2">Conformément au RGPD et au UK GDPR, vous disposez des droits suivants :</p>
          <ul className="mt-2 space-y-1 list-disc list-inside">
            <li>Accès à vos données ;</li>
            <li>Rectification des informations inexactes ;</li>
            <li>Effacement (« droit à l’oubli ») ;</li>
            <li>Limitation du traitement ;</li>
            <li>Opposition au traitement de vos données ;</li>
            <li>Portabilité de vos données dans un format lisible.</li>
          </ul>
          <p className="mt-2">
            Pour exercer vos droits, contactez <a href="mailto:contact@botler360.com" className="text-blue-700 underline">contact@botler360.com</a> en précisant votre identité et l’objet de votre demande.
          </p>
          <p className="mt-2">
            Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de l’ICO (<a href="https://www.ico.org.uk" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.ico.org.uk</a>) ou de la CNIL (<a href="https://www.cnil.fr" className="text-blue-700 underline" target="_blank" rel="noopener noreferrer">www.cnil.fr</a>).
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">10. Sécurité des données</h2>
          <p className="mt-2">
            Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour garantir la sécurité et la confidentialité de vos données : chiffrement, pare-feu, sauvegardes, contrôle d’accès, etc. En cas de violation de données personnelles, les autorités compétentes et les personnes concernées seront notifiées conformément à la réglementation.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">11. Liens externes</h2>
          <p className="mt-2">
            Le site peut contenir des liens vers d’autres sites. Nous ne sommes pas responsables du contenu ni des pratiques de confidentialité de ces sites tiers. Nous vous recommandons de consulter leur politique de confidentialité.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-blue-800">12. Modification de la politique</h2>
          <p className="mt-2">
            La présente politique peut être mise à jour pour refléter les évolutions légales ou techniques. La version en vigueur est celle publiée sur le site à la date de votre consultation.
          </p>
        </div>
      </section>
    </>
  );
};

export default PolitiqueConfidentialite;
