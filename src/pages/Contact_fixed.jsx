import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, CheckCircle } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyrippWXerDu4P6Z9Hk4qibbzKRGzxi_bXG5vcJS1r0kadi9HxZ-D5_-QZBzjDEV6m4/exec'

const Contact = () => {
  const { t } = useTranslation();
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
    budget: '',
    echeance: '',
    description: '',
    consentement: false
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nom) newErrors.nom = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    if (!formData.prenom) newErrors.prenom = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    
    if (!formData.email) {
      newErrors.email = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('fr.contact.form_section.errors.invalid_email', 'Adresse email invalide');
    }
    
    if (!formData.telephone) newErrors.telephone = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    if (!formData.entreprise) newErrors.entreprise = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    if (!formData.secteur) newErrors.secteur = t('fr.contact.form_section.errors.required', 'Ce champ est obligatoire');
    if (!formData.consentement) newErrors.consentement = t('fr.contact.form_section.errors.consent_required', 'Veuillez accepter les conditions');
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    
    // Clear the error for this field when the user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formDataToSend
      });
      
      const result = await response.json();
      if (result.result === 'success') {
        setSubmitSuccess(true);
        setFormData({
          nom: '',
          prenom: '',
          email: '',
          telephone: '',
          entreprise: '',
          secteur: '',
          typeProjet: '',
          budget: '',
          echeance: '',
          description: '',
          consentement: false
        });
      } else {
        setError(t('fr.contact.form_section.errors.submission', 'Une erreur est survenue lors de l\'envoi du formulaire'));
      }
    } catch (err) {
      setError(t('fr.contact.form_section.errors.submission', 'Une erreur est survenue lors de l\'envoi du formulaire'));
      console.error('Error submitting form:', err);
    } finally {
      setLoading(false);
    }
  };

  const secteurOptions = [
    { value: '', label: t('fr.contact.form_section.form.sector_placeholder', 'Sélectionnez un secteur') },
    { value: 'tourisme', label: t('fr.contact.form_section.form.sectors.tourism', 'Tourisme') },
    { value: 'hebergement', label: t('fr.contact.form_section.form.sectors.accommodation', 'Hébergement') },
    { value: 'immobilier', label: t('fr.contact.form_section.form.sectors.real_estate', 'Immobilier') },
    { value: 'restauration', label: t('fr.contact.form_section.form.sectors.restaurant', 'Restauration') },
    { value: 'boulangerie', label: t('fr.contact.form_section.form.sectors.bakery', 'Boulangerie') },
    { value: 'viticulture', label: t('fr.contact.form_section.form.sectors.viticulture', 'Viticulture') },
    { value: 'autre', label: t('fr.contact.form_section.form.sectors.other', 'Autre') }
  ];

  const typeProjetOptions = [
    { value: '', label: t('fr.contact.form_section.form.project_type_placeholder', 'Sélectionnez un type de projet') },
    { value: 'creation', label: t('fr.contact.form_section.form.project_types.creation', 'Création de chatbot') },
    { value: 'integration', label: t('fr.contact.form_section.form.project_types.integration', 'Intégration dans mon site web') },
    { value: 'formation', label: t('fr.contact.form_section.form.project_types.training', 'Formation à l\'outil') },
    { value: 'autre', label: t('fr.contact.form_section.form.project_types.other', 'Autre') }
  ];

  const budgetOptions = [
    { value: '', label: t('fr.contact.form_section.form.budget_placeholder', 'Sélectionnez un budget') },
    { value: 'moins_1k', label: t('fr.contact.form_section.form.budgets.less_1k', 'Moins de 1 000€') },
    { value: '1k_5k', label: t('fr.contact.form_section.form.budgets.1k_5k', '1 000€ - 5 000€') },
    { value: '5k_10k', label: t('fr.contact.form_section.form.budgets.5k_10k', '5 000€ - 10 000€') },
    { value: 'plus_10k', label: t('fr.contact.form_section.form.budgets.more_10k', 'Plus de 10 000€') }
  ];

  const echeanceOptions = [
    { value: '', label: t('fr.contact.form_section.form.deadline_placeholder', 'Sélectionnez une échéance') },
    { value: 'moins_1_mois', label: t('fr.contact.form_section.form.deadlines.less_1_month', 'Moins d\'un mois') },
    { value: '1_3_mois', label: t('fr.contact.form_section.form.deadlines.1_3_months', '1 à 3 mois') },
    { value: '3_6_mois', label: t('fr.contact.form_section.form.deadlines.3_6_months', '3 à 6 mois') },
    { value: 'plus_6_mois', label: t('fr.contact.form_section.form.deadlines.more_6_months', 'Plus de 6 mois') }
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-12 md:py-24">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold botler-text-navy mb-4 tracking-tight">
              {t('fr.contact.hero_section.title', 'Contactez-nous')}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              {t('fr.contact.hero_section.subtitle', 'Nous sommes là pour vous accompagner dans votre projet d\'intégration de chatbot IA.')}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-12 gap-8">
            {/* Contact Info */}
            <div className="md:col-span-4 space-y-8">
              <div>
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  {t('fr.contact.info_section.title', 'Informations de contact')}
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 botler-text-navy mr-3 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-medium botler-text-navy">
                        {t('fr.contact.info_section.email_title', 'Email')}
                      </h3>
                      <p className="text-gray-600">contact@botler.tech</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 botler-text-navy mr-3 mt-1 shrink-0" />
                    <div>
                      <h3 className="font-medium botler-text-navy">
                        {t('fr.contact.info_section.phone_title', 'Téléphone')}
                      </h3>
                      <p className="text-gray-600">+33 6 40 66 27 07</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  {t('fr.contact.faq_section.title', 'Questions fréquentes')}
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium botler-text-navy mb-1">
                      {t('fr.contact.faq_section.q1', 'Combien coûte un chatbot Botler ?')}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {t('fr.contact.faq_section.a1', 'Le coût dépend de vos besoins spécifiques et de la complexité du projet. Contactez-nous pour un devis personnalisé.')}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium botler-text-navy mb-1">
                      {t('fr.contact.faq_section.q2', 'Combien de temps faut-il pour déployer un chatbot ?')}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {t('fr.contact.faq_section.a2', 'La mise en place peut prendre entre 1 et 4 semaines selon la complexité et la disponibilité de vos données.')}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-medium botler-text-navy mb-1">
                      {t('fr.contact.faq_section.q3', 'Quelles sont les données nécessaires ?')}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {t('fr.contact.faq_section.a3', 'Nous avons besoin de documents décrivant vos services, votre entreprise, et les questions fréquentes de vos clients.')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="md:col-span-8">
              <div className="bg-gray-50 p-6 md:p-8 rounded-lg">
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  {t('fr.contact.form_section.title', 'Parlons de votre projet')}
                </h2>
                
                {submitSuccess ? (
                  <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-green-800">
                        {t('fr.contact.form_section.success_title', 'Message envoyé avec succès')}
                      </h3>
                      <p className="text-green-700 mt-1">
                        {t('fr.contact.form_section.success_message', 'Nous vous répondrons dans les plus brefs délais.')}
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Name Fields Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="prenom" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.first_name', 'Prénom')} *
                        </label>
                        <input
                          type="text"
                          id="prenom"
                          name="prenom"
                          value={formData.prenom}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.prenom ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.prenom && <p className="mt-1 text-sm text-red-600">{errors.prenom}</p>}
                      </div>
                      <div>
                        <label htmlFor="nom" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.last_name', 'Nom')} *
                        </label>
                        <input
                          type="text"
                          id="nom"
                          name="nom"
                          value={formData.nom}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.nom ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.nom && <p className="mt-1 text-sm text-red-600">{errors.nom}</p>}
                      </div>
                    </div>
                    
                    {/* Contact Fields Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.email', 'Email professionnel')} *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="telephone" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.phone', 'Téléphone')} *
                        </label>
                        <input
                          type="tel"
                          id="telephone"
                          name="telephone"
                          value={formData.telephone}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.telephone ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.telephone && <p className="mt-1 text-sm text-red-600">{errors.telephone}</p>}
                      </div>
                    </div>
                    
                    {/* Company Fields Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="entreprise" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.company', 'Entreprise')} *
                        </label>
                        <input
                          type="text"
                          id="entreprise"
                          name="entreprise"
                          value={formData.entreprise}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.entreprise ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.entreprise && <p className="mt-1 text-sm text-red-600">{errors.entreprise}</p>}
                      </div>
                      <div>
                        <label htmlFor="secteur" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.sector', 'Secteur d\'activité')} *
                        </label>
                        <select
                          id="secteur"
                          name="secteur"
                          value={formData.secteur}
                          onChange={handleChange}
                          className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${errors.secteur ? 'border-red-500' : 'border-gray-300'}`}
                        >
                          {secteurOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                        {errors.secteur && <p className="mt-1 text-sm text-red-600">{errors.secteur}</p>}
                      </div>
                    </div>
                    
                    {/* Project Fields Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="typeProjet" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.project_type', 'Type de projet')}
                        </label>
                        <select
                          id="typeProjet"
                          name="typeProjet"
                          value={formData.typeProjet}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        >
                          {typeProjetOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="budget" className="block text-sm font-medium botler-text-navy mb-2">
                          {t('fr.contact.form_section.form.budget', 'Budget')}
                        </label>
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        >
                          {budgetOptions.map(option => (
                            <option key={option.value} value={option.value}>{option.label}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    {/* Deadline Field */}
                    <div>
                      <label htmlFor="echeance" className="block text-sm font-medium botler-text-navy mb-2">
                        {t('fr.contact.form_section.form.deadline', 'Échéance')}
                      </label>
                      <select
                        id="echeance"
                        name="echeance"
                        value={formData.echeance}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      >
                        {echeanceOptions.map(option => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    </div>
                    
                    {/* Message Field */}
                    <div>
                      <label htmlFor="description" className="block text-sm font-medium botler-text-navy mb-2">
                        {t('fr.contact.form_section.form.description', 'Description de votre projet')}
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        rows="4"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                      ></textarea>
                    </div>
                    
                    {/* Consent Checkbox */}
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input
                          id="consentement"
                          name="consentement"
                          type="checkbox"
                          checked={formData.consentement}
                          onChange={handleChange}
                          className={`h-4 w-4 text-blue-600 rounded focus:ring-blue-500 ${errors.consentement ? 'border-red-500' : 'border-gray-300'}`}
                        />
                      </div>
                      <div className="ml-3 text-sm">
                        <label htmlFor="consentement" className="text-gray-600">
                          {t('fr.contact.form_section.form.consent', 'J\'accepte que mes données personnelles soient traitées conformément à la politique de confidentialité.')} *
                        </label>
                        {errors.consentement && <p className="mt-1 text-sm text-red-600">{errors.consentement}</p>}
                      </div>
                    </div>
                    
                    {/* Error Message */}
                    {error && (
                      <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                        <span className="block sm:inline">{error}</span>
                      </div>
                    )}
                    
                    {/* Submit Button */}
                    <div>
                      <button
                        type="submit"
                        disabled={loading}
                        className={`px-6 py-3 bg-blue-600 text-white font-medium rounded-md flex items-center justify-center w-full md:w-auto ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                      >
                        {loading ? (
                          <span>{t('fr.contact.form_section.form.submitting', 'Envoi en cours...')}</span>
                        ) : (
                          <>
                            <span>{t('fr.contact.form_section.form.submit', 'Envoyer')}</span>
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
