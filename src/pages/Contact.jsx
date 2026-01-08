import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';
import { getPageMetadata, buildCanonicalUrl } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { generateContactPageSchema } from '../utils/schemaUtils';
import { GOOGLE_SCRIPT_URL } from '../config/forms';
import { sendIntakeLead } from '../lib/intakeClient';

// 👇 RENSEIGNE ICI
// - Functions-style (Cloud Run functions)  => PATH = '' (chaîne vide)
// - Express (route /getSignedUrl)          => PATH = '/getSignedUrl'
const SIGNED_URL_ENDPOINT = 'https://get-signed-url-215323664878.europe-west1.run.app';
const SIGNED_URL_PATH = '/getSignedUrl'; // ou '/getSignedUrl'

const slug = (s) =>
  (s || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/');

const parseBucketFromSignedUrl = (signedUrl, fallbackObjectName) => {
  try {
    const url = new URL(signedUrl);
    const segments = url.pathname.split('/').filter(Boolean);
    if (segments[0] === 'upload' && segments[1] === 'storage' && segments[2] === 'v1' && segments[3] === 'b') {
      const bucket = decodeURIComponent(segments[4] || '');
      const objectName = url.searchParams.get('name') || fallbackObjectName;
      return { bucket, objectName };
    }
    if (url.hostname === 'storage.googleapis.com' && segments.length >= 2) {
      const bucket = decodeURIComponent(segments[0]);
      const objectName = decodeURIComponent(segments.slice(1).join('/')) || fallbackObjectName;
      return { bucket, objectName };
    }
  } catch (error) {
    console.warn('Unable to parse bucket from URL', error);
  }
  return { bucket: null, objectName: fallbackObjectName };
};

const Contact = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({ done: 0, total: 0 });
  const [error, setError] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    entreprise: '',
    secteur: '',
    typeProjet: '',
    message: '',
    // —— Champs site web (on les garde tous) ——
    objectifsSite: [],
    objectifsSiteAutre: '',
    publicCible: [],
    publicCibleAutre: '',
    fonctionnalites: [],
    fonctionnalitesAutre: '',
    refsUrls: '',
    aEviter: '',
    // —— GCS ——
    folderName: '',
    gcsFolderPrefix: '',
    uploadedFilesCount: 0,
  });
  const [uploadedAssets, setUploadedAssets] = useState([]);

  const secteurs = [
    t('home.sectors.tourisme.name').charAt(0).toUpperCase() + t('home.sectors.tourisme.name').slice(1).toLowerCase(),
    t('home.sectors.viticulture.name').charAt(0).toUpperCase() + t('home.sectors.viticulture.name').slice(1).toLowerCase(),
    t('home.sectors.restaurants.name').charAt(0).toUpperCase() + t('home.sectors.restaurants.name').slice(1).toLowerCase(),
    t('home.sectors.boulangerie.name').charAt(0).toUpperCase() + t('home.sectors.boulangerie.name').slice(1).toLowerCase(),
    t('home.sectors.immobilier.name').charAt(0).toUpperCase() + t('home.sectors.immobilier.name').slice(1).toLowerCase(),
    t('home.sectors.hebergements.name').charAt(0).toUpperCase() + t('home.sectors.hebergements.name').slice(1).toLowerCase(),
    t('general.other', 'Autre').charAt(0).toUpperCase() + t('general.other', 'Autre').slice(1).toLowerCase(),
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const toggleInArray = (field, value) => {
    setFormData((prev) => {
      const arr = new Set(prev[field] || []);
      if (arr.has(value)) arr.delete(value);
      else arr.add(value);
      return { ...prev, [field]: Array.from(arr) };
    });
  };

  const isSiteChosen = formData.typeProjet.includes('Site');

  // ————— Upload d’un DOSSIER vers GCS —————
  const handleFolderPicked = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const f0 = files[0];
    const rootFolder = (f0.webkitRelativePath || f0.name).split('/')[0] || 'folder';

    const prefix = `contact/${slug(formData.entreprise || 'no-company')}/${slug(formData.email || 'no-email')}/${slug(rootFolder)}`;

    setUploading(true);
    setUploadProgress({ done: 0, total: files.length });
    setError(null);

    try {
      let done = 0;
      const uploadedDetails = [];

      for (const file of Array.from(files)) {
        const rel = file.webkitRelativePath || file.name;
        const objectName = `${prefix}/${encodePath(rel)}`;

        const params = new URLSearchParams({
          objectName,
          contentType: file.type || 'application/octet-stream',
        });

        const url = `${SIGNED_URL_ENDPOINT}${SIGNED_URL_PATH}?${params.toString()}`;
        const r = await fetch(url, { method: 'GET' });

        if (!r.ok) {
          const txt = await r.text().catch(() => '');
          console.error('getSignedUrl FAIL', r.status, txt);
          throw new Error(`getSignedUrl failed (${r.status})`);
        }

        const { signedUrl } = await r.json();

        const put = await fetch(signedUrl, {
          method: 'PUT',
          headers: { 'Content-Type': file.type || 'application/octet-stream' },
          body: file,
        });

        if (!put.ok) {
          const txt = await put.text().catch(() => '');
          console.error('PUT FAIL', put.status, txt);
          throw new Error(`Upload failed (${put.status})`);
        }

        const storageInfo = parseBucketFromSignedUrl(signedUrl, objectName);
        uploadedDetails.push({
          bucket: storageInfo.bucket,
          objectName: storageInfo.objectName || objectName,
          originalName: file.name,
          size: file.size,
          contentType: file.type || 'application/octet-stream',
        });

        setUploadProgress({ done: ++done, total: files.length });
      }

      setFormData((prev) => ({
        ...prev,
        folderName: rootFolder,
        gcsFolderPrefix: prefix,
        uploadedFilesCount: files.length,
      }));
      if (uploadedDetails.length) {
        setUploadedAssets((prev) => [...prev, ...uploadedDetails]);
      }
    } catch (err) {
      console.error(err);
      setError(
        language === 'en'
          ? 'Upload failed. Check endpoint/path, CORS and bucket IAM.'
          : "Échec de l’upload. Vérifie endpoint/chemin, CORS et droits bucket."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (uploading) {
        throw new Error(
          language === 'en'
            ? 'Please wait for the folder upload to finish.'
            : 'Attendez la fin de l’upload du dossier.'
        );
      }

      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      queueIntakeAutomation();
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setError(
        err?.message ||
          (language === 'en'
            ? 'An error occurred while sending the form.'
            : "Une erreur est survenue lors de l'envoi du formulaire.")
      );
    } finally {
      setLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="fade-in">
        <section className="botler-bg-cream section-padding">
          <div className="container-max text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 botler-bg-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold botler-text-navy mb-4">
                {language === 'en' ? 'Thank you for your message!' : 'Merci pour votre message !'}
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                {language === 'en'
                  ? 'We have received your request and will get back to you as soon as possible.'
                  : 'Nous avons bien reçu votre demande et nous vous répondrons dans les plus brefs délais.'}
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold botler-text-navy mb-4">
                  {language === 'en' ? 'Next steps' : 'Prochaines étapes'}
                </h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>📞 {language === 'en' ? 'We will contact you within 24 hours' : 'Contact sous 24h'}</li>
                  <li>🎯 {language === 'en' ? 'We define specs together' : 'Cahier des charges ensemble'}</li>
                  <li>🚀 {language === 'en' ? 'Fast setup' : 'Mise en place rapide'}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const seo = getPageMetadata('contact', language);
  
  // Données structurées pour la page de contact
  const contactSchema = generateContactPageSchema({
    name: language === 'en' ? 'Contact Botler 360' : 'Contact Botler 360',
    description: language === 'en' 
      ? 'Contact the Botler 360 team to discuss your digital project and AI solutions.'
      : 'Contactez l\'équipe Botler 360 pour discuter de votre projet digital et solutions d\'IA.',
    url: 'https://www.botler360.com/contact',
    email: 'contact@botler360.com',
    telephone: '+33123456789',
    address: {
      streetAddress: '123 rue de l\'Innovation',
      addressLocality: 'Paris',
      postalCode: '75001',
      addressCountry: 'FR'
    }
  });

  const queueIntakeAutomation = () => {
    if (!formData.email) {
      return;
    }
    const payload = {
      source: 'contact',
      lead: {
        clientName: formData.entreprise || `${formData.prenom || ''} ${formData.nom || ''}`.trim() || formData.email,
        firstName: formData.prenom || '',
        lastName: formData.nom || '',
        email: formData.email,
        language,
      },
      form: {
        ...formData,
        language,
        submittedAt: new Date().toISOString(),
      },
      uploads: uploadedAssets,
    };
    sendIntakeLead(payload);
  };
  
  return (
    <div className="fade-in">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>
      
      <JsonLd data={contactSchema} />
      
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* — colonne gauche raccourcie — */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  {language === 'en' ? "Let's talk about your project" : 'Parlons de votre projet'}
                </h2>
                <p className="text-gray-600 mb-8">
                  {language === 'en'
                    ? 'Our team of experts is here to help.'
                    : "Notre équipe d'experts est là pour vous aider."}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold botler-text-navy mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  {language === 'en' ? 'Fast Process' : 'Processus rapide'}
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• {language === 'en' ? 'Response within 24h' : 'Réponse sous 24h'}</li>
                  <li>• {language === 'en' ? 'Free quote' : 'Devis gratuit'}</li>
                </ul>
              </div>
            </div>

            {/* — Formulaire — */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Identité */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'First Name' : 'Prénom'} *</label>
                    <input name="prenom" required value={formData.prenom} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'Last Name' : 'Nom'} *</label>
                    <input name="nom" required value={formData.nom} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'Professional Email' : 'Email professionnel'} *</label>
                    <input type="email" name="email" required value={formData.email} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'Phone' : 'Téléphone'}</label>
                    <input name="telephone" value={formData.telephone} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'Company' : 'Entreprise'} *</label>
                    <input name="entreprise" required value={formData.entreprise} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? "Business Sector" : "Secteur d'activité"}</label>
                    <select name="secteur" value={formData.secteur} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg">
                      <option value="">{language === 'en' ? 'Select a sector' : 'Sélectionnez un secteur'}</option>
                      {secteurs.map((s, i) => <option key={i} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium botler-text-navy mb-2">{language === 'en' ? 'Project Type' : 'Type de projet'} *</label>
                    <select name="typeProjet" required value={formData.typeProjet} onChange={handleChange}
                      className="w-full px-4 py-3 border rounded-lg">
                      <option value="">{language === 'en' ? 'Select a project type' : 'Sélectionnez un type de projet'}</option>
                      <option value="Chatbot">Chatbot</option>
                      <option value="Site web">{language === 'en' ? 'Website' : 'Site web'}</option>
                      <option value="Site web + Chatbot">{language === 'en' ? 'Website + Chatbot' : 'Site web + Chatbot'}</option>
                      <option value="Applications Mobiles">{language === 'en' ? 'Mobile Applications' : 'Applications Mobiles'}</option>
                      <option value="Podcast ou chanson personnalisée">{language === 'en' ? 'Custom Podcast or Song' : 'Podcast ou chanson personnalisée'}</option>
                      <option value="Video 360">{language === 'en' ? '360° Video' : 'Vidéo 360'}</option>
                      <option value="Visite virtuelle 3D">{language === 'en' ? '3D Virtual Tour' : 'Visite virtuelle 3D'}</option>
                    </select>
                  </div>
                </div>

                {/* — Bloc Site Web — */}
                {isSiteChosen && (
                  <div className="space-y-8 border border-gray-200 rounded-xl p-6">
                    <h3 className="text-xl font-semibold botler-text-navy">{language === 'en' ? 'Website details' : 'Détails du site web'}</h3>

                    {/* Objectifs */}
                    <div>
                      <label className="block text-sm font-medium botler-text-navy mb-3">1. {language === 'en' ? 'Website objectives' : 'Objectifs du site'}</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          { key: 'Institutionnel', fr: "Présenter l’entreprise / institutionnel", en: 'Corporate / institutional' },
                          { key: 'Leads', fr: 'Générer des leads / prospects', en: 'Generate leads / prospects' },
                          { key: 'Vitrine', fr: 'Créer une vitrine produit / portfolio', en: 'Product showcase / portfolio' },
                          { key: 'Autre', fr: 'Autre', en: 'Other' },
                        ].map((opt) => (
                          <label key={opt.key} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer">
                            <input type="checkbox"
                              checked={formData.objectifsSite.includes(opt.key)}
                              onChange={() => toggleInArray('objectifsSite', opt.key)} />
                            <span>{language === 'en' ? opt.en : opt.fr}</span>
                          </label>
                        ))}
                      </div>
                      {formData.objectifsSite.includes('Autre') && (
                        <input name="objectifsSiteAutre" value={formData.objectifsSiteAutre} onChange={handleChange}
                          placeholder={language === 'en' ? 'Describe your objective' : 'Précisez votre objectif'}
                          className="mt-3 w-full px-4 py-3 border rounded-lg" />
                      )}
                    </div>

                    {/* Public */}
                    <div>
                      <label className="block text-sm font-medium botler-text-navy mb-3">2. {language === 'en' ? 'Target audience' : 'Public cible'}</label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {['B2B', 'B2C', 'Interne', 'Grand public', 'Autre'].map((seg) => (
                          <label key={seg} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer">
                            <input type="checkbox"
                              checked={formData.publicCible.includes(seg)}
                              onChange={() => toggleInArray('publicCible', seg)} />
                            <span>{seg}</span>
                          </label>
                        ))}
                      </div>
                      {formData.publicCible.includes('Autre') && (
                        <input name="publicCibleAutre" value={formData.publicCibleAutre} onChange={handleChange}
                          placeholder={language === 'en' ? 'Describe the audience' : "Précisez le public"}
                          className="mt-3 w-full px-4 py-3 border rounded-lg" />
                      )}
                    </div>

                    {/* Fonctionnalités */}
                    <div>
                      <label className="block text-sm font-medium botler-text-navy mb-3">3. {language === 'en' ? 'Expected features' : 'Fonctionnalités attendues'}</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {[
                          { key: 'Blog', fr: 'Blog / actualités', en: 'Blog / news' },
                          { key: 'Formulaire avancé', fr: 'Formulaire de contact avancé', en: 'Advanced contact form' },
                          { key: 'Réseaux sociaux', fr: 'Intégration réseaux sociaux', en: 'Social media integration' },
                          { key: 'Chatbot', fr: 'Chatbot / support en ligne', en: 'Chatbot / live support' },
                          { key: 'Multilingue', fr: 'Multilingue', en: 'Multilingual' },
                          { key: 'Réservation', fr: 'Réservation / agenda', en: 'Booking / calendar' },
                          { key: 'Autre', fr: 'Autre', en: 'Other' },
                        ].map((f) => (
                          <label key={f.key} className="flex items-center space-x-3 p-3 border rounded-lg cursor-pointer">
                            <input type="checkbox"
                              checked={formData.fonctionnalites.includes(f.key)}
                              onChange={() => toggleInArray('fonctionnalites', f.key)} />
                            <span>{language === 'en' ? f.en : f.fr}</span>
                          </label>
                        ))}
                      </div>
                      {formData.fonctionnalites.includes('Autre') && (
                        <input name="fonctionnalitesAutre" value={formData.fonctionnalitesAutre} onChange={handleChange}
                          placeholder={language === 'en' ? 'Which feature?' : 'Quelle fonctionnalité ?'}
                          className="mt-3 w-full px-4 py-3 border rounded-lg" />
                      )}
                    </div>

                    {/* Références / À éviter */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium botler-text-navy mb-2">
                          4. {language === 'en' ? 'Websites you like (URLs)' : 'Avez-vous des sites que vous aimez (URL) ?'}
                        </label>
                        <textarea name="refsUrls" rows={4} value={formData.refsUrls} onChange={handleChange}
                          placeholder={language === 'en' ? 'One URL per line' : 'Une URL par ligne'}
                          className="w-full px-4 py-3 border rounded-lg" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium botler-text-navy mb-2">
                          {language === 'en' ? 'What do you want to avoid?' : 'Qu’est-ce que vous voulez éviter ?'}
                        </label>
                        <textarea name="aEviter" rows={4} value={formData.aEviter} onChange={handleChange}
                          placeholder={language === 'en' ? 'Ex: dark theme, long forms…' : 'Ex : thème sombre, formulaires longs…'}
                          className="w-full px-4 py-3 border rounded-lg" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Dossier GCS */}
                <div>
                  <label className="block text-sm font-medium botler-text-navy mb-2">
                    {language === 'en' ? 'Attach a folder (optional)' : 'Joindre un dossier (optionnel)'}
                  </label>
                  <input
                    type="file"
                    // IMPORTANT : attribut nu + multiple
                    webkitdirectory
                    multiple
                    onChange={handleFolderPicked}
                    className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                  {(uploading || formData.folderName) && (
                    <div className="mt-2 text-sm text-gray-600">
                      {uploading
                        ? (language === 'en'
                            ? `Uploading ${uploadProgress.done}/${uploadProgress.total}…`
                            : `Upload ${uploadProgress.done}/${uploadProgress.total}…`)
                        : (language === 'en'
                            ? `Folder ready: ${formData.folderName} (${formData.uploadedFilesCount} files)`
                            : `Dossier prêt : ${formData.folderName} (${formData.uploadedFilesCount} fichiers)`)}
                    </div>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium botler-text-navy mb-2">
                    {language === 'en' ? 'Project Description' : 'Description de votre projet'}
                  </label>
                  <textarea name="message" rows={6} value={formData.message} onChange={handleChange}
                    className="w-full px-4 py-3 border rounded-lg"
                    placeholder={language === 'en' ? 'Describe your project…' : 'Décrivez votre projet…'} />
                  
                  {/* Bouton "Surprenez-moi !" */}
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ 
                          ...prev, 
                          message: language === 'en' 
                            ? '✨ Surprise me! I trust you to create something amazing for my business.'
                            : '✨ Surprenez-moi ! Je vous fais confiance pour créer quelque chose d\'incroyable pour mon entreprise.'
                        }));
                      }}
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] text-[#030259] font-bold rounded-full hover:from-[#f59e0b] hover:to-[#d97706] transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      ✨ {language === 'en' ? 'Surprise me!' : 'Surprenez-moi !'}
                    </button>
                  </div>
                </div>

                {/* champs cachés */}
                <input type="hidden" name="folderName" value={formData.folderName} readOnly />
                <input type="hidden" name="gcsFolderPrefix" value={formData.gcsFolderPrefix} readOnly />
                <input type="hidden" name="uploadedFilesCount" value={formData.uploadedFilesCount} readOnly />

                <div className="text-sm text-gray-600">
                  {language === 'en'
                    ? 'By submitting this form, you agree that your data will be processed in accordance with our privacy policy.'
                    : 'En soumettant ce formulaire, vous acceptez que vos données soient traitées conformément à notre politique de confidentialité.'}
                </div>

                {error && <div className="text-red-500 text-sm mb-4">{error}</div>}

                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="w-full btn-botler-primary flex items-center justify-center text-lg py-4 disabled:opacity-50"
                >
                  {loading ? (language === 'en' ? 'Sending...' : 'Envoi en cours...') : (language === 'en' ? 'Send' : 'Envoyer')}
                  {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
