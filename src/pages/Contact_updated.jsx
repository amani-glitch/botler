import React, { useState } from 'react';
// Import d'exemple pour un logo et une vidéo (adapte le chemin si besoin)
import logo from '/ChatGPT Image Apr 11, 2025, 03_41_02 PM.png';
import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzjafCmJHpwffSjCKasucG0JakGT_jrY6y7XcAjz3RTDkw1uY6fKUV8pjJWvsL6wfaj/exec'

const Contact = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    entreprise: '',
    secteur: '',
    typeProjet: '',
    message: '',
    budget: '',
    delai: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const secteurs = [
    t('home.sectors.tourisme.name').charAt(0).toUpperCase() + t('home.sectors.tourisme.name').slice(1).toLowerCase(),
    t('home.sectors.viticulture.name').charAt(0).toUpperCase() + t('home.sectors.viticulture.name').slice(1).toLowerCase(),
    t('home.sectors.restaurants.name').charAt(0).toUpperCase() + t('home.sectors.restaurants.name').slice(1).toLowerCase(),
    t('home.sectors.boulangerie.name').charAt(0).toUpperCase() + t('home.sectors.boulangerie.name').slice(1).toLowerCase(),
    t('home.sectors.immobilier.name').charAt(0).toUpperCase() + t('home.sectors.immobilier.name').slice(1).toLowerCase(),
    t('home.sectors.hebergements.name').charAt(0).toUpperCase() + t('home.sectors.hebergements.name').slice(1).toLowerCase(),
    language === 'en' ? 'Other' : 'Autre'
  ];

  const delais = language === 'en' ? [
    'Urgent (less than 1 week)',
    'Fast (1-2 weeks)',
    'Standard (1 month)',
    'Flexible (more than 1 month)'
  ] : [
    'Urgent (moins d\'1 semaine)',
    'Rapide (1-2 semaines)',
    'Standard (1 mois)',
    'Flexible (plus d\'1 mois)'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Envoi direct des données du formulaire avec une structure compatible avec Apps Script
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Nécessaire pour Google Apps Script
        cache: 'no-cache',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      console.log('Form sent:', formData); // Pour le débogage
      setIsSubmitted(true);
    } catch (err) {
      setError(language === 'en' ? 
        'An error occurred while sending the form. Please try again.' : 
        'Une erreur est survenue lors de l\'envoi du formulaire. Veuillez réessayer.'
      );
      console.error('Error during submission:', err);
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
                {language === 'en' ? 
                  'Thank you for your message!' : 
                  'Merci pour votre message !'
                }
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                {language === 'en' ? 
                  'We have received your request and will respond as soon as possible.' : 
                  'Nous avons bien reçu votre demande et vous répondrons dans les plus brefs délais.'
                }
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold botler-text-navy mb-4">
                  {language === 'en' ? 'Next steps' : 'Prochaines étapes'}
                </h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>📞 {language === 'en' ? 
                    'We will contact you within 24 hours to discuss your project' : 
                    'Nous vous contacterons sous 24 heures pour discuter de votre projet'
                  }</li>
                  <li>🎯 {language === 'en' ? 
                    'We will establish a precise specification together' : 
                    'Nous établirons ensemble un cahier des charges précis'
                  }</li>
                  <li>🚀 {language === 'en' ? 
                    'We will implement your solution quickly' : 
                    'Nous implémenterons votre solution rapidement'
                  }</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Contact Form Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  {language === 'en' ? 
                    'Let\'s talk about your project' : 
                    'Parlons de votre projet'
                  }
                </h2>
                <p className="text-gray-600 mb-8">
                  {language === 'en' ? 
                    'Our team of experts is here to help you create your customized chatbot.' : 
                    'Notre équipe d\'experts est là pour vous aider à créer votre chatbot personnalisé.'
                  }
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">
                      {language === 'en' ? 'Phone' : 'Téléphone'}
                    </h3>
                    <p className="text-gray-600">01 86 26 03 90</p>
                    <p className="text-sm text-gray-500">
                      {language === 'en' ? 'Mon-Fri 9am-6pm' : 'Lun-Ven 9h-18h'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">
                      {language === 'en' ? 'Email' : 'Email'}
                    </h3>
                    <p className="text-gray-600">maeva@lebotler.com</p>
                    <p className="text-sm text-gray-500">
                      {language === 'en' ? 'Response within 2h' : 'Réponse sous 2h'}
                    </p>
                  </div>
                </div>

                {/* Maeva appointment button */}
                <div className="pt-2">
                  <a
                    href="https://calendar.app.google/RYQUbDAFbgv89eF28"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow transition-colors text-lg mt-2"
                  >
                    📅 {language === 'en' ? 
                      'Schedule a meeting with us' : 
                      'Prendre rendez-vous avec nous'
                    }
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold botler-text-navy mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  {language === 'en' ? 'Fast process' : 'Processus rapide'}
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• {language === 'en' ? 
                    'Response guaranteed within 24h' : 
                    'Réponse garantie sous 24h'
                  }</li>
                  <li>• {language === 'en' ? 
                    'Free personalized quote' : 
                    'Devis personnalisé gratuit'
                  }</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="prenom" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'First Name' : 'Prénom'} *
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      required
                      value={formData.prenom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={language === 'en' ? 'First Name' : 'Prénom'}
                    />
                  </div>
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Last Name' : 'Nom'} *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={language === 'en' ? 'Last Name' : 'Nom'}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Professional Email' : 'Email professionnel'} *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your.email@company.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Phone' : 'Téléphone'}
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="entreprise" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Company' : 'Entreprise'} *
                    </label>
                    <input
                      type="text"
                      id="entreprise"
                      name="entreprise"
                      required
                      value={formData.entreprise}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={language === 'en' ? "Ex: Smith Bakery" : "Ex: Boulangerie Dupont"}
                    />
                  </div>
                  <div>
                    <label htmlFor="secteur" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Business Sector' : 'Secteur d\'activité'} *
                    </label>
                    <select
                      id="secteur"
                      name="secteur"
                      required
                      value={formData.secteur}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">
                        {language === 'en' ? 'Select your sector' : 'Sélectionnez votre secteur'}
                      </option>
                      {secteurs.map((secteur, index) => (
                        <option key={index} value={secteur}>{secteur}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="typeProjet" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Project Type' : 'Type de projet'} *
                    </label>
                    <select
                      id="typeProjet"
                      name="typeProjet"
                      required
                      value={formData.typeProjet}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">
                        {language === 'en' ? 'Select project type' : 'Sélectionnez le type de projet'}
                      </option>
                      <option value="Bot">
                        {language === 'en' ? 'Botler™ Chatbot' : 'Chatbot Botler™'}
                      </option>
                      <option value="Site">
                        {language === 'en' ? 'Website' : 'Site web'}
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="delai" className="block text-sm font-medium botler-text-navy mb-2">
                      {language === 'en' ? 'Desired Timeframe' : 'Délai souhaité'}
                    </label>
                    <select
                      id="delai"
                      name="delai"
                      value={formData.delai}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">
                        {language === 'en' ? 'Select your timeframe' : 'Sélectionnez votre délai'}
                      </option>
                      {delais.map((delai, index) => (
                        <option key={index} value={delai}>{delai}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium botler-text-navy mb-2">
                    {language === 'en' ? 'Describe your project' : 'Description de votre projet'} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={language === 'en' ? 
                      'Tell us about your project, your goals and specific needs...' : 
                      'Parlez-nous de votre projet, de vos objectifs et besoins spécifiques...'}
                  />
                </div>

                <div className="text-sm text-gray-600">
                  {language === 'en' ? 
                    'By submitting this form, you agree that your data will be processed in accordance with our privacy policy.' : 
                    'En soumettant ce formulaire, vous acceptez que vos données soient traitées conformément à notre politique de confidentialité.'}
                </div>

                {error && (
                  <div className="text-red-500 text-sm mb-4">
                    {error}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-botler-primary flex items-center justify-center text-lg py-4 disabled:opacity-50"
                >
                  {loading ? 
                    (language === 'en' ? 'Sending...' : 'Envoi en cours...') : 
                    (language === 'en' ? 'Submit my request' : 'Envoyer ma demande')}
                  {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              {language === 'en' ? 'Frequently Asked Questions' : 'Questions fréquentes'}
            </h2>
            <p className="text-xl text-gray-600">
              {language === 'en' ? 'Find quick answers to your questions' : 'Trouvez rapidement des réponses à vos questions'}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    'How much does a customized chatbot cost?' : 
                    'Combien coûte un chatbot personnalisé ?'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    'Our plans start from €9/month. Check the Pricing page for all details.' : 
                    'Nos forfaits débutent à partir de 9€/mois. Consultez la page Tarifs pour tous les détails.'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    'How long does it take to deploy a chatbot?' : 
                    'Combien de temps faut-il pour déployer un chatbot ?'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    'Creating the chatbot can take a maximum of 24 hours (excluding weekends). You can then install it on your site in 5 minutes: it\'s very simple!' : 
                    'La création du chatbot peut prendre au maximum 24 heures (hors week-end). Vous pouvez ensuite l\'installer sur votre site en 5 minutes : c\'est très simple !'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    'What data is needed?' : 
                    'Quelles données sont nécessaires ?'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    'We need documents describing your services, your company, and your clients\' frequently asked questions. The more information you provide, the more effective your chatbot will be.' : 
                    'Nous avons besoin de documents décrivant vos services, votre entreprise et les questions fréquemment posées par vos clients. Plus vous fournissez d\'informations, plus votre chatbot sera efficace.'}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    'Can I customize the appearance of the chatbot?' : 
                    'Puis-je personnaliser l\'apparence du chatbot ?'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    'Yes, all our chatbots are fully customizable to match your graphic charter and brand identity.' : 
                    'Oui, tous nos chatbots sont entièrement personnalisables pour correspondre à votre charte graphique et à l\'identité de votre marque.'}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    "How does the chatbot integrate with my site?" : 
                    "Comment le chatbot s'intègre-t-il à mon site ?"}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    "Integration is simple and quick with a code snippet to insert into your site. Integration directly on your site is only possible upon specific request." : 
                    "L'intégration est simple et rapide avec un bout de code à insérer dans votre site. L'intégration directement sur votre site n'est possible que sur demande spécifique."}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {language === 'en' ? 
                    'Do you offer technical support?' : 
                    'Offrez-vous un support technique ?'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' ? 
                    'Yes, all our plans include technical support and regular updates. We also provide comprehensive training to enable you to manage your chatbot independently.' : 
                    'Oui, tous nos forfaits incluent un support technique et des mises à jour régulières. Nous proposons également une formation complète pour vous permettre de gérer votre chatbot de manière autonome.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
