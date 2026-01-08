import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, ShoppingBag, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Helmet } from 'react-helmet-async';

const Demo = () => {
  const { language } = useLanguage();

  return (
    <div className="fade-in">
      <Helmet>
        <title>{language === 'en' ? 'Demos | Botler360' : 'Démos | Botler360'}</title>
        <meta name="description" content={language === 'en' ? 'Discover our interactive demos for different business sectors' : 'Découvrez nos démos interactives pour différents secteurs d\'activité'} />
      </Helmet>

      {/* Hero Section */}
      <section className="botler-bg-cream section-padding min-h-screen flex items-center">
        <div className="container-max w-full">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold botler-text-navy mb-6">
              {language === 'en' ? 'Discover Botler in action' : 'Découvrez Botler en action'}
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12">
              {language === 'en' 
                ? 'Choose the demo that matches your business sector' 
                : 'Choisissez la démo qui correspond à votre secteur d\'activité'}
            </p>

            {/* 3 Grands boutons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              
              {/* Bouton 1: Demo Chatbots (tous les secteurs) */}
              <Link 
                to="/demo-chatbots" 
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-transparent hover:border-[#fbbf24]"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#030259] to-[#0505a0] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                  
                  <h2 className="text-2xl font-bold botler-text-navy">
                    {language === 'en' ? 'Chatbots by Sector' : 'Chatbots par Secteur'}
                  </h2>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {language === 'en' 
                      ? 'Explore our specialized chatbots for tourism, viticulture, restaurants, real estate and more.' 
                      : 'Explorez nos chatbots spécialisés pour le tourisme, la viticulture, les restaurants, l\'immobilier et plus.'}
                  </p>

                  <div className="flex flex-wrap gap-2 justify-center text-xs">
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      {language === 'en' ? 'Tourism' : 'Tourisme'}
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      {language === 'en' ? 'Restaurants' : 'Restaurants'}
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      {language === 'en' ? 'Real Estate' : 'Immobilier'}
                    </span>
                  </div>

                  <button className="mt-4 bg-[#fbbf24] text-[#030259] px-6 py-2 rounded-full font-bold hover:bg-[#f59e0b] transition-colors duration-300 shadow-lg">
                    {language === 'en' ? 'Discover →' : 'Découvrir →'}
                  </button>
                </div>
              </Link>

              {/* Bouton 2: Boutique (Commerce) */}
              <Link 
                to="/boutique" 
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-transparent hover:border-[#fbbf24]"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#f97316] to-[#ea580c] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <ShoppingBag className="w-10 h-10 text-white" />
                  </div>
                  
                  <h2 className="text-2xl font-bold botler-text-navy">
                    {language === 'en' ? 'Retail & Shops' : 'Boutiques & Commerces'}
                  </h2>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {language === 'en' 
                      ? 'Discover how Botler™ transforms your shop with direct chat purchases, Click & Collect and instant responses.' 
                      : 'Découvrez comment Botler™ transforme votre boutique avec l\'achat direct via chat, Click & Collect et réponses instantanées.'}
                  </p>

                  <div className="flex flex-wrap gap-2 justify-center text-xs">
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      💳 {language === 'en' ? 'Direct Purchase' : 'Achat Direct'}
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      ✅ Click & Collect
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      📊 {language === 'en' ? 'Stock' : 'Stock'}
                    </span>
                  </div>

                  <button className="mt-4 bg-[#fbbf24] text-[#030259] px-6 py-2 rounded-full font-bold hover:bg-[#f59e0b] transition-colors duration-300 shadow-lg">
                    {language === 'en' ? 'Discover →' : 'Découvrir →'}
                  </button>
                </div>
              </Link>

              {/* Bouton 3: Sites Web */}
              <Link 
                to="/demo-websites" 
                className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-4 border-transparent hover:border-[#fbbf24]"
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-10 h-10 text-white" />
                  </div>
                  
                  <h2 className="text-2xl font-bold botler-text-navy">
                    {language === 'en' ? 'Professional Websites' : 'Sites Web Professionnels'}
                  </h2>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {language === 'en' 
                      ? 'Discover our AI-powered websites, delivered in days and optimized for Google and all AI platforms.' 
                      : 'Découvrez nos sites web créés avec l\'IA, livrés en quelques jours et optimisés pour Google et toutes les plateformes d\'IA.'}
                  </p>

                  <div className="flex flex-wrap gap-2 justify-center text-xs">
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      🛒 E-Commerce
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      � Blog
                    </span>
                    <span className="px-2 py-1 bg-[#fef3c7] text-[#030259] rounded-full font-semibold">
                      💼 B2B
                    </span>
                  </div>

                  <button className="mt-4 bg-[#fbbf24] text-[#030259] px-6 py-2 rounded-full font-bold hover:bg-[#f59e0b] transition-colors duration-300 shadow-lg">
                    {language === 'en' ? 'Discover →' : 'Découvrir →'}
                  </button>
                </div>
              </Link>

            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold botler-text-navy mb-2">+500</div>
                <p className="text-gray-600">{language === 'en' ? 'Satisfied clients' : 'Clients satisfaits'}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold botler-text-navy mb-2">+10,000h</div>
                <p className="text-gray-600">{language === 'en' ? 'Customer service saved' : 'Service client économisé'}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold botler-text-navy mb-2">92%</div>
                <p className="text-gray-600">{language === 'en' ? 'Customer satisfaction' : 'Satisfaction client'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Demo;
