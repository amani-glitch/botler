import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Zap, Globe, Smartphone, Shield, Headphones } from 'lucide-react';

const Solutions = () => {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Livraison en 24h",
      description: "Votre site web vitrine prêt en moins de 24 heures"
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Responsive Design",
      description: "Compatible mobile, tablette et desktop"
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Hébergement inclus",
      description: "Hébergement sécurisé en Europe pendant 1 an"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "100% Sécurisé",
      description: "Certificat SSL et sécurité renforcée"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Performance optimisée",
      description: "Chargement ultra-rapide et SEO optimisé"
    },
    {
      icon: <Headphones className="w-6 h-6" />,
      title: "Support inclus",
      description: "Assistance technique et modifications mineures"
    }
  ];

  const included = [
    "Design professionnel personnalisé",
    "Page d'accueil + 4 pages intérieures",
    "Formulaire de contact fonctionnel",
    "Intégration réseaux sociaux",
    "Optimisation SEO de base",
    "Certificat SSL inclus",
    "Hébergement 1 an offert",
    "Formation à la gestion du contenu",
    "Support technique 3 mois",
    "Compatible tous navigateurs"
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="botler-bg-cream section-padding relative overflow-hidden">
        <div className="container-max">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold botler-text-navy leading-tight mb-6">
              Nos Solutions Digitales
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Développez votre présence en ligne avec nos solutions digitales sur mesure
            </p>
          </div>
        </div>
      </section>

      {/* Site Web Vitrine Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold">
                  🚀 Offre Spéciale
                </div>
                <h2 className="text-3xl md:text-4xl font-bold botler-text-navy leading-tight">
                  Site Web Vitrine Professionnel
                </h2>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-bold botler-text-navy">249€</span>
                  <span className="text-xl text-gray-600">TTC</span>
                </div>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Créez votre présence en ligne avec un site web professionnel, livré en moins de 24 heures. 
                  Parfait pour les PME, artisans, et professionnels qui veulent se démarquer.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Livraison garantie en 24h</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Design professionnel personnalisé</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Hébergement 1 an inclus</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <span className="text-lg">Compatible mobile et desktop</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" className="btn-botler-primary inline-flex items-center justify-center">
                  Commander maintenant
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/demo" className="btn-secondary inline-flex items-center justify-center">
                  Voir des exemples
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-yellow-50 rounded-2xl p-8">
                <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-100 rounded w-full"></div>
                  <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="h-20 bg-blue-100 rounded"></div>
                    <div className="h-20 bg-yellow-100 rounded"></div>
                  </div>
                  <div className="h-8 bg-blue-600 rounded w-1/3 mt-4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              Tout ce dont vous avez besoin
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Une solution complète pour votre présence en ligne
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="botler-card text-center hover-scale">
                <div className="w-12 h-12 botler-bg-navy rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold botler-text-navy mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              Ce qui est inclus
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Un package complet pour votre réussite en ligne
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {included.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <span className="text-lg text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Solutions Section */}
      <section className="section-padding botler-bg-cream">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold botler-text-navy mb-4">
              Bientôt disponibles
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              D'autres solutions digitales arrivent pour accompagner votre croissance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="botler-card text-center opacity-75">
              <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-600 mb-3">E-commerce</h3>
              <p className="text-gray-500">Boutique en ligne complète</p>
              <div className="mt-4 text-sm text-gray-400">Bientôt disponible</div>
            </div>

            <div className="botler-card text-center opacity-75">
              <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-600 mb-3">Application Mobile</h3>
              <p className="text-gray-500">App native iOS et Android</p>
              <div className="mt-4 text-sm text-gray-400">Bientôt disponible</div>
            </div>

            <div className="botler-card text-center opacity-75">
              <div className="w-12 h-12 bg-gray-400 rounded-full flex items-center justify-center mx-auto mb-4 text-white">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-600 mb-3">Marketing Digital</h3>
              <p className="text-gray-500">Campagnes publicitaires optimisées</p>
              <div className="mt-4 text-sm text-gray-400">Bientôt disponible</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding botler-bg-navy text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à créer votre site web ?
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8">
            Commandez dès maintenant et recevez votre site web professionnel en 24h !
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center">
              Commander pour 249€
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/demo" className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors inline-flex items-center justify-center">
              Voir des exemples
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;

