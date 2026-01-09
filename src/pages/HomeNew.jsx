import React, { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  Zap, 
  Heart, 
  Shield, 
  CheckCircle2,
  Play,
  Star,
  Users,
  Clock,
  Globe,
  Smartphone,
  MessageSquare,
  Video,
  Music,
  Palette,
  ChevronRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const HomeNew = () => {
  const { language } = useLanguage();
  const [isVisible, setIsVisible] = useState({});
  
  // Scroll reveal effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Content based on language
  const content = language === 'fr' ? {
    hero: {
      badge: 'Propulsé par l\'IA',
      title: 'Des outils digitaux de pro.',
      titleHighlight: 'À des prix imbattables.',
      subtitle: 'Sites web, chatbots, applications mobiles, vidéos 360° — créés avec l\'IA, livrés en quelques jours, accessibles à tous.',
      cta1: 'Démarrer mon projet',
      cta2: 'Voir les démos',
      stats: [
        { value: '48h', label: 'Livraison express' },
        { value: '90+', label: 'Score performance' },
        { value: '100%', label: 'Propriété garantie' },
      ]
    },
    values: {
      title: 'Pourquoi choisir Botler360 ?',
      subtitle: 'La technologie sans complexité.',
      items: [
        {
          icon: Zap,
          title: 'Rapidité',
          description: 'Vos outils sont prêts en quelques jours, pas en plusieurs semaines.',
        },
        {
          icon: Heart,
          title: 'Simplicité',
          description: 'On rend la tech simple, même pour ceux qui n\'y connaissent rien.',
        },
        {
          icon: Shield,
          title: 'Accessibilité',
          description: 'Des outils digitaux accessibles à tous, peu importe le budget.',
        },
      ]
    },
    services: {
      title: 'Nos Solutions Digitales',
      subtitle: 'Tous vos outils digitaux, créés avec l\'IA et livrés clé en main.',
      items: [
        {
          emoji: '🤖',
          title: 'Chatbots Intelligents',
          description: 'Assistants virtuels 24h/24 pour automatiser et booster vos conversions.',
          price: 'À partir de 9€/mois',
          link: '/chatbots',
        },
        {
          emoji: '🌐',
          title: 'Sites Web Pro',
          description: 'Sites vitrines, e-commerce, landing pages optimisés SEO & mobile.',
          price: '249€ tout inclus',
          link: '/websites',
        },
        {
          emoji: '📱',
          title: 'Applications Mobiles',
          description: 'Apps iOS & Android pour gérer votre business et fidéliser vos clients.',
          price: '249€',
          link: '/applications-mobiles',
        },
        {
          emoji: '🎥',
          title: 'Vidéos 360° Immersives',
          description: 'Visites virtuelles pour hôtels, restaurants, musées.',
          price: 'À partir de 125€',
          link: '/contact',
        },
        {
          emoji: '🎧',
          title: 'Musiques & Podcasts',
          description: 'Identité sonore sur-mesure, musiques d\'ambiance, podcasts brandés.',
          price: 'À partir de 5€',
          link: '/contact',
        },
        {
          emoji: '✨',
          title: 'Projets Sur-Mesure',
          description: 'Dashboards, automatisations, outils métier avec l\'IA.',
          price: 'Sur devis',
          link: '/contact',
        },
      ]
    },
    process: {
      title: 'Simple. Rapide. Transparent.',
      subtitle: 'Votre projet digital en 3 étapes.',
      steps: [
        {
          number: '01',
          title: 'Vous choisissez',
          description: 'Aucun jargon technique. Aucun cahier des charges. Aucune prise de tête.',
        },
        {
          number: '02',
          title: 'On crée, vous validez',
          description: 'On développe avec l\'IA. Vous validez chaque étape. Aucune surprise.',
        },
        {
          number: '03',
          title: 'Vous êtes en ligne',
          description: 'Livraison rapide. Formation incluse. Support continu.',
        },
      ]
    },
    sectors: {
      title: 'Adapté à votre secteur',
      subtitle: 'Des solutions pensées pour votre métier.',
      items: [
        { name: 'Tourisme', path: '/tourisme', emoji: '✈️' },
        { name: 'Viticulture', path: '/viticulture', emoji: '🍷' },
        { name: 'Restaurants', path: '/restaurants', emoji: '🍽️' },
        { name: 'Boulangerie', path: '/boulangerie', emoji: '🥐' },
        { name: 'Immobilier', path: '/immobilier', emoji: '🏠' },
        { name: 'Hébergements', path: '/hebergements', emoji: '🏨' },
      ]
    },
    team: {
      title: 'Une équipe humaine derrière l\'IA',
      description: 'On vous accompagne à chaque étape, avec écoute, transparence et bienveillance.',
      tagline: 'Botler360, c\'est la technologie avec le sourire.',
      features: [
        'Équipe basée en France & UK',
        'IA éthique et transparente',
        '100% propriété de vos outils',
      ]
    },
    cta: {
      title: 'Prêt à booster votre visibilité ?',
      subtitle: 'Votre transformation digitale commence ici.',
      button1: 'Tester un outil',
      button2: 'Prendre rendez-vous',
    }
  } : {
    hero: {
      badge: 'Powered by AI',
      title: 'Professional digital tools.',
      titleHighlight: 'At unbeatable prices.',
      subtitle: 'Websites, chatbots, mobile apps, 360° videos — crafted with AI, delivered in days, accessible to all.',
      cta1: 'Start my project',
      cta2: 'View demos',
      stats: [
        { value: '48h', label: 'Express delivery' },
        { value: '90+', label: 'Performance score' },
        { value: '100%', label: 'Ownership guaranteed' },
      ]
    },
    values: {
      title: 'Why choose Botler360?',
      subtitle: 'Technology without complexity.',
      items: [
        {
          icon: Zap,
          title: 'Speed',
          description: 'Your tools are ready in days, not weeks.',
        },
        {
          icon: Heart,
          title: 'Simplicity',
          description: 'We make tech simple, even for non-techies.',
        },
        {
          icon: Shield,
          title: 'Accessibility',
          description: 'Digital tools accessible to all, regardless of budget.',
        },
      ]
    },
    services: {
      title: 'Our Digital Solutions',
      subtitle: 'All your digital tools, AI-powered and delivered turnkey.',
      items: [
        {
          emoji: '🤖',
          title: 'Smart Chatbots',
          description: '24/7 virtual assistants to automate and boost conversions.',
          price: 'From €9/month',
          link: '/chatbots',
        },
        {
          emoji: '🌐',
          title: 'Pro Websites',
          description: 'Showcase sites, e-commerce, landing pages optimized for SEO & mobile.',
          price: '€249 all-inclusive',
          link: '/websites',
        },
        {
          emoji: '📱',
          title: 'Mobile Apps',
          description: 'iOS & Android apps to manage your business and retain customers.',
          price: '€249',
          link: '/applications-mobiles',
        },
        {
          emoji: '🎥',
          title: 'Immersive 360° Videos',
          description: 'Virtual tours for hotels, restaurants, museums.',
          price: 'From €125',
          link: '/contact',
        },
        {
          emoji: '🎧',
          title: 'Music & Podcasts',
          description: 'Custom sound identity, ambient music, branded podcasts.',
          price: 'From €5',
          link: '/contact',
        },
        {
          emoji: '✨',
          title: 'Custom Projects',
          description: 'Dashboards, automations, business tools with AI.',
          price: 'On quote',
          link: '/contact',
        },
      ]
    },
    process: {
      title: 'Simple. Fast. Transparent.',
      subtitle: 'Your digital project in 3 steps.',
      steps: [
        {
          number: '01',
          title: 'You choose',
          description: 'No technical jargon. No specifications. No headaches.',
        },
        {
          number: '02',
          title: 'We create, you validate',
          description: 'We develop with AI. You validate each step. No surprises.',
        },
        {
          number: '03',
          title: 'You\'re online',
          description: 'Fast delivery. Training included. Ongoing support.',
        },
      ]
    },
    sectors: {
      title: 'Tailored to your industry',
      subtitle: 'Solutions designed for your business.',
      items: [
        { name: 'Tourism', path: '/tourisme', emoji: '✈️' },
        { name: 'Viticulture', path: '/viticulture', emoji: '🍷' },
        { name: 'Restaurants', path: '/restaurants', emoji: '🍽️' },
        { name: 'Bakery', path: '/boulangerie', emoji: '🥐' },
        { name: 'Real Estate', path: '/immobilier', emoji: '🏠' },
        { name: 'Accommodations', path: '/hebergements', emoji: '🏨' },
      ]
    },
    team: {
      title: 'A human team behind the AI',
      description: 'We guide you at every step, with empathy, transparency and care.',
      tagline: 'Botler360 means technology delivered with a smile.',
      features: [
        'Team in France & UK',
        'Ethical and transparent AI',
        '100% ownership of your tools',
      ]
    },
    cta: {
      title: 'Ready to boost your visibility?',
      subtitle: 'Your digital transformation starts here.',
      button1: 'Test a tool',
      button2: 'Book a call',
    }
  };

  return (
    <>
      <Helmet>
        <title>Botler360 - Solutions Digitales IA | Chatbots, Sites Web, Apps</title>
        <meta name="description" content="Botler360 - Solutions digitales accessibles : chatbots intelligents, sites web professionnels, applications mobiles. Créés avec l'IA, livrés en quelques jours." />
      </Helmet>

      <div className="min-h-screen bg-white overflow-x-hidden">
        
        {/* ========== HERO SECTION ========== */}
        <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
          
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-40" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              {/* Left Content */}
              <div className="text-center lg:text-left">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-medium text-white mb-6">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  <span>{content.hero.badge}</span>
                </div>
                
                {/* Title */}
                <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight mb-6">
                  {content.hero.title}
                  <br />
                  <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
                    {content.hero.titleHighlight}
                  </span>
                </h1>
                
                {/* Subtitle */}
                <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                  {content.hero.subtitle}
                </p>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
                  <Link
                    to="/contact"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-bold rounded-2xl shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <Sparkles className="w-5 h-5" />
                    {content.hero.cta1}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    to="/demo"
                    className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <Play className="w-5 h-5" />
                    {content.hero.cta2}
                  </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-8">
                  {content.hero.stats.map((stat, index) => (
                    <div key={index} className="text-center lg:text-left">
                      <div className="text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-400">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right - Visual */}
              <div className="relative hidden lg:flex items-center justify-center">
                <div className="relative w-full max-w-md">
                  {/* Main card */}
                  <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
                    <div className="text-center">
                      <div className="text-8xl mb-4">🤖</div>
                      <h3 className="text-2xl font-bold text-white mb-2">Botler™</h3>
                      <p className="text-gray-400">{language === 'fr' ? 'Votre assistant digital' : 'Your digital assistant'}</p>
                    </div>
                    
                    {/* Floating elements */}
                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl px-4 py-2 shadow-lg animate-bounce" style={{ animationDuration: '3s' }}>
                      <div className="flex items-center gap-2 text-white text-sm font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{language === 'fr' ? 'Site livré !' : 'Site delivered!'}</span>
                      </div>
                    </div>
                    
                    <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl px-4 py-2 shadow-lg animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                      <div className="flex items-center gap-2 text-white text-sm font-semibold">
                        <Star className="w-4 h-4" />
                        <span>Score 95/100</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse" />
            </div>
          </div>
        </section>

        {/* ========== VALUES SECTION ========== */}
        <section id="values" data-animate className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
                {content.values.title}
              </h2>
              <p className="text-xl text-gray-600">{content.values.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {content.values.items.map((item, index) => {
                const Icon = item.icon;
                const colors = [
                  'from-amber-400 to-orange-500',
                  'from-pink-400 to-rose-500',
                  'from-emerald-400 to-teal-500'
                ];
                return (
                  <div
                    key={index}
                    className="group relative bg-white rounded-3xl p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500"
                  >
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${colors[index]} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========== SERVICES SECTION ========== */}
        <section id="services" data-animate className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
                {content.services.title}
              </h2>
              <p className="text-xl text-gray-600">{content.services.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {content.services.items.map((service, index) => {
                const gradients = [
                  'from-violet-500 to-purple-600',
                  'from-cyan-500 to-blue-600',
                  'from-orange-500 to-amber-500',
                  'from-rose-500 to-pink-600',
                  'from-teal-500 to-emerald-600',
                  'from-yellow-500 to-orange-500'
                ];
                return (
                  <Link
                    key={index}
                    to={service.link}
                    className="group relative bg-white rounded-3xl p-6 lg:p-8 border-2 border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  >
                    {/* Hover gradient overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    <div className="relative">
                      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{service.emoji}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm lg:text-base">{service.description}</p>
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${gradients[index]} text-white text-sm font-semibold shadow-lg`}>
                        {service.price}
                      </div>
                    </div>
                    
                    <ChevronRight className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8 w-6 h-6 text-gray-300 group-hover:text-indigo-600 group-hover:translate-x-2 transition-all" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========== PROCESS SECTION ========== */}
        <section id="process" data-animate className="py-20 lg:py-32 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiLz48cGF0aCBkPSJNMzAgMzBtLTEgMGExIDEgMCAxIDAgMiAwYTEgMSAwIDEgMCAtMiAwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDUpIi8+PC9nPjwvc3ZnPg==')] opacity-40" />
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
                {content.process.title}
              </h2>
              <p className="text-xl text-indigo-200">{content.process.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {content.process.steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Connector line */}
                  {index < content.process.steps.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-400/50 to-transparent" />
                  )}
                  
                  <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-400 to-indigo-500 flex items-center justify-center text-2xl font-black text-white mb-6 shadow-lg shadow-indigo-500/30">
                      {step.number}
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-indigo-200 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== SECTORS SECTION ========== */}
        <section id="sectors" data-animate className="py-20 lg:py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
                {content.sectors.title}
              </h2>
              <p className="text-xl text-gray-600">{content.sectors.subtitle}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {content.sectors.items.map((sector, index) => (
                <Link
                  key={index}
                  to={sector.path}
                  className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 text-center border-2 border-gray-100 hover:border-indigo-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{sector.emoji}</div>
                  <div className="font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">{sector.name}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ========== TEAM SECTION ========== */}
        <section id="team" data-animate className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-6">
                  {content.team.title}
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  {content.team.description}
                </p>
                <div className="space-y-4 mb-8">
                  {content.team.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3 text-lg text-gray-700">
                      <CheckCircle2 className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>
                <p className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {content.team.tagline}
                </p>
              </div>
              
              <div className="relative">
                <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl p-8 lg:p-12">
                  <div className="text-center">
                    <Users className="w-24 h-24 text-indigo-600 mx-auto mb-4" />
                    <div className="text-2xl font-bold text-indigo-900">Équipe Botler360</div>
                    <div className="text-indigo-600">France & Royaume-Uni</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========== CTA SECTION ========== */}
        <section id="cta" data-animate className="py-20 lg:py-32 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 text-white relative overflow-hidden">
          {/* Background blobs */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4">
              {content.cta.title}
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              {content.cta.subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/demo"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition-colors shadow-lg"
              >
                <Play className="w-5 h-5" />
                {content.cta.button1}
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-white font-bold rounded-2xl border-2 border-white/50 hover:bg-white/10 transition-colors"
              >
                <Clock className="w-5 h-5" />
                {content.cta.button2}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default HomeNew;
