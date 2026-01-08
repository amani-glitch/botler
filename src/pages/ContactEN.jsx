import React, { useState } from 'react';
// Import d'exemple pour un logo et une vidéo (adapte le chemin si besoin)
import logo from '/ChatGPT Image Apr 11, 2025, 03_41_02 PM.png';
import demoVideo from '/botler-demo-video.mp4';
import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';
import { useLanguage } from '../contexts/LanguageContext';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzjafCmJHpwffSjCKasucG0JakGT_jrY6y7XcAjz3RTDkw1uY6fKUV8pjJWvsL6wfaj/exec'

const ContactEN = () => {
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
    t('general.other', 'Other').charAt(0).toUpperCase() + t('general.other', 'Other').slice(1).toLowerCase()
  ];


  const delais = [
    t('contact.en.form_section.form.deadlines.urgent', 'Urgent (less than 1 week)'),
    t('contact.en.form_section.form.deadlines.fast', 'Fast (1-2 weeks)'),
    t('contact.en.form_section.form.deadlines.standard', 'Standard (1 month)'),
    t('contact.en.form_section.form.deadlines.flexible', 'Flexible (more than 1 month)')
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
      setError(t('contact.en.form_section.form.error', 'An error occurred while sending the form. Please try again.'));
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
                {t('contact.en.thank_you.title', 'Thank you for your message!')}
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                {t('contact.en.thank_you.message', 'We have received your request and will respond as soon as possible.')}
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold botler-text-navy mb-4">
                  {t('contact.en.thank_you.next_steps.title', 'Next steps')}
                </h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>📞 {t('contact.en.thank_you.next_steps.steps.0', 'We will contact you within 24 hours to discuss your project')}</li>
                  <li>🎯 {t('contact.en.thank_you.next_steps.steps.1', 'We will establish a precise specification together')}</li>
                  <li>🚀 {t('contact.en.thank_you.next_steps.steps.2', 'We will implement your solution quickly')}</li>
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
                  {t('contact.en.form_section.title', 'Let\'s talk about your project')}
                </h2>
                <p className="text-gray-600 mb-8">
                  {t('contact.en.form_section.description', 'Our team of experts is here to help you create your customized chatbot.')}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">{t('contact.en.form_section.contact_info.phone_title', 'Phone')}</h3>
                    <p className="text-gray-600">{t('contact.en.form_section.contact_info.phone_number', '01 86 26 03 90')}</p>
                    <p className="text-sm text-gray-500">{t('contact.en.form_section.contact_info.phone_hours', 'Mon-Fri 9am-6pm')}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">{t('contact.en.form_section.contact_info.email_title', 'Email')}</h3>
                    <p className="text-gray-600">{t('contact.en.form_section.contact_info.email_address', 'maeva@lebotler.com')}</p>
                    <p className="text-sm text-gray-500">{t('contact.en.form_section.contact_info.email_response', 'Response within 2h')}</p>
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
                    📅 Schedule a meeting with us
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold botler-text-navy mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  {t('contact.en.form_section.process.title', 'Fast process')}
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• {t('contact.en.form_section.process.points.0', 'Response guaranteed within 24h')}</li>
                  <li>• {t('contact.en.form_section.process.points.1', 'Free personalized quote')}</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="prenom" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.firstname', 'First Name')} *
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      required
                      value={formData.prenom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('contact.en.form_section.form.firstname', 'First Name')}
                    />
                  </div>
                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.lastname', 'Last Name')} *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder={t('contact.en.form_section.form.lastname', 'Last Name')}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.email', 'Professional Email')} *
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
                      {t('contact.en.form_section.form.phone', 'Phone')}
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
                      {t('contact.en.form_section.form.company', 'Company')} *
                    </label>
                    <input
                      type="text"
                      id="entreprise"
                      name="entreprise"
                      required
                      value={formData.entreprise}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Ex: Smith Bakery"
                    />
                  </div>
                  <div>
                    <label htmlFor="secteur" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.sector', 'Business Sector')} *
                    </label>
                    <select
                      id="secteur"
                      name="secteur"
                      required
                      value={formData.secteur}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">{t('contact.en.form_section.form.select_sector', 'Select your sector')}</option>
                      {secteurs.map((secteur, index) => (
                        <option key={index} value={secteur}>{secteur}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="typeProjet" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.project_type', 'Project Type')} *
                    </label>
                    <select
                      id="typeProjet"
                      name="typeProjet"
                      required
                      value={formData.typeProjet}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">{t('contact.en.form_section.form.select_project_type', 'Select project type')}</option>
                      <option value="Bot">{t('contact.en.form_section.form.project_types.bot', 'Botler™ Chatbot')}</option>
                      <option value="Site">{t('contact.en.form_section.form.project_types.website', 'Website')}</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="delai" className="block text-sm font-medium botler-text-navy mb-2">
                      {t('contact.en.form_section.form.deadline', 'Desired Timeframe')}
                    </label>
                    <select
                      id="delai"
                      name="delai"
                      value={formData.delai}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">{t('contact.en.form_section.form.select_deadline', 'Select your timeframe')}</option>
                      {delais.map((delai, index) => (
                        <option key={index} value={delai}>{delai}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium botler-text-navy mb-2">
                    {t('contact.en.form_section.form.description', 'Describe your project')} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder={t('contact.en.form_section.form.description_placeholder', 'Tell us about your project, your goals and specific needs...')}
                  />
                </div>

                <div className="text-sm text-gray-600">
                  {t('contact.en.form_section.form.privacy_notice', 'By submitting this form, you agree that your data will be processed in accordance with our privacy policy.')}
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
                  {loading ? t('contact.en.form_section.form.loading', 'Sending...') : t('contact.en.form_section.form.submit_button', 'Submit my request')}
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
              {t('contact.en.faq.title', 'Frequently Asked Questions')}
            </h2>
            <p className="text-xl text-gray-600">
              {t('contact.en.faq.subtitle', 'Find quick answers to your questions')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.0.question', 'How much does a customized chatbot cost?')}
                </h3>
                <p className="text-gray-600">
                  {"Our plans start from €9/month. Check the Pricing page for all details."}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.1.question', 'How long does it take to deploy a chatbot?')}
                </h3>
                <p className="text-gray-600">
                  {"Creating the chatbot can take a maximum of 24 hours (excluding weekends). You can then install it on your site in 5 minutes: it's very simple!"}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.2.question', 'What data is needed?')}
                </h3>
                <p className="text-gray-600">
                  {t('contact.en.faq.questions.2.answer', 'We need documents describing your services, your company, and your clients\' frequently asked questions. The more information you provide, the more effective your chatbot will be.')}
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.3.question', 'Can I customize the appearance of the chatbot?')}
                </h3>
                <p className="text-gray-600">
                  {t('contact.en.faq.questions.3.answer', 'Yes, all our chatbots are fully customizable to match your graphic charter and brand identity.')}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.4.question', "How does the chatbot integrate with my site?")}
                </h3>
                <p className="text-gray-600">
                  {"Integration is simple and quick with a code snippet to insert into your site. Integration directly on your site is only possible upon specific request."}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  {t('contact.en.faq.questions.5.question', 'Do you offer technical support?')}
                </h3>
                <p className="text-gray-600">
                  {t('contact.en.faq.questions.5.answer', 'Yes, all our plans include technical support and regular updates. We also provide comprehensive training to enable you to manage your chatbot independently.')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactEN;
