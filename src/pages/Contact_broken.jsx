import React, { useState } from 'react';
import { ArrowRight, Mail, Phone, MapPin, User, Building, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    entreprise: '',
    secteur: '',
    message: '',
    budget: '',
    delai: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const secteurs = [
    'Tourisme',
    'Viticulture',
    'Restaurants',
    'Boulangerie',
    'Immobilier',
    'Hébergements',
    'Autre'
  ];

  const budgets = [
    'Moins de 1 000€',
    '1 000€ - 5 000€',
    '5 000€ - 10 000€',
    'Plus de 10 000€',
    'À discuter'
  ];

  const delais = [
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici vous pourriez intégrer avec votre backend
    console.log('Données du formulaire:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="fade-in">
        <section className="section-padding bg-green-50">
          <div className="container-max text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold botler-text-navy mb-4">
                Merci pour votre demande !
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                Nous avons bien reçu votre demande. Notre équipe vous contactera dans les 24h pour discuter de votre projet Botler™.
              </p>
              <div className="space-y-4">
                <p className="text-gray-600">
                  <strong>Prochaines étapes :</strong>
                </p>
                <ul className="text-left space-y-2 text-gray-600 max-w-md mx-auto">
                  <li>✅ Analyse de vos besoins par notre équipe</li>
                  <li>📞 Appel de découverte sous 24h</li>
                  <li>🎯 Proposition personnalisée</li>
                  <li>🚀 Déploiement de votre chatbot</li>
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
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding">
        <div className="container-max text-center">
          <h1 className="text-4xl md:text-5xl font-bold botler-text-navy mb-4">
            Contactez-nous
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Prêt à révolutionner votre relation client ? Parlez-nous de votre projet et recevez une proposition personnalisée sous 24h.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Informations de contact */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold botler-text-navy mb-6">
                  Parlons de votre projet
                </h2>
                <p className="text-gray-600 mb-8">
                  Notre équipe d'experts est là pour vous accompagner dans la création de votre chatbot personnalisé.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">Téléphone</h3>
                    <p className="text-gray-600">01 86 26 03 90</p>
                    <p className="text-sm text-gray-500">Lun-Ven 9h-18h</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold botler-text-navy mb-1">Email</h3>
                    <p className="text-gray-600">maeva@lebotler.com</p>
                    <p className="text-sm text-gray-500">Réponse sous 2h</p>
                  </div>
                </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="font-semibold botler-text-navy mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-600" />
                  Processus rapide
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Réponse sous 24h garantie</li>
                  <li>• Devis personnalisé gratuit</li>
                  <li>• Déploiement en moins d'une semaine</li>
                  <li>• Support technique inclus</li>
                </ul>
              </div>
            </div>

            {/* Formulaire */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      id="prenom"
                      name="prenom"
                      required
                      value={formData.prenom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>

                  <div>
                    <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      required
                      value={formData.nom}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email professionnel *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="votre.email@entreprise.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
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
                    <label htmlFor="entreprise" className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise *
                    </label>
                    <input
                      type="text"
                      id="entreprise"
                      name="entreprise"
                      required
                      value={formData.entreprise}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>

                  <div>
                    <label htmlFor="secteur" className="block text-sm font-medium text-gray-700 mb-2">
                      Secteur d'activité *
                    </label>
                    <select
                      id="secteur"
                      name="secteur"
                      required
                      value={formData.secteur}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez votre secteur</option>
                      {secteurs.map((secteur) => (
                        <option key={secteur} value={secteur}>{secteur}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                      Budget envisagé
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez votre budget</option>
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>{budget}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="delai" className="block text-sm font-medium text-gray-700 mb-2">
                      Délai souhaité
                    </label>
                    <select
                      id="delai"
                      name="delai"
                      value={formData.delai}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Sélectionnez votre délai</option>
                      {delais.map((delai) => (
                        <option key={delai} value={delai}>{delai}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Décrivez votre projet *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Parlez-nous de vos besoins, objectifs, défis actuels..."
                  />
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600">
                    En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe concernant votre projet Botler™. 
                    Vos données sont traitées conformément à notre politique de confidentialité.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full btn-botler-primary flex items-center justify-center text-lg py-4"
                >
                  Envoyer ma demande
                  <ArrowRight className="w-5 h-5 ml-2" />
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
              Questions fréquentes
            </h2>
            <p className="text-xl text-gray-600">
              Trouvez rapidement les réponses à vos questions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Combien de temps faut-il pour déployer Botler™ ?
                </h3>
                <p className="text-gray-600">
                  En moyenne, 5 à 7 jours ouvrés entre la validation du projet et la mise en ligne de votre chatbot.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Botler™ peut-il s'intégrer à mon site existant ?
                </h3>
                <p className="text-gray-600">
                  Oui, Botler™ s'intègre facilement à tout type de site web via un simple code d'intégration.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Y a-t-il un support technique ?
                </h3>
                <p className="text-gray-600">
                  Oui, notre équipe technique est disponible pour vous accompagner et maintenir votre chatbot.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Puis-je personnaliser les réponses de Botler™ ?
                </h3>
                <p className="text-gray-600">
                  Absolument ! Botler™ est entièrement personnalisable selon vos besoins et votre secteur d'activité.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Quels sont les tarifs de Botler™ ?
                </h3>
                <p className="text-gray-600">
                  Nos tarifs varient selon vos besoins. Contactez-nous pour recevoir un devis personnalisé gratuit.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold botler-text-navy mb-2">
                  Botler™ fonctionne-t-il en plusieurs langues ?
                </h3>
                <p className="text-gray-600">
                  Oui, Botler™ peut être configuré pour répondre en français, anglais, espagnol, italien, allemand...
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

