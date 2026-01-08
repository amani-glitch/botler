import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download, FileDown, Loader2 } from 'lucide-react';
import { jsPDF } from 'jspdf';
import { useLanguage } from '../contexts/LanguageContext';
import { buildCanonicalUrl, getPageMetadata } from '../utils/seoUtils';
import JsonLd from '../components/JsonLd';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Progress } from '../components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '../components/ui/alert';
import { sendIntakeLead } from '../lib/intakeClient';
import { sendAuditReportEmail as triggerEmailDelivery } from '../lib/emailClient';
import { GOOGLE_SCRIPT_URL } from '../config/forms';

const COPY = {
  fr: {
    hero: {
      eyebrow: 'Audit site web instantane',
      title: 'Analyse technique et business sans quitter Botler.',
      highlight: 'Audit automatique 360 deg',
      description:
        'En un clic, vous obtenez un score complet et un plan de progression inspirant pour rassurer vos prospects et booster vos ventes.',
    },
    form: {
      label: 'URL a auditer',
      placeholder: 'https://www.votre-site.com',
      button: 'Lancer l\'audit',
      helper: 'Aucune donnee n\'est stockee. L\'analyse se fait en temps reel via un navigateur headless.',
      firstNameLabel: 'Prenom',
      firstNamePlaceholder: 'Ex: Marie',
      lastNameLabel: 'Nom',
      lastNamePlaceholder: 'Ex: Dupont',
      emailLabel: 'Adresse email',
      emailPlaceholder: 'prenom.nom@email.com',
      contactHelper: 'Nous envoyons automatiquement le rapport complet a cette adresse.',
      roleLabel: 'Votre role',
      rolePlaceholder: 'Selectionnez votre role',
      roleHelper: 'Cela adapte le ton de l\'audit et les recommandations.',
      businessLabel: 'Contexte metier',
      businessPlaceholder: 'Secteur, offres principales, cibles, maturite digitale...',
      objectivesLabel: 'Objectifs ou contraintes',
      objectivesPlaceholder: 'Ex: augmenter les conversions, preparer une refonte, contraintes legales...',
      constraintsLabel: 'Contraintes specifiques (optionnel)',
      constraintsPlaceholder: 'Stack technique, budget, delais, process de validation...',
      roleOptions: {
        developer: 'Developpeur / Ingenieur web',
        data_scientist: 'Data scientist / Ingenieur ML',
        product_owner: 'Product Owner',
        seo_specialist: 'Specialiste SEO',
        marketing_manager: 'Responsable marketing',
        ceo_manager: 'CEO / Dirigeant(e)',
        non_technical: 'Profil non technique / debutant',
        designer: 'Designer UX/UI',
        support: 'Support client / Customer success',
        content_writer: 'Redacteur / Copywriter',
      },
    },
    persona: {
      title: 'Quel profil souhaitez-vous convaincre ?',
      description:
        'Botler ajuste le rapport, le ton et les recommandations en fonction du role selectionne.',
      list: [
        { title: 'Dirigeant(e) / CEO', description: 'Vision globale, priorisation business et ROI.' },
        { title: 'Marketing / Growth', description: 'Conversion, messages differenciants et canaux d\'acquisition.' },
        { title: 'Commercial / Sales', description: 'Arguments, preuves sociales et tunnel de vente.' },
        { title: 'Produit / Tech', description: 'Performance, fiabilite, automatisation et scalabilite.' },
        { title: 'Support / Customer success', description: 'Process, reponses standardisees et informations rapides.' },
        { title: 'Profil non technique', description: 'Lecture rapide, pedagogie et priorites simplifiees.' },
      ],
    },
    status: {
      idle: 'Pret a lancer un audit complet.',
      collecting: 'Chargement du site et collecte des ressources...',
      lighthouse: 'Audit Lighthouse mobile et desktop...',
      ai: 'Analyse IA du contenu...',
      completed: 'Audit termine.',
      failed: 'Audit interrompu.',
    },
    errors: {
      urlRequired: 'Merci de saisir une URL valide.',
      leadRequired: 'Merci d\'indiquer votre nom, prenom et email pour recevoir le rapport.',
      emailInvalid: 'Adresse email invalide.',
      roleRequired: 'Merci de preciser votre role pour personnaliser le rapport.',
      generic: 'Impossible de terminer l\'audit. Merci de reessayer dans quelques minutes.',
    },
    highlights: [
      {
        title: 'Rapport pret en minutes',
        description: 'Botler s\'occupe de tout et vous livre un score clair sans configuration technique.',
      },
      {
        title: 'Recommandations concretes',
        description: 'Chaque KPI est traduit en actions business faciles a comprendre.',
      },
      {
        title: 'Focus conversion',
        description: 'Nous mettons en avant les CTA, offres et messages qui declenchent les ventes.',
      },
    ],
    sections: {
      performance: {
        title: 'Performance & technique',
        description: 'Temps de chargement, poids de page et impact reseau.',
      },
      seo: {
        title: 'SEO on-page',
        description: 'Structure de contenu, meta-donnees et assets.',
      },
      security: {
        title: 'Securite',
        description: 'HTTPS, certificats et headers critiques.',
      },
      ux: {
        title: 'UX & accessibilite',
        description: 'Navigation, liens visibles et score Lighthouse.',
      },
      business: {
        title: 'Business & conversion',
        description: 'CTA, formulaires et qualite du message.',
      },
    },
    labels: {
      lcp: 'LCP',
      cls: 'CLS',
      tbt: 'TBT',
      pageSize: 'Poids total',
      requests: 'Requetes HTTP',
      title: 'Balise title',
      meta: 'Meta description',
      h1: 'H1 present',
      headings: 'H2 / H3',
      images: 'Images',
      alt: 'Images avec alt',
      robots: 'robots.txt',
      sitemap: 'sitemap.xml',
      https: 'HTTPS actif',
      ssl: 'Certificat valide',
      sslDays: 'Jours restants',
      headers: 'Headers critiques',
      nav: 'Menu clair',
      links: 'Liens visibles',
      forms: 'Formulaires',
      cta: 'CTA detectes',
      ctaAboveFold: 'CTA au-dessus de la ligne de flottaison',
      readability: 'Lisibilite',
      clarity: 'Clarte du message',
      coherence: 'Coherence',
      yes: 'Oui',
      no: 'Non',
    },
    recommendations: {
      title: 'Recommandations prioritaires',
      empty: 'Lancez un audit pour generer des recommandations actionnables.',
    },
    thresholds: {
      title: 'Comprendre les seuils',
      description:
        'Nous traduisons chaque score en niveau de maturite pour une lecture immediate, meme sans expertise technique.',
      items: [
        { key: 'excellent', label: 'Excellent', range: '90-100', description: 'Pret a convertir et conforme aux bonnes pratiques.' },
        { key: 'good', label: 'Solide', range: '80-89', description: 'Quelques optimisations rapides permettront d\'atteindre l\'excellence.' },
        { key: 'average', label: 'A optimiser', range: '65-79', description: 'Des correctifs visibles amelioreront l\'experience et le SEO.' },
        { key: 'warning', label: 'Sous surveillance', range: '50-64', description: 'Les visiteurs ressentent des lenteurs ou une structure confuse.' },
        { key: 'poor', label: 'Critique', range: '0-49', description: 'Freins majeurs au referencement et a la conversion.' },
      ],
    },
    plan: {
      title: 'Plan d\'action prioritaire',
      intro:
        'Suivez les actions ci-dessous pour corriger les points faibles identifies, que vous soyez debutant ou expert.',
      marketing:
        'Botler 360 peut piloter ces optimisations de bout en bout et livrer un site rapide, securise et oriente conversion.',
      marketingSnippet:
        'Botler 360 peut appliquer ces recommandations et livrer un site performant : parlons-en.',
      marketingTitle: 'Confier la mise en oeuvre a Botler 360',
      marketingActions: [
        'Audit detaille + planification des chantiers UX/SEO/Performance.',
        'Livraison d\'un site complet ou d\'une refonte integrant les correctifs proposes.',
      ],
      severity: {
        high: 'Urgent',
        medium: 'Important',
        info: 'Information',
      },
      steps: {
        performance: {
          title: 'Stabiliser la performance',
          description:
            'Votre score performance indique des lenteurs perceptibles. Chaque seconde gagnee augmente vos conversions.',
          actions: [
            'Optimisez le LCP (compressions d\'images, limitation des scripts blockants).',
            'Reduisez le poids de page sous 1 Mo et le nombre de requetes sous 80.',
          ],
        },
        seo: {
          title: 'Structurer le SEO on-page',
          description:
            'Meta, balises et sitemap doivent etre coherents pour que Google comprenne votre offre.',
          actions: [
            'Systematiser les balises title/meta descriptives et uniques.',
            'Publier un sitemap.xml et robots.txt a jour.',
          ],
        },
        ux: {
          title: 'Clarifier l\'experience utilisateur',
          description:
            'Navigation, CTA et formulaires doivent guider tous les visiteurs, meme les moins techniques.',
          actions: [
            'Assurer un menu clair et des CTA visibles au-dessus de la ligne de flottaison.',
            'Ajouter un formulaire court et accessible sur mobile.',
          ],
        },
        content: {
          title: 'Renforcer le contenu',
          description:
            'Le message principal doit prouver votre expertise et rassurer vos cibles en quelques phrases.',
          actions: [
            'Reecrire le hero et les sections clefs avec une proposition de valeur concrete et des preuves sociales.',
            'Ajouter des FAQ, cas clients ou ressources pour nourrir vos tunnels de conversion.',
          ],
        },
        accessibility: {
          title: 'Ameliorer l\'accessibilite',
          description:
            'Balises alt, contrastes et navigation clavier garantissent une experience inclusive et conforme.',
          actions: [
            'Renseigner les attributs alt sur chaque media essentiel.',
            'Verifier contraste, focus et labels de formulaire avec un audit RGAA rapide.',
          ],
        },
        security: {
          title: 'Renforcer la securite',
          description: 'Les headers manquants ou un SSL faible reduisent la confiance des visiteurs.',
          actions: [
            'Verifier la validite SSL et le renouvellement automatique.',
            'Activer HSTS, X-Frame-Options et Content-Security-Policy.',
          ],
        },
        ai: {
          title: 'Activer l\'analyse IA',
          description:
            'Certaines metriques de lisibilite ne sont pas disponibles. Enrichissez le contenu ou relancez l\'audit pour un diagnostic complet.',
          actions: [
            'Verifier que la page contient du texte structure.',
            'Relancer l\'audit apres publication.',
          ],
        },
      },
    },
    report: {
      title: 'Structure de l’audit Botler 360',
      intro:
        'Ce rapport est personalise selon votre role. Commencez par le score global puis explorez les volets Standard et IA selon vos priorites.',
      overviewTitle: 'Parcours de lecture',
      overviewSteps: [
        'Score global : indice sur 100 qui synthetise la sante generale du site en ponderant chaque pilier.',
        'Score Standard : detail des fondamentaux web (performance, SEO, UX, contenu, securite) avec actions rapides.',
        'Score IA : mesure de votre preparation aux cas d\'usage IA (assistants, RAG, automatisation, gouvernance).',
      ],
      standardDefinition: 'L\'audit standard repond a la question "vos fondamentaux web sont-ils prets aujourd\'hui ?".',
      aiDefinition: 'Le score IA traduit votre capacite a nourrir et securiser des usages IA (chatbots, automatisation, gouvernance).',
      download: 'Exporter le JSON',
      downloadPdf: 'Generer le rapport technique',
      viewAiDetails: 'Voir le rapport IA',
      hideAiDetails: 'Masquer le rapport IA',
      viewStandardDetails: 'Voir le rapport standard',
      hideStandardDetails: 'Masquer le rapport standard',
      viewAiActionPlan: 'Plan d\'action IA',
      hideAiActionPlan: 'Masquer le plan IA',
      viewStandardActionPlan: 'Plan d\'action standard',
      hideStandardActionPlan: 'Masquer le plan standard',
      pdfAuto: 'Cliquez sur "Generer le rapport technique" pour telecharger le PDF.',
      rawTitle: 'Rapport JSON complet',
      rawHelper: 'Exports JSON alignes sur votre role pour BI, CRM ou Notion.',
      aiNotice: 'Configurez OPENAI_API_KEY sur le serveur pour activer les scores IA.',
      pdfTitle: 'Rapport d\'audit Botler 360',
      pdfUrlLabel: 'URL',
      pdfGlobalScore: 'Score global',
      pdfScoresHeader: 'Scores par categorie',
      pdfKpiHeader: 'KPIs principaux',
      pdfRecommendationsHeader: 'Recommandations',
      pdfInsightsHeader: 'Comprendre chaque indicateur',
      pdfImprovementLabel: 'Ameliorations conseillees',
      pdfCta: 'Pour un site web complet, rapide et conforme aux bonnes pratiques, contactez Botler 360 sur www.botler360.com/contact.',
      pdfAiKpiHeader: 'KPIs IA et narration',
      pdfStandardPlanHeader: 'Plan d\'action standard',
      pdfAiPlanHeader: 'Plan d\'action IA',
      pdfServicePlanHeader: 'Accompagnement Botler 360',
      pdfStandardRecommendationsHeader: 'Recommandations standard',
      pdfAiRecommendationsHeader: 'Recommandations IA',
      scoreLabels: {
        global: 'Score global',
        standard: 'Score Standard',
        ai: 'Score IA',
      },
      standardHeading: 'Audit standard',
      standardOverviewHeading: 'Vue d\'ensemble standard',
      standardLabels: {
        performance: 'Performance technique',
        seo: 'SEO technique & on-page',
        ux: 'UX / UI',
        content: 'Contenu',
        accessibility: 'Accessibilite',
        security: 'Securite traditionnelle',
      },
      standardDescriptions: {
        performance: 'Temps de chargement, poids de page, Core Web Vitals et ressources critiques.',
        seo: 'Structure HTML, meta-donnees et semantique.',
        ux: 'Navigation, CTA, formulaires et parcours mobile.',
        content: 'Clarte du message, lisibilite et coherence editoriale.',
        accessibility: 'Respect des standards, attributs alt et navigation clavier.',
        security: 'HTTPS, SSL, headers critiques et hygiene serveur.',
      },
      standardSectionsHeading: 'Piliers standards évalués',
      standardSectionIssuesLabel: 'Ce que nous avons mesuré',
      standardSectionActionsLabel: 'Ce qu’il reste pour atteindre 100 %',
      aiHeading: 'Audit IA',
      aiOverviewHeading: 'Vue d\'ensemble IA',
      aiLabels: {
        ai_readiness: 'AI-Readiness',
        ai_integration: 'Integration IA',
        ai_optimization: 'Optimisation IA',
        ai_security: 'Securite IA',
        ai_content: 'Contenu IA-friendly',
      },
      aiSectionsHeading: 'Piliers IA analysés',
      aiSectionScopeLabel: 'Ce que couvre ce pilier',
      aiSectionActionsLabel: 'Ce qu’il reste pour atteindre 100 %',
      aiSectionRisksLabel: 'Risques a surveiller',
      finalSummaryHeading: '🎯 Synthese finale',
        personaRecapLabel: 'Synthèse adaptée au rôle sélectionné',
      keyFindingsHeading: 'Points clefs',
      keyFindingsEmpty: 'Lancez un audit pour generer des enseignements.',
      standardKpisHeading: 'KPIs standards',
      standardKpisDescription:
        'Suivez les indicateurs techniques collectes par Lighthouse et nos analyses pour mesurer la performance immediate.',
      aiKpisHeading: 'KPIs IA prioritaires',
      aiKpisDescription:
        'Lisibilite, clarte et coherence orientent la narration commerciale pour votre persona cible et l’ingestion LLM.',
      standardPlanHeading: 'Plan d\'action standard',
      aiPlanHeading: 'Plan d\'action IA',
      standardRecommendationsHeading: 'Recommandations standard',
      aiRecommendationsHeading: 'Recommandations IA',
      planEmpty: 'Aucune action prioritaire detectee pour cette section.',
    },
    eeat: {
      title: 'Analyse E-E-A-T',
      intro: 'Nous affichons cette analyse en continu car Google evalue chaque site sur l\'Experience, l\'Expertise, l\'Autorite et la Fiabilite. Ces signaux impactent directement votre referencement et la confiance de vos prospects.',
      signalsLabel: 'Signaux observes',
      actionsLabel: 'Actions recommandees',
      status: {
        strong: 'Solide',
        watch: 'A optimiser',
        weak: 'Prioritaire',
      },
      statusDescriptions: {
        strong: 'Les signaux E-E-A-T actuels rassurent vos visiteurs et les moteurs.',
        watch: 'Certains signaux E-E-A-T restent incomplets ou incoherents.',
        weak: 'Les signaux E-E-A-T actuels freinent la confiance et la conversion.',
      },
      defaults: {
        strong: 'Consolidez ces preuves avec des cas clients recents et du contenu mis a jour.',
        watch: 'Ajoutez des preuves tangibles, des cas d\'usage et des elements de reassurance.',
        weak: 'Priorisez des actions correctives rapides pour ancrer votre credibilite.',
      },
      labels: {
        unknown: 'Non renseigne',
      },
      pillars: {
        experience: {
          label: 'Experience',
          description: 'Preuves d\'usage et parcours fluides pour chaque visiteur.',
          signals: {
            uxScore: 'Score UX : {value}',
            performanceScore: 'Performance : {value}',
            ctaCount: 'CTA detectes : {value}',
            formsCount: 'Formulaires actifs : {value}',
          },
          tips: {
            ux: 'Clarifiez navigation, hero et mobile avec des exemples concrets.',
            performance: 'Accelerez le chargement des pages clefs pour garder l\'attention.',
            cta: 'Ajoutez des CTA visibles dans le hero et les blocs de contenu.',
            forms: 'Proposez un formulaire court ou une prise de contact directe.',
          },
        },
        expertise: {
          label: 'Expertise',
          description: 'Profondeur du contenu, precision et signatures expertes.',
          signals: {
            seoScore: 'Score SEO : {value}',
            contentScore: 'Score contenu : {value}',
            readabilityScore: 'Lisibilite IA : {value}',
            metaDescription: 'Meta description presente : {value}',
            h1Present: 'Balise H1 presente : {value}',
          },
          tips: {
            seo: 'Structurez titles, meta et balises Hn avec vos mots clefs metiers.',
            content: 'Ajoutez cas pratiques, chiffres et methodes signatures.',
            readability: 'Segmenter et simplifier le texte pour une lecture rapide.',
            meta: 'Ajoutez une meta description engageante et differenciante.',
            headings: 'Ajoutez une balise H1 claire et un plan H2/H3 coherents.',
          },
        },
        authority: {
          label: 'Autorite',
          description: 'Signaux de popularite, preuves sociales et couverture SEO.',
          signals: {
            seoScore: 'Score SEO : {value}',
            aiIntegration: 'Pilier IA - Integration : {value}',
            aiContent: 'Pilier IA - Contenu : {value}',
            robots: 'robots.txt publie : {value}',
            sitemap: 'sitemap.xml disponible : {value}',
          },
          tips: {
            score: 'Ajoutez des preuves clients, backlinks et pages de references.',
            integration: 'Exposez vos integrations chatbots, CRM ou API avec preuves d\'usage.',
            content: 'Publiez etudes de cas, webinars ou ressources en telechargement.',
            robots: 'Publiez ou mettez a jour le fichier robots.txt.',
            sitemap: 'Soumettez un sitemap XML a jour pour couvrir vos contenus.',
          },
        },
        trust: {
          label: 'Fiabilite',
          description: 'Garantie de securite, conformite et transparence.',
          signals: {
            securityScore: 'Score securite : {value}',
            accessibilityScore: 'Accessibilite : {value}',
            https: 'HTTPS actif : {value}',
            ssl: 'Certificat SSL valide : {value}',
          },
          tips: {
            security: 'Renforcez les headers, alertes et processus de supervision.',
            accessibility: 'Publiez un engagement accessibilite et corrigez les ecarts.',
            https: 'Forcez le HTTPS et corrigez les ressources mixtes.',
            ssl: 'Installez ou renouvelez un certificat SSL valide.',
          },
        },
      },
    },
    metricsInsightsTitle: 'Comprendre chaque indicateur',
    metricsInsightsIntro:
      'Chaque KPI ci-dessous est accompagne d\'une explication de son impact et des actions prioritaires pour ameliorer votre site.',
    metricsInsights: [
      {
        key: 'lcp',
        title: 'LCP - Largest Contentful Paint',
        effect:
          'Mesure le temps d\'affichage du bloc principal. Plus ce chiffre est bas, plus l\'utilisateur percoit le site comme rapide.',
        improvement:
          'Compressez vos visuels hero, utilisez un CDN et reduisez les scripts blockants pour maintenir le LCP sous 2,5 s.',
      },
      {
        key: 'cls',
        title: 'CLS - Cumulative Layout Shift',
        effect: 'Quantifie la stabilite visuelle. Des elements qui se deplacent frustrent et augmentent les erreurs de clic.',
        improvement:
          'Reserveez de l\'espace pour les images/iframes et evitez d\'insérer des blocs dynamiques sans hauteur definie.',
      },
      {
        key: 'tbt',
        title: 'TBT - Total Blocking Time',
        effect: 'Indique le temps pendant lequel le navigateur est bloque par du JavaScript lourd.',
        improvement:
          'Fractionnez vos bundles, reportez les scripts marketing et supprimez les integrations non essentielles.',
      },
      {
        key: 'pageSize',
        title: 'Poids total de la page',
        effect: 'Influence directement la vitesse et la consommation de data, surtout sur mobile.',
        improvement: 'Activez GZIP/Brotli, nettoyez les polices et compressez les images.',
      },
      {
        key: 'http',
        title: 'Nombre de requetes HTTP',
        effect: 'Chaque requete ajoute un aller-retour reseau; trop de fichiers ralentissent l\'ensemble.',
        improvement: 'Mutualisez les CSS/JS, utilisez des sprites ou des icones SVG et supprimez les widgets inutiles.',
      },
      {
        key: 'robots',
        title: 'robots.txt',
        effect: 'Guide les moteurs sur les zones a explorer ou a ignorer. Sans robots.txt, l\'indexation peut etre aleatoire.',
        improvement: 'Publiez un fichier robots.txt propre pour prioriser vos pages et proteger l\'administration.',
      },
      {
        key: 'sitemap',
        title: 'sitemap.xml',
        effect: 'Accelere la decouverte de vos pages par Google/Bing.',
        improvement: 'Generez un sitemap et soumettez-le dans les outils pour webmasters.',
      },
      {
        key: 'cta',
        title: 'Call-to-actions',
        effect: 'Les CTA guident vos visiteurs vers la conversion. Trop peu d\'actions = prospects perdus.',
        improvement: 'Dupliquez-les dans le hero, les sections intermediaires et le footer avec des verbes clairs.',
      },
      {
        key: 'forms',
        title: 'Formulaires',
        effect: 'Sans formulaire accessible, vos visiteurs n\'ont pas de canal simple pour laisser leurs coordonnees.',
        improvement: 'Ajoutez un formulaire court (contact, devis) et limitez le nombre de champs obligatoires.',
      },
    ],
    aiMetricsInsights: [
      {
        key: 'readability',
        title: 'Lisibilite du contenu',
        effect: 'Analyse la facilité de lecture du texte pour votre cible. Un score faible suggere un contenu trop dense ou technique.',
        improvement: 'Structurez vos paragraphes, clarifiez les titres et simplifiez le vocabulaire pour rester accessible.',
      },
      {
        key: 'clarity',
        title: 'Clarte du message',
        effect: 'Mesure la comprehension de votre proposition de valeur et des preuves sociales associées.',
        improvement: 'Expliquez vos offres dès l\'entree de page et reliez chaque element visuel a une preuve ou un benefice.',
      },
      {
        key: 'coherence',
        title: 'Coherence editoriale',
        effect: 'Detecte les contradictions ou ruptures de ton qui peuvent denaturer votre discours commercial.',
        improvement: 'Harmonisez vos appels a l\'action, ton et arguments pour renforcer la confiance et la conversion.',
      },
    ],
    methodology: {
      title: 'Comment fonctionne cet audit ?',
      steps: [
        {
          title: 'Analyse en coulisse',
          description: 'Nous chargeons votre site discrètement pour récupérer contenus, visuels et signaux commerciaux.',
        },
        {
          title: 'Deux points de vue',
          description: 'Botler évalue votre expérience sur mobile et desktop pour refléter la réalité des visiteurs.',
        },
        {
          title: 'Recommandations IA Botler',
          description: 'Nos algos transforment les métriques en messages marketing et actions faciles à appliquer.',
        },
      ],
    },
    contactCta: {
      title: 'Besoin d\'accompagnement pour corriger les points critiques ?',
      button: 'Parler avec Botler',
    },
  },
  en: {
    hero: {
      eyebrow: 'Instant website audit',
      title: 'Technical and business review without leaving Botler.',
      highlight: 'Automated 360 deg audit',
      description:
        'Share your URL and Botler delivers a friendly score plus marketing-ready next steps—no technical setup required.',
    },
    form: {
      label: 'Website URL',
      placeholder: 'https://www.your-website.com',
      button: 'Start audit',
      helper: 'No data stored. Everything runs locally through a headless Chrome instance.',
      firstNameLabel: 'First name',
      firstNamePlaceholder: 'e.g. Alex',
      lastNameLabel: 'Last name',
      lastNamePlaceholder: 'e.g. Smith',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@company.com',
      contactHelper: 'We automatically send the full report to this inbox.',
      roleLabel: 'Your role',
      rolePlaceholder: 'Select your role',
      roleHelper: 'This tailors the audit tone, depth and recommendations.',
      businessLabel: 'Business context',
      businessPlaceholder: 'Industry, flagship offers, target audience, digital maturity...',
      objectivesLabel: 'Goals or constraints',
      objectivesPlaceholder: 'e.g. boost conversions, prep a redesign, compliance focus, etc.',
      constraintsLabel: 'Specific constraints (optional)',
      constraintsPlaceholder: 'Tech stack, budget, deadlines, governance notes...',
      roleOptions: {
        developer: 'Developer / Web Engineer',
        data_scientist: 'Data Scientist / Machine Learning Engineer',
        product_owner: 'Product Owner',
        seo_specialist: 'SEO Specialist',
        marketing_manager: 'Marketing Manager',
        ceo_manager: 'CEO / Manager',
        non_technical: 'Non-technical user / beginner',
        designer: 'UX/UI Designer',
        support: 'Support Team / Customer Success',
        content_writer: 'Copywriter / Content Writer',
      },
    },
    status: {
      idle: 'Ready to launch a full audit.',
      collecting: 'Loading the page and collecting resources...',
      lighthouse: 'Running Lighthouse mobile and desktop...',
      ai: 'Sending copy to OpenAI...',
      completed: 'Audit completed.',
      failed: 'Audit failed.',
    },
    errors: {
      urlRequired: 'Please enter a valid URL.',
      leadRequired: 'Please add your first name, last name, and email.',
      emailInvalid: 'Please provide a valid email address.',
      roleRequired: 'Please select your role so we can tailor the audit.',
      generic: 'The audit could not complete. Please try again later.',
    },
    highlights: [
      {
        title: 'Ready in minutes',
        description: 'We run everything internally so you get a clear report without touching any settings.',
      },
      {
        title: 'Actionable recommendations',
        description: 'Every KPI becomes a simple business action plan, not a technical lecture.',
      },
      {
        title: 'Conversion-first mindset',
        description: 'We emphasize CTA, offer clarity, and messaging so you can sell faster.',
      },
    ],
    sections: {
      performance: { title: 'Performance & tech', description: 'Loading times, resource weight and network impact.' },
      seo: { title: 'On-page SEO', description: 'Content structure, metadata and media hygiene.' },
      security: { title: 'Security', description: 'HTTPS, certificates and critical headers.' },
      ux: { title: 'UX & accessibility', description: 'Navigation clarity, visible links and Lighthouse score.' },
      business: { title: 'Business & conversion', description: 'CTAs, forms and message quality.' },
    },
    labels: {
      lcp: 'LCP',
      cls: 'CLS',
      tbt: 'TBT',
      pageSize: 'Total weight',
      requests: 'HTTP requests',
      title: 'Title tag',
      meta: 'Meta description',
      h1: 'H1 present',
      headings: 'H2 / H3',
      images: 'Images',
      alt: 'Images with alt',
      robots: 'robots.txt',
      sitemap: 'sitemap.xml',
      https: 'HTTPS enabled',
      ssl: 'Valid certificate',
      sslDays: 'Days before expiry',
      headers: 'Security headers',
      nav: 'Navigation present',
      links: 'Visible links',
      forms: 'Forms',
      cta: 'CTAs detected',
      ctaAboveFold: 'CTAs above the fold',
      readability: 'Readability',
      clarity: 'Value clarity',
      coherence: 'Message coherence',
      yes: 'Yes',
      no: 'No',
    },
    recommendations: {
      standardTitle: 'Standard priorities',
      aiTitle: 'AI priorities',
      empty: 'Run an audit to generate actionable suggestions.',
    },
    thresholds: {
      title: 'Score thresholds explained',
      description:
        'We map each score to a color band so both non-technical readers and seasoned operators can read the audit instantly.',
      items: [
        { key: 'excellent', label: 'Excellent', range: '90-100', description: 'Built for conversion and compliant with best practices.' },
        { key: 'good', label: 'Strong', range: '80-89', description: 'A few quick wins will push you into top-tier territory.' },
        { key: 'average', label: 'Needs optimization', range: '65-79', description: 'Tangible fixes will improve UX and SEO.' },
        { key: 'warning', label: 'At risk', range: '50-64', description: 'Visitors start feeling slowdowns or confusing structure.' },
        { key: 'poor', label: 'Critical', range: '0-49', description: 'Major blockers for ranking and conversion.' },
      ],
    },
    plan: {
      title: 'Priority action plan',
      intro: 'Follow the tailored steps below. Each item is written for both newcomers and technical teams.',
      marketing: 'Botler 360 can implement every recommendation end-to-end and deliver a fast, secure, conversion-ready website.',
      marketingSnippet: 'Botler 360 can build or upgrade your site to apply all these improvements—book a call with us.',
      marketingTitle: 'Fast-track everything with Botler 360',
      marketingActions: [
        'Detailed roadmap covering UX, SEO, security and CRO.',
        'Delivery of a complete website or redesign with the recommended fixes baked in.',
      ],
      severity: {
        high: 'Urgent',
        medium: 'Important',
        info: 'Heads-up',
      },
      steps: {
        performance: {
          title: 'Stabilize performance',
          description: 'The performance score shows noticeable slowdowns. Every second saved boosts revenue.',
          actions: [
            'Improve LCP via asset compression and fewer render-blocking scripts.',
            'Bring total page weight under 1MB and keep network requests under 80.',
          ],
        },
        seo: {
          title: 'Structure on-page SEO',
          description: 'Metadata and sitemaps must align so search engines understand your offer.',
          actions: [
            'Write unique titles/meta descriptions for every key page.',
            'Publish up-to-date sitemap.xml and robots.txt files.',
          ],
        },
        ux: {
          title: 'Clarify UX & navigation',
          description: 'Menus, CTAs and forms must guide every visitor, even non-tech users.',
          actions: [
            'Guarantee a clear nav plus visible CTAs above the fold.',
            'Add a short form that works flawlessly on mobile.',
          ],
        },
        content: {
          title: 'Strengthen content clarity',
          description: 'Hero copy, proof points and FAQs must articulate your value quickly to every persona.',
          actions: [
            'Rewrite the hero and key sections with a concrete, differentiated value proposition.',
            'Add FAQs, customer stories or resources that support each conversion path.',
          ],
        },
        accessibility: {
          title: 'Improve accessibility',
          description: 'Alt text, contrast and keyboard navigation deliver an inclusive, compliant experience.',
          actions: [
            'Provide descriptive alt attributes for every essential media asset.',
            'Audit contrast, focus states and form labels against WCAG/RGAA quick checks.',
          ],
        },
        security: {
          title: 'Harden security signals',
          description: 'Missing headers or weak SSL erode visitor trust and impact rankings.',
          actions: [
            'Check SSL validity and enable auto-renew.',
            'Enable HSTS, X-Frame-Options and Content-Security-Policy.',
          ],
        },
        ai: {
          title: 'Enable AI insights',
          description: 'Some readability metrics are missing. Ensure text exists and rerun the audit for deeper insights.',
          actions: [
            'Double-check that the page contains structured text.',
            'Rerun the audit after publishing content.',
          ],
        },
      },
    },
    report: {
      title: 'Botler 360 audit structure',
      intro:
        'This view adapts to the role you selected. Start with the global score, then dive into the Standard and AI sections depending on your goals.',
      overviewTitle: 'How to read this audit',
      overviewSteps: [
        'Global Score: weighted 0-100 index summarising overall site health.',
        'Standard Score: breakdown of performance, SEO, UX, content and security fundamentals.',
        'AI Score: readiness for AI assistants, RAG workflows, automation and governance.',
      ],
      standardDefinition: 'The Standard score answers "are your web fundamentals production-ready today?"',
      aiDefinition: 'The AI score shows how well your site can feed and secure AI assistants, automation and data workflows.',
      download: 'Download JSON',
      downloadPdf: 'Generate technical report',
      viewAiDetails: 'View AI report',
      hideAiDetails: 'Hide AI report',
      viewStandardDetails: 'View standard report',
      hideStandardDetails: 'Hide standard report',
      viewAiActionPlan: 'AI action plan',
      hideAiActionPlan: 'Hide AI plan',
      viewStandardActionPlan: 'Standard action plan',
      hideStandardActionPlan: 'Hide standard plan',
      pdfAuto: 'Click "Generate technical report" to download the PDF.',
      rawTitle: 'Full JSON output',
      rawHelper: 'Nothing hidden: every KPI stays exportable for BI, CRM or Notion workflows.',
      aiNotice: 'Set OPENAI_API_KEY on the server to enable AI scores.',
      pdfTitle: 'Botler 360 Audit Report',
      pdfUrlLabel: 'URL',
      pdfGlobalScore: 'Global score',
      pdfScoresHeader: 'Category scores',
      pdfKpiHeader: 'Key KPIs',
      pdfRecommendationsHeader: 'Recommendations',
      pdfInsightsHeader: 'What each KPI means',
      pdfImprovementLabel: 'Recommended improvements',
      pdfCta: 'Need a fully built website with all these optimizations handled for you? Contact Botler 360 at www.botler360.com/contact.',
      pdfAiKpiHeader: 'AI KPIs & tone',
      pdfStandardPlanHeader: 'Standard action plan',
      pdfAiPlanHeader: 'AI action plan',
      pdfServicePlanHeader: 'Botler 360 engagement',
      pdfStandardRecommendationsHeader: 'Standard recommendations',
      pdfAiRecommendationsHeader: 'AI recommendations',
      scoreLabels: {
        global: 'Global score',
        standard: 'Standard score',
        ai: 'AI score',
      },
      standardHeading: 'Standard audit',
      standardOverviewHeading: 'Standard overview',
      standardLabels: {
        performance: 'Technical performance',
        seo: 'Technical & on-page SEO',
        ux: 'UX / UI',
        content: 'Content',
        accessibility: 'Accessibility',
        security: 'Traditional security',
      },
      standardDescriptions: {
        performance: 'Loading times, page weight, Core Web Vitals and blocking resources.',
        seo: 'HTML structure, metadata and semantic signals.',
        ux: 'Navigation clarity, CTAs, forms and mobile experience.',
        content: 'Message clarity, readability and editorial coherence.',
        accessibility: 'Standards compliance, alt attributes and keyboard navigation.',
        security: 'HTTPS, SSL hygiene, critical headers and hardening.',
      },
      standardSectionsHeading: 'Standard pillars assessed',
      standardSectionIssuesLabel: 'What we measured',
      standardSectionActionsLabel: 'What’s missing to hit 100%',
      aiHeading: 'AI audit',
      aiOverviewHeading: 'AI overview',
      aiLabels: {
        ai_readiness: 'AI Readiness',
        ai_integration: 'AI Integration',
        ai_optimization: 'AI Optimisation',
        ai_security: 'AI Security',
        ai_content: 'AI-friendly Content',
      },
      aiSectionsHeading: 'AI pillars analysed',
      aiSectionScopeLabel: 'What this pillar covers',
      aiSectionActionsLabel: 'What’s missing to hit 100%',
      aiSectionRisksLabel: 'Risks to monitor',
      finalSummaryHeading: '🎯 Final summary',
      personaRecapLabel: 'Summary tailored to the selected role',
      keyFindingsHeading: 'Key findings',
      keyFindingsEmpty: 'Run an audit to generate key insights.',
      standardKpisHeading: 'Standard KPIs',
      standardKpisDescription:
        'These indicators mirror the Lighthouse runs and runtime capture that reveal your immediate performance posture.',
      aiKpisHeading: 'Priority AI KPIs',
      aiKpisDescription:
        'Readability, clarity and coherence show how LLM-friendly and persuasive the experience is for the persona you picked.',
      standardPlanHeading: 'Standard action plan',
      aiPlanHeading: 'AI action plan',
      standardRecommendationsHeading: 'Standard recommendations',
      aiRecommendationsHeading: 'AI recommendations',
      planEmpty: 'No immediate actions detected for this section.',
    },
    eeat: {
      title: 'E-E-A-T analysis',
      intro: 'We surface this block by default because Google and modern buyers look for Experience, Expertise, Authority and Trust signals before engaging. Strengthening these pillars boosts both SEO and conversion confidence.',
      signalsLabel: 'Signals observed',
      actionsLabel: 'Recommended actions',
      status: {
        strong: 'Strong',
        watch: 'Needs focus',
        weak: 'At risk',
      },
      statusDescriptions: {
        strong: 'Current E-E-A-T signals inspire confidence for visitors and search engines.',
        watch: 'Some E-E-A-T signals are missing or inconsistent.',
        weak: 'Critical E-E-A-T signals are absent, hurting trust and conversions.',
      },
      defaults: {
        strong: 'Keep reinforcing these proof points with fresh customer stories and updated assets.',
        watch: 'Add tangible proof, case studies and reassurance blocks to strengthen this pillar.',
        weak: 'Prioritise corrective work to rebuild credibility quickly.',
      },
      labels: {
        unknown: 'Not captured',
      },
      pillars: {
        experience: {
          label: 'Experience',
          description: 'How effortless and useful the journey feels for real visitors.',
          signals: {
            uxScore: 'UX score: {value}',
            performanceScore: 'Performance: {value}',
            ctaCount: 'CTAs detected: {value}',
            formsCount: 'Active forms: {value}',
          },
          tips: {
            ux: 'Clarify navigation, hero copy and mobile flow with concrete examples.',
            performance: 'Speed up key pages so the journey feels smooth.',
            cta: 'Surface strong CTAs in the hero and within the content blocks.',
            forms: 'Offer a short form or direct contact to capture intent.',
          },
        },
        expertise: {
          label: 'Expertise',
          description: 'Depth of insight, structured knowledge and expert signatures.',
          signals: {
            seoScore: 'SEO score: {value}',
            contentScore: 'Content score: {value}',
            readabilityScore: 'AI readability: {value}',
            metaDescription: 'Meta description present: {value}',
            h1Present: 'H1 tag present: {value}',
          },
          tips: {
            seo: 'Structure titles, meta data and headings around your core topics.',
            content: 'Add case studies, numbers and owned frameworks to prove mastery.',
            readability: 'Segment copy and simplify sentences to improve readability.',
            meta: 'Write a compelling meta description that highlights your value.',
            headings: 'Add a clear H1 plus a consistent H2/H3 outline.',
          },
        },
        authority: {
          label: 'Authority',
          description: 'Proof of popularity, social validation and search coverage.',
          signals: {
            seoScore: 'SEO score: {value}',
            aiIntegration: 'AI pillar - Integration: {value}',
            aiContent: 'AI pillar - Content: {value}',
            robots: 'robots.txt published: {value}',
            sitemap: 'sitemap.xml available: {value}',
          },
          tips: {
            score: 'Showcase references, backlinks and resource hubs that point to you.',
            integration: 'Highlight live integrations (chatbots, CRM, APIs) with adoption proof.',
            content: 'Publish case studies, webinars or downloadable assets to demonstrate leadership.',
            robots: 'Publish or refresh your robots.txt file.',
            sitemap: 'Submit an up-to-date XML sitemap to cover your key pages.',
          },
        },
        trust: {
          label: 'Trust',
          description: 'Security, compliance and transparent communication.',
          signals: {
            securityScore: 'Security score: {value}',
            accessibilityScore: 'Accessibility: {value}',
            https: 'HTTPS active: {value}',
            ssl: 'Valid SSL certificate: {value}',
          },
          tips: {
            security: 'Harden security headers and monitor certificate renewals.',
            accessibility: 'Publish an accessibility commitment and fix detected blockers.',
            https: 'Force HTTPS and clean up mixed-content resources.',
            ssl: 'Install or renew a valid SSL certificate with auto-renew.',
          },
        },
      },
    },
    metricsInsightsTitle: 'Understand every KPI',
    metricsInsightsIntro:
      'Each KPI includes a quick explanation of its impact plus the most effective action to improve it.',
    metricsInsights: [
      {
        key: 'lcp',
        title: 'LCP - Largest Contentful Paint',
        effect: 'Shows how fast the main hero block renders. Faster LCP = better perceived quality.',
        improvement: 'Compress hero images, lazy-load non critical sections and target <2.5 seconds.',
      },
      {
        key: 'cls',
        title: 'CLS - Cumulative Layout Shift',
        effect: 'Measures visual stability. Layout shifts create frustration and accidental clicks.',
        improvement: 'Reserve fixed space for images/iframes and pre-load fonts to avoid jumps.',
      },
      {
        key: 'tbt',
        title: 'TBT - Total Blocking Time',
        effect: 'Represents the time the UI stays blocked by long JavaScript tasks.',
        improvement: 'Split bundles, defer third-party widgets and audit heavy scripts.',
      },
      {
        key: 'pageSize',
        title: 'Total page weight',
        effect: 'Heavy assets slow down every network, especially mobile connections.',
        improvement: 'Enable compression, trim unused CSS/JS and optimize imagery.',
      },
      {
        key: 'http',
        title: 'HTTP requests',
        effect: 'Too many small files create latency. Each request adds overhead.',
        improvement: 'Bundle assets, inline critical CSS and reuse sprites/SVG icons.',
      },
      {
        key: 'robots',
        title: 'robots.txt',
        effect: 'Acts as a crawl roadmap. Without it, search engines can miss or over-crawl sections.',
        improvement: 'Publish a clear robots.txt to highlight key paths and block sensitive ones.',
      },
      {
        key: 'sitemap',
        title: 'sitemap.xml',
        effect: 'Helps search engines discover all your important URLs faster.',
        improvement: 'Generate and submit a sitemap whenever you add or remove key pages.',
      },
      {
        key: 'cta',
        title: 'Call-to-actions',
        effect: 'CTAs drive conversions. Too few or hidden CTAs leave visitors undecided.',
        improvement: 'Place strong CTAs in the hero, mid-page and footer with clear verbs.',
      },
      {
        key: 'forms',
        title: 'Forms',
        effect: 'Forms capture leads. Without them, prospects cannot share intent easily.',
        improvement: 'Add a short contact or quote form and keep fields minimal.',
      },
    ],
    aiMetricsInsights: [
      {
        key: 'readability',
        title: 'Content readability',
        effect: 'Shows how effortless it is for your target persona to consume the copy. Low scores hint at dense or jargon-heavy text.',
        improvement: 'Break text into shorter paragraphs, add descriptive headings and simplify wording without losing authority.',
      },
      {
        key: 'clarity',
        title: 'Message clarity',
        effect: 'Evaluates whether your value proposition and proof points are obvious within a few seconds.',
        improvement: 'State your primary offer in the hero, support it with social proof and keep CTAs outcome-focused.',
      },
      {
        key: 'coherence',
        title: 'Editorial coherence',
        effect: 'Detects tonal shifts or contradictions that can confuse visitors and AI assistants alike.',
        improvement: 'Align calls-to-action, tone and benefits across the page so every block pushes toward the same promise.',
      },
    ],
    methodology: {
      title: 'How does it work?',
      steps: [
        {
          title: 'Behind-the-scenes scan',
          description: 'We load your page quietly to capture messaging, visuals, and business signals.',
        },
        {
          title: 'Two perspectives',
          description: 'Botler audits both mobile and desktop so you see what visitors really experience.',
        },
        {
          title: 'Botler AI takeaways',
          description: 'Our AI converts raw metrics into marketing insights and next steps you can act on instantly.',
        },
      ],
    },
    contactCta: {
      title: 'Need help fixing the blockers?',
      button: 'Talk to Botler',
    },
  },
};

const API_ENDPOINT = import.meta.env.VITE_AUDIT_API_URL || '/api/audit';

const formatScore = (value) => (typeof value === 'number' ? `${value}%` : '--');
const formatNumber = (value, suffix = '') =>
  typeof value === 'number' && Number.isFinite(value) ? `${value}${suffix}` : '--';
const formatSeconds = (value) =>
  typeof value === 'number' && Number.isFinite(value) ? `${value.toFixed(2)} s` : '--';

const SCORE_BAND_LEVELS = [
  { key: 'excellent', min: 90 },
  { key: 'good', min: 80 },
  { key: 'average', min: 65 },
  { key: 'warning', min: 50 },
  { key: 'poor', min: 0 },
];

const SCORE_BAND_COLORS = {
  excellent: '#16a34a',
  good: '#84cc16',
  average: '#facc15',
  warning: '#f97316',
  poor: '#ef4444',
  info: '#0ea5e9',
  high: '#dc2626',
  medium: '#f97316',
};

const getScoreBandKey = (score) => {
  if (typeof score !== 'number') {
    return null;
  }
  const band = SCORE_BAND_LEVELS.find((entry) => score >= entry.min);
  return band ? band.key : null;
};

const hexToRgb = (hex = '') => {
  const normalized = hex.replace('#', '');
  const bigint = parseInt(normalized, 16);
  return {
    r: (bigint >> 16) & 255,
    g: (bigint >> 8) & 255,
    b: bigint & 255,
  };
};

const averageScores = (values = []) => {
  const numeric = values.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (!numeric.length) {
    return null;
  }
  const total = numeric.reduce((acc, value) => acc + value, 0);
  return Math.round(total / numeric.length);
};

const computeIndicatorValues = (kpis = {}, labelFn = () => '--') => ({
  lcp: formatSeconds(kpis.lcp_s),
  cls: formatNumber(kpis.cls),
  tbt: formatNumber(kpis.tbt_ms, ' ms'),
  pageSize: formatNumber(kpis.page_size_kb, ' kb'),
  http: formatNumber(kpis.http_requests),
  robots: labelFn(kpis.robots_present),
  sitemap: labelFn(kpis.sitemap_present),
  cta: formatNumber(kpis.cta_count),
  forms: formatNumber(kpis.forms_count),
});

const computeAiIndicatorValues = (kpis = {}) => ({
  readability: formatScore(kpis.readability_score),
  clarity: formatScore(kpis.message_clarity_score),
  coherence: formatScore(kpis.message_coherence_score),
});

const deriveSectionRecommendations = (sections = [], limit = 6) => {
  if (!Array.isArray(sections)) {
    return [];
  }
  const items = [];

  sections.forEach((section) => {
    const sectionLabel = section?.label || section?.key || '';
    const actions = Array.isArray(section?.actions) ? section.actions : [];
    actions.forEach((action) => {
      if (!action) {
        return;
      }
      items.push({
        key: `${sectionLabel}-${items.length}`,
        section: sectionLabel,
        text: action,
      });
    });
  });

  const uniqueItems = [];
  const seen = new Set();
  items.forEach((item) => {
    const signature = `${item.section}::${item.text}`;
    if (seen.has(signature)) {
      return;
    }
    seen.add(signature);
    uniqueItems.push(item);
  });

  return uniqueItems.slice(0, limit);
};

const SEVERITY_BADGE_STYLES = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  info: 'bg-blue-100 text-blue-700',
};

const getSeverityBadgeClass = (severity = 'info') => SEVERITY_BADGE_STYLES[severity] || 'bg-slate-100 text-slate-600';

const EEAT_STATUS_STYLES = {
  strong: 'bg-emerald-100 text-emerald-700',
  watch: 'bg-amber-100 text-amber-700',
  weak: 'bg-red-100 text-red-700',
};

const EEAT_STATUS_PRIORITY = {
  weak: 0,
  watch: 1,
  strong: 2,
};

const getEeatStatusBadgeClass = (status = 'watch') => EEAT_STATUS_STYLES[status] || 'bg-slate-100 text-slate-600';

const getEeatStatusKeyFromScore = (score) => {
  if (typeof score !== 'number') {
    return 'watch';
  }
  if (score >= 80) {
    return 'strong';
  }
  if (score >= 60) {
    return 'watch';
  }
  return 'weak';
};

const applyEeatStatusFloor = (current = 'watch', candidate = 'watch') => {
  const currentRank = EEAT_STATUS_PRIORITY[current] ?? EEAT_STATUS_PRIORITY.watch;
  const candidateRank = EEAT_STATUS_PRIORITY[candidate] ?? EEAT_STATUS_PRIORITY.watch;
  return candidateRank < currentRank ? candidate : current;
};

const AI_SECTION_DESCRIPTORS = {
  fr: {
    ai_readiness: [
      'Structure du contenu (balises Hn, sémantique HTML)',
      'Présence des métadonnées utiles aux IA',
      'Lisibilité et cohérence éditoriale pour ingestion LLM',
    ],
    ai_integration: [
      'Cartographie des parcours (CTA, formulaires, CRM)',
      'Prérequis chatbot IA et handover humain',
      'APIs LLM et gouvernance des points de contact',
    ],
    ai_optimization: [
      'Latence IA (TTFB, LCP) et budgets de performance',
      'RAG, fine-tuning et personnalisation',
      'Visibilité SGE, ChatGPT Search et Bing Copilot',
    ],
    ai_security: [
      'Protection contre la prompt injection',
      'Gestion des données sensibles et conformité',
      'Rate limiting, journalisation et politiques d’usage',
    ],
    ai_content: [
      'Contenu structuré et modulable',
      'E-E-A-T et balisage Schema.org',
      'Cohérence éditoriale sans contradictions',
    ],
  },
  en: {
    ai_readiness: [
      'Content structure (Hn headings, semantic HTML)',
      'Metadata coverage for AI ingestion',
      'Readability and editorial coherence for LLMs',
    ],
    ai_integration: [
      'Journey mapping (CTAs, forms, CRM)',
      'Chatbot readiness and human handover',
      'LLM APIs and channel governance',
    ],
    ai_optimization: [
      'AI latency (TTFB, LCP) and performance budgets',
      'RAG, fine-tuning and personalisation',
      'Visibility across SGE, ChatGPT Search, Bing Copilot',
    ],
    ai_security: [
      'Prompt injection safeguards',
      'Sensitive data exposure and compliance',
      'Rate limiting, logging and usage policy',
    ],
    ai_content: [
      'Structured, modular knowledge base',
      'E-E-A-T signals and Schema.org markup',
      'Consistent messaging without contradictions',
    ],
  },
};

const getSeverityFromScore = (score) => {
  if (typeof score !== 'number') {
    return 'info';
  }
  if (score < 60) {
    return 'high';
  }
  if (score < 80) {
    return 'medium';
  }
  return 'low';
};

const buildActionPlan = (report, localizedCopy) => {
  if (!report || !localizedCopy?.plan) {
    return [];
  }

  const planSteps = localizedCopy.plan.steps || {};
  const steps = [];

  const addStepForScore = (key, target = 'standard') => {
    const template = planSteps[key];
    if (!template) {
      return;
    }
    const score = report.scores?.[key];
    const severity = getSeverityFromScore(score);
    if (severity === 'low') {
      return;
    }
    steps.push({
      key,
      title: template.title,
      description: template.description,
      actions: template.actions,
      severity,
      score,
      target,
    });
  };

  const standardKeys = ['performance', 'seo', 'ux', 'content', 'accessibility', 'security'];
  standardKeys.forEach((key) => addStepForScore(key, 'standard'));

  if (planSteps.ai) {
    const aiScore = report.scores?.ai_score;
    const missingAiSignals =
      report.kpis?.readability_score === null ||
      report.kpis?.message_clarity_score === null ||
      report.kpis?.message_coherence_score === null;
    const aiSeverity =
      typeof aiScore === 'number' ? getSeverityFromScore(aiScore) : missingAiSignals ? 'medium' : 'info';

    if (aiSeverity !== 'low') {
      steps.push({
        key: 'ai',
        title: planSteps.ai.title,
        description: planSteps.ai.description,
        actions: planSteps.ai.actions,
        severity: aiSeverity,
        score: aiScore,
        target: 'ai',
      });
    }
  }

  steps.push({
    key: 'botler',
    title: localizedCopy.plan.marketingTitle,
    description: localizedCopy.plan.marketing,
    actions: localizedCopy.plan.marketingActions,
    severity: 'info',
    score: null,
    target: 'service',
  });

  return steps;
};

const deriveEeatInsights = (report, localizedCopy) => {
  const eeatCopy = localizedCopy?.eeat;
  if (!report || !eeatCopy) {
    return [];
  }

  const formatTemplate = (template, value) => (template ? template.replace('{value}', value) : '');
  const boolText = (value) =>
    value === true
      ? localizedCopy.labels.yes
      : value === false
      ? localizedCopy.labels.no
      : eeatCopy.labels?.unknown || '--';
  const pushUnique = (collection, value) => {
    if (!value) {
      return;
    }
    if (!collection.includes(value)) {
      collection.push(value);
    }
  };

  const addPillar = (key, config) => {
    const pillarCopy = eeatCopy.pillars?.[key];
    if (!pillarCopy) {
      return;
    }
    const statusKey = config.statusKey || 'watch';
    const signals = config.signals?.filter(Boolean) || [];
    const actions = config.actions?.filter(Boolean) || [];
    if (!actions.length && eeatCopy.defaults?.[statusKey]) {
      actions.push(eeatCopy.defaults[statusKey]);
    }
    config.statusKey = statusKey;
    config.statusDescription = eeatCopy.statusDescriptions?.[statusKey] || config.statusDescription;
    config.statusLabel = eeatCopy.status?.[statusKey] || statusKey;
    config.description = config.description || pillarCopy.description;
    config.signals = signals;
    config.actions = actions;
    config.label = pillarCopy.label;
    config.key = key;
    result.push(config);
  };

  const result = [];
  const kpis = report.kpis || {};
  const aiSections = Array.isArray(report.ai?.sections) ? report.ai.sections : [];
  const findAiSectionScore = (key) => {
    const section = aiSections.find((entry) => entry?.key === key);
    return typeof section?.score === 'number' ? section.score : null;
  };

  const experienceCopy = eeatCopy.pillars?.experience || {};
  const experienceScore = averageScores([report.scores?.ux, report.scores?.performance]);
  let experienceStatus = getEeatStatusKeyFromScore(experienceScore);
  const experienceSignals = [];
  const experienceActions = [];
  if (typeof report.scores?.ux === 'number') {
    pushUnique(
      experienceSignals,
      formatTemplate(experienceCopy.signals?.uxScore, formatScore(report.scores.ux)),
    );
    if (report.scores.ux < 80 && experienceCopy.tips?.ux) {
      pushUnique(experienceActions, experienceCopy.tips.ux);
      experienceStatus = applyEeatStatusFloor(experienceStatus, 'watch');
    }
  }
  if (typeof report.scores?.performance === 'number') {
    pushUnique(
      experienceSignals,
      formatTemplate(experienceCopy.signals?.performanceScore, formatScore(report.scores.performance)),
    );
    if (report.scores.performance < 75 && experienceCopy.tips?.performance) {
      pushUnique(experienceActions, experienceCopy.tips.performance);
      experienceStatus = applyEeatStatusFloor(experienceStatus, 'watch');
    }
  }
  if (typeof kpis.cta_count === 'number') {
    pushUnique(
      experienceSignals,
      formatTemplate(experienceCopy.signals?.ctaCount, formatNumber(kpis.cta_count)),
    );
    if (kpis.cta_count < 2 && experienceCopy.tips?.cta) {
      pushUnique(experienceActions, experienceCopy.tips.cta);
      experienceStatus = applyEeatStatusFloor(experienceStatus, kpis.cta_count === 0 ? 'weak' : 'watch');
    }
  }
  if (typeof kpis.forms_count === 'number') {
    pushUnique(
      experienceSignals,
      formatTemplate(experienceCopy.signals?.formsCount, formatNumber(kpis.forms_count)),
    );
    if (kpis.forms_count < 1 && experienceCopy.tips?.forms) {
      pushUnique(experienceActions, experienceCopy.tips.forms);
      experienceStatus = applyEeatStatusFloor(experienceStatus, 'weak');
    }
  }
  addPillar('experience', {
    description: experienceCopy.description,
    score: experienceScore,
    statusKey: experienceStatus,
    signals: experienceSignals,
    actions: experienceActions,
  });

  const expertiseCopy = eeatCopy.pillars?.expertise || {};
  const readabilityScore = typeof kpis.readability_score === 'number' ? Math.round(kpis.readability_score) : null;
  const expertiseScore = averageScores([report.scores?.seo, report.scores?.content, readabilityScore]);
  let expertiseStatus = getEeatStatusKeyFromScore(expertiseScore);
  const expertiseSignals = [];
  const expertiseActions = [];
  if (typeof report.scores?.seo === 'number') {
    pushUnique(
      expertiseSignals,
      formatTemplate(expertiseCopy.signals?.seoScore, formatScore(report.scores.seo)),
    );
    if (report.scores.seo < 80 && expertiseCopy.tips?.seo) {
      pushUnique(expertiseActions, expertiseCopy.tips.seo);
      expertiseStatus = applyEeatStatusFloor(expertiseStatus, 'watch');
    }
  }
  if (typeof report.scores?.content === 'number') {
    pushUnique(
      expertiseSignals,
      formatTemplate(expertiseCopy.signals?.contentScore, formatScore(report.scores.content)),
    );
    if (report.scores.content < 80 && expertiseCopy.tips?.content) {
      pushUnique(expertiseActions, expertiseCopy.tips.content);
      expertiseStatus = applyEeatStatusFloor(expertiseStatus, 'watch');
    }
  }
  if (typeof readabilityScore === 'number') {
    pushUnique(
      expertiseSignals,
      formatTemplate(expertiseCopy.signals?.readabilityScore, formatScore(readabilityScore)),
    );
    if (readabilityScore < 70 && expertiseCopy.tips?.readability) {
      pushUnique(expertiseActions, expertiseCopy.tips.readability);
      expertiseStatus = applyEeatStatusFloor(expertiseStatus, readabilityScore < 55 ? 'weak' : 'watch');
    }
  }
  if (typeof kpis.meta_description_present === 'boolean') {
    pushUnique(
      expertiseSignals,
      formatTemplate(
        expertiseCopy.signals?.metaDescription,
        boolText(kpis.meta_description_present),
      ),
    );
    if (!kpis.meta_description_present && expertiseCopy.tips?.meta) {
      pushUnique(expertiseActions, expertiseCopy.tips.meta);
      expertiseStatus = applyEeatStatusFloor(expertiseStatus, 'weak');
    }
  }
  if (typeof kpis.h1_present === 'boolean') {
    pushUnique(
      expertiseSignals,
      formatTemplate(expertiseCopy.signals?.h1Present, boolText(kpis.h1_present)),
    );
    if (!kpis.h1_present && expertiseCopy.tips?.headings) {
      pushUnique(expertiseActions, expertiseCopy.tips.headings);
      expertiseStatus = applyEeatStatusFloor(expertiseStatus, 'weak');
    }
  }
  addPillar('expertise', {
    description: expertiseCopy.description,
    score: expertiseScore,
    statusKey: expertiseStatus,
    signals: expertiseSignals,
    actions: expertiseActions,
  });

  const authorityCopy = eeatCopy.pillars?.authority || {};
  const aiIntegrationScore = findAiSectionScore('ai_integration');
  const aiContentScore = findAiSectionScore('ai_content');
  const authorityScore = averageScores([report.scores?.seo, aiIntegrationScore, aiContentScore]);
  let authorityStatus = getEeatStatusKeyFromScore(authorityScore);
  const authoritySignals = [];
  const authorityActions = [];
  if (typeof report.scores?.seo === 'number') {
    pushUnique(
      authoritySignals,
      formatTemplate(authorityCopy.signals?.seoScore, formatScore(report.scores.seo)),
    );
    if (report.scores.seo < 80 && authorityCopy.tips?.score) {
      pushUnique(authorityActions, authorityCopy.tips.score);
      authorityStatus = applyEeatStatusFloor(authorityStatus, 'watch');
    }
  }
  if (typeof aiIntegrationScore === 'number') {
    pushUnique(
      authoritySignals,
      formatTemplate(authorityCopy.signals?.aiIntegration, formatScore(aiIntegrationScore)),
    );
    if (aiIntegrationScore < 70 && authorityCopy.tips?.integration) {
      pushUnique(authorityActions, authorityCopy.tips.integration);
      authorityStatus = applyEeatStatusFloor(authorityStatus, aiIntegrationScore < 55 ? 'weak' : 'watch');
    }
  }
  if (typeof aiContentScore === 'number') {
    pushUnique(
      authoritySignals,
      formatTemplate(authorityCopy.signals?.aiContent, formatScore(aiContentScore)),
    );
    if (aiContentScore < 70 && authorityCopy.tips?.content) {
      pushUnique(authorityActions, authorityCopy.tips.content);
      authorityStatus = applyEeatStatusFloor(authorityStatus, aiContentScore < 55 ? 'weak' : 'watch');
    }
  }
  if (typeof kpis.robots_present === 'boolean') {
    pushUnique(
      authoritySignals,
      formatTemplate(authorityCopy.signals?.robots, boolText(kpis.robots_present)),
    );
    if (!kpis.robots_present && authorityCopy.tips?.robots) {
      pushUnique(authorityActions, authorityCopy.tips.robots);
      authorityStatus = applyEeatStatusFloor(authorityStatus, 'watch');
    }
  }
  if (typeof kpis.sitemap_present === 'boolean') {
    pushUnique(
      authoritySignals,
      formatTemplate(authorityCopy.signals?.sitemap, boolText(kpis.sitemap_present)),
    );
    if (!kpis.sitemap_present && authorityCopy.tips?.sitemap) {
      pushUnique(authorityActions, authorityCopy.tips.sitemap);
      authorityStatus = applyEeatStatusFloor(authorityStatus, 'watch');
    }
  }
  addPillar('authority', {
    description: authorityCopy.description,
    score: authorityScore,
    statusKey: authorityStatus,
    signals: authoritySignals,
    actions: authorityActions,
  });

  const trustCopy = eeatCopy.pillars?.trust || {};
  const trustScore = averageScores([report.scores?.security, report.scores?.accessibility]);
  let trustStatus = getEeatStatusKeyFromScore(trustScore);
  const trustSignals = [];
  const trustActions = [];
  if (typeof report.scores?.security === 'number') {
    pushUnique(
      trustSignals,
      formatTemplate(trustCopy.signals?.securityScore, formatScore(report.scores.security)),
    );
    if (report.scores.security < 75 && trustCopy.tips?.security) {
      pushUnique(trustActions, trustCopy.tips.security);
      trustStatus = applyEeatStatusFloor(trustStatus, report.scores.security < 60 ? 'weak' : 'watch');
    }
  }
  if (typeof report.scores?.accessibility === 'number') {
    pushUnique(
      trustSignals,
      formatTemplate(trustCopy.signals?.accessibilityScore, formatScore(report.scores.accessibility)),
    );
    if (report.scores.accessibility < 75 && trustCopy.tips?.accessibility) {
      pushUnique(trustActions, trustCopy.tips.accessibility);
      trustStatus = applyEeatStatusFloor(trustStatus, report.scores.accessibility < 60 ? 'weak' : 'watch');
    }
  }
  if (typeof kpis.https_active === 'boolean') {
    pushUnique(trustSignals, formatTemplate(trustCopy.signals?.https, boolText(kpis.https_active)));
    if (!kpis.https_active && trustCopy.tips?.https) {
      pushUnique(trustActions, trustCopy.tips.https);
      trustStatus = applyEeatStatusFloor(trustStatus, 'weak');
    }
  }
  if (typeof kpis.ssl_valid === 'boolean') {
    pushUnique(trustSignals, formatTemplate(trustCopy.signals?.ssl, boolText(kpis.ssl_valid)));
    if (!kpis.ssl_valid && trustCopy.tips?.ssl) {
      pushUnique(trustActions, trustCopy.tips.ssl);
      trustStatus = applyEeatStatusFloor(trustStatus, 'weak');
    }
  }
  addPillar('trust', {
    description: trustCopy.description,
    score: trustScore,
    statusKey: trustStatus,
    signals: trustSignals,
    actions: trustActions,
  });

  return result;
};


const headerLabels = {
  hsts: 'Strict-Transport-Security',
  x_content_type_options: 'X-Content-Type-Options',
  x_frame_options: 'X-Frame-Options',
  content_security_policy: 'Content-Security-Policy',
};

const AuditSiteWeb = () => {
  const { language } = useLanguage();
  const localized = COPY[language] || COPY.fr;
  const roleOptions = localized.form?.roleOptions || {};

  const thresholdItems = localized.thresholds?.items || [];
  const marketingRecommendation = localized.plan?.marketingSnippet || null;

  const [targetUrl, setTargetUrl] = useState('');
  const [leadInfo, setLeadInfo] = useState({ firstName: '', lastName: '', email: '' });
  const [auditDetails, setAuditDetails] = useState({
    role: '',
    businessContext: '',
    objectives: '',
    constraints: '',
  });
  const [statusKey, setStatusKey] = useState('idle');
  const [progress, setProgress] = useState(0);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAiDetails, setShowAiDetails] = useState(false);
  const [showStandardDetails, setShowStandardDetails] = useState(false);
  const [showAiPlan, setShowAiPlan] = useState(false);
  const [showStandardPlan, setShowStandardPlan] = useState(false);

  const progressIntervals = useRef(null);
  const statusTimers = useRef([]);
  const logoDataUrlRef = useRef(null);

  const seo = useMemo(() => getPageMetadata('audit', language), [language]);
  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: language === 'en' ? 'Botler 360 automated website audit' : 'Audit automatique Botler 360',
      serviceType: 'Website performance audit',
      provider: {
        '@type': 'Organization',
        name: 'Botler 360',
        url: 'https://www.botler360.com',
      },
      areaServed: {
        '@type': 'Country',
        name: 'France',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
        description:
          language === 'en'
            ? 'Real-time website audit powered by Lighthouse, Puppeteer and OpenAI.'
            : 'Audit site web temps reel avec Lighthouse, Puppeteer et OpenAI.',
      },
    }),
    [language],
  );

  const localizedStatus = localized.status[statusKey] || localized.status.idle;

  const clearStatusTimers = () => {
    statusTimers.current.forEach((timer) => clearTimeout(timer));
    statusTimers.current = [];
  };

  const clearProgressInterval = () => {
    if (progressIntervals.current) {
      clearInterval(progressIntervals.current);
      progressIntervals.current = null;
    }
  };

  useEffect(
    () => () => {
      clearProgressInterval();
      clearStatusTimers();
    },
    [],
  );

  const getLogoDataUrl = useCallback(async () => {
    if (logoDataUrlRef.current) {
      return logoDataUrlRef.current;
    }
    if (typeof window === 'undefined' || typeof fetch !== 'function') {
      return null;
    }
    try {
      const response = await fetch('/BG.png');
      if (!response.ok) {
        return null;
      }
      const blob = await response.blob();
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('logo-read-error'));
        reader.readAsDataURL(blob);
      });
      logoDataUrlRef.current = dataUrl;
      return dataUrl;
    } catch (fetchError) {
      console.warn('Logo loading failed', fetchError);
      return null;
    }
  }, []);

  const handleLeadChange = (field) => (event) => {
    const { value } = event.target;
    setLeadInfo((prev) => ({ ...prev, [field]: value }));
  };

  const handleAuditDetailChange = (field) => (event) => {
    const { value } = event.target;
    setAuditDetails((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const trimmedLead = {
      firstName: leadInfo.firstName.trim(),
      lastName: leadInfo.lastName.trim(),
      email: leadInfo.email.trim(),
    };

    const trimmedDetails = {
      role: auditDetails.role.trim(),
      businessContext: auditDetails.businessContext.trim(),
      objectives: auditDetails.objectives.trim(),
      constraints: auditDetails.constraints.trim(),
    };

    if (!trimmedLead.firstName || !trimmedLead.lastName || !trimmedLead.email) {
      setError(localized.errors.leadRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedLead.email)) {
      setError(localized.errors.emailInvalid);
      return;
    }

    if (!targetUrl.trim()) {
      setError(localized.errors.urlRequired);
      return;
    }

    if (!trimmedDetails.role) {
      setError(localized.errors.roleRequired);
      return;
    }

    setLoading(true);
    setStatusKey('collecting');
    setProgress(8);

    clearStatusTimers();
    const timer1 = setTimeout(() => setStatusKey('lighthouse'), 2500);
    const timer2 = setTimeout(() => setStatusKey('ai'), 6000);
    statusTimers.current = [timer1, timer2];

    clearProgressInterval();
    progressIntervals.current = setInterval(() => {
      setProgress((prev) => (prev >= 92 ? prev : prev + 4));
    }, 900);

    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: targetUrl.trim(),
          language,
          persona: trimmedDetails,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || localized.errors.generic);
      }

      const data = await response.json();
      setReport(data);
      setShowAiDetails(false);
      setShowStandardDetails(false);
      setShowAiPlan(false);
      setShowStandardPlan(false);
      const pdfBase64 = await generatePdfReport(data, { download: false });
      await submitLeadToSheet(trimmedLead, data, true, trimmedDetails);
      sendReportEmailToUser(trimmedLead, data, pdfBase64);
      queueAuditAutomation(data, true, trimmedDetails);
      setStatusKey('completed');
      setProgress(100);
      clearProgressInterval();
      setTimeout(() => setProgress(0), 800);
    } catch (auditError) {
      setError(auditError.message || localized.errors.generic);
      await submitLeadToSheet(
        {
          firstName: leadInfo.firstName.trim(),
          lastName: leadInfo.lastName.trim(),
          email: leadInfo.email.trim(),
        },
        null,
        false,
        trimmedDetails,
      );
      queueAuditAutomation(null, false, trimmedDetails);
      setStatusKey('failed');
      setProgress(0);
      clearProgressInterval();
    } finally {
      setLoading(false);
      clearStatusTimers();
    }
  };

  const handleDownloadJson = () => {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const hostname = (() => {
      try {
        return new URL(report.url).hostname;
      } catch {
        return 'audit';
      }
    })();
    link.href = href;
    link.download = `botler-audit-${hostname}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(href);
  };

  const generatePdfReport = useCallback(
    async (data, options = {}) => {
      if (!data || typeof window === 'undefined') {
        return '';
      }

      const shouldDownload = options.download !== false;

      try {
        const doc = new jsPDF();
        const brandColor = { r: 9, g: 38, b: 115 };
        const accentColor = { r: 242, g: 174, b: 44 };
        const baseColor = { r: 34, g: 34, b: 34 };
        const margin = 14;
        const usableWidth = 180;
        const lineHeight = 7;
        const pageBottom = 285;

        doc.setFillColor(brandColor.r, brandColor.g, brandColor.b);
        doc.rect(0, 0, 210, 32, 'F');

        const logoDataUrl = await getLogoDataUrl();
        if (logoDataUrl) {
          doc.addImage(logoDataUrl, 'PNG', 170, 6, 26, 26);
        }

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(18);
        doc.text('Botler(TM) Audit', margin, 18);

        let cursorY = 42;
        doc.setTextColor(brandColor.r, brandColor.g, brandColor.b);
        doc.setFontSize(16);
        doc.text(localized.report.pdfTitle, margin, cursorY);
        cursorY += 8;

        const ensureSpace = (lines = 1) => {
          if (cursorY + lineHeight * lines > pageBottom) {
            doc.addPage();
            cursorY = 20;
            doc.setTextColor(baseColor.r, baseColor.g, baseColor.b);
            doc.setFontSize(11);
          }
        };

        const addText = (text, fontSize = 11, color = baseColor) => {
          doc.setTextColor(color.r, color.g, color.b);
          doc.setFontSize(fontSize);
          const segments = doc.splitTextToSize(text, usableWidth);
          segments.forEach((segment) => {
            ensureSpace();
            doc.text(segment, margin, cursorY);
            cursorY += lineHeight;
          });
          doc.setTextColor(baseColor.r, baseColor.g, baseColor.b);
          doc.setFontSize(11);
        };

        const addSectionTitle = (title) => {
          doc.setTextColor(brandColor.r, brandColor.g, brandColor.b);
          doc.setFontSize(13);
          ensureSpace();
          doc.text(title, margin, cursorY);
          cursorY += lineHeight + 1;
          doc.setTextColor(baseColor.r, baseColor.g, baseColor.b);
          doc.setFontSize(11);
        };

        const bandColorFromKey = (key) => {
          const hex = SCORE_BAND_COLORS[key] || SCORE_BAND_COLORS.info;
          return hexToRgb(hex);
        };

        const drawScoreBar = (label, score) => {
          const width = 100;
          const height = 6;
          ensureSpace(2);
          doc.setFillColor(230, 230, 230);
          doc.rect(margin, cursorY, width, height, 'F');
          if (typeof score === 'number') {
            const bandKey = getScoreBandKey(score);
            const color = bandColorFromKey(bandKey);
            const fillWidth = Math.max(0, Math.min(width, (score / 100) * width));
            doc.setFillColor(color.r, color.g, color.b);
            doc.rect(margin, cursorY, fillWidth, height, 'F');
          }
          doc.setTextColor(baseColor.r, baseColor.g, baseColor.b);
          doc.text(`${label}: ${typeof score === 'number' ? `${score}%` : '--'}`, margin + width + 6, cursorY + 5);
          cursorY += height + 4;
        };

        const boolLabel = (value) => (value ? localized.labels.yes : localized.labels.no);
        const percent = (value) => (typeof value === 'number' ? `${value}%` : '--');
        const indicatorValues = computeIndicatorValues(data.kpis, boolLabel);
        const aiIndicatorValues = computeAiIndicatorValues(data.kpis);
        const standardInsights = Array.isArray(localized.metricsInsights)
          ? localized.metricsInsights
          : [];
        const aiInsights = Array.isArray(localized.aiMetricsInsights)
          ? localized.aiMetricsInsights
          : [];
        const thresholdItemsPdf = localized.thresholds?.items || [];
        const actionPlanEntries = buildActionPlan(data, localized);
        const standardPlanEntries = actionPlanEntries.filter((entry) => entry.target === 'standard');
        const aiPlanEntries = actionPlanEntries.filter((entry) => entry.target === 'ai');
        const servicePlanEntries = actionPlanEntries.filter((entry) => entry.target === 'service');
        const marketingRec = localized.plan?.marketingSnippet;
        const aiRecommendationsList = [...(data.recommendations || [])];
        if (marketingRec && !aiRecommendationsList.includes(marketingRec)) {
          aiRecommendationsList.push(marketingRec);
        }
        const standardRecommendations = deriveSectionRecommendations(data.standard?.sections, 8);
        const eeatInsights = deriveEeatInsights(data, localized);

        addText(`${localized.report.pdfUrlLabel}: ${data.url}`);
        addText(`${localized.report.pdfGlobalScore}: ${percent(data.scores?.global_score)}`, 12, accentColor);

        if (thresholdItemsPdf.length > 0) {
          addSectionTitle(localized.thresholds.title);
          addText(localized.thresholds.description, 10);
          thresholdItemsPdf.forEach((band) => {
            ensureSpace(2);
            const color = bandColorFromKey(band.key);
            doc.setFillColor(color.r, color.g, color.b);
            doc.rect(margin, cursorY, 60, 6, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(10);
            doc.text(`${band.label} (${band.range})`, margin + 2, cursorY + 4);
            cursorY += 8;
            addText(band.description, 10);
          });
        }

        if (eeatInsights.length > 0) {
          addSectionTitle(localized.eeat.title);
          if (localized.eeat.intro) {
            addText(localized.eeat.intro, 10);
          }
          eeatInsights.forEach((pillar, index) => {
            addText(
              `${index + 1}. ${pillar.label} • ${pillar.statusLabel} • ${percent(pillar.score)}`,
              11,
              accentColor,
            );
            if (pillar.statusDescription) {
              addText(pillar.statusDescription, 10);
            }
            if (pillar.signals.length > 0) {
              addText(`${localized.eeat.signalsLabel}:`, 10);
              pillar.signals.forEach((signal) => addText(`• ${signal}`, 10));
            }
            if (pillar.actions.length > 0) {
              addText(`${localized.eeat.actionsLabel}:`, 10);
              pillar.actions.forEach((action) => addText(`• ${action}`, 10));
            }
            cursorY += 1;
          });
        }

        addSectionTitle(localized.report.pdfScoresHeader);
        const standardScoreKeys = ['performance', 'seo', 'ux', 'content', 'accessibility', 'security'];
        standardScoreKeys.forEach((key) => {
          const label =
            localized.report?.standardLabels?.[key] ||
            localized.sections?.[key]?.title ||
            key;
          drawScoreBar(label, data.scores?.[key]);
        });

        addSectionTitle(localized.report.pdfKpiHeader);
        const kpis = data.kpis || {};
        [
          `${localized.labels.lcp}: ${formatSeconds(kpis.lcp_s)}`,
          `${localized.labels.cls}: ${formatNumber(kpis.cls)}`,
          `${localized.labels.tbt}: ${formatNumber(kpis.tbt_ms, ' ms')}`,
          `${localized.labels.pageSize}: ${formatNumber(kpis.page_size_kb, ' kb')}`,
          `${localized.labels.requests}: ${formatNumber(kpis.http_requests)}`,
          `${localized.labels.meta}: ${
            kpis.meta_description_present
              ? `${localized.labels.yes} (${kpis.meta_description_length} ch.)`
              : localized.labels.no
          }`,
          `${localized.labels.robots}: ${boolLabel(kpis.robots_present)}`,
          `${localized.labels.sitemap}: ${boolLabel(kpis.sitemap_present)}`,
          `${localized.labels.https}: ${boolLabel(kpis.https_active)}`,
          `${localized.labels.ssl}: ${boolLabel(kpis.ssl_valid)}`,
          `${localized.labels.cta}: ${formatNumber(kpis.cta_count)}`,
          `${localized.labels.forms}: ${formatNumber(kpis.forms_count)}`,
        ].forEach((entry) => addText(entry));

        if (aiInsights.length > 0) {
          addSectionTitle(localized.report.pdfAiKpiHeader);
          aiInsights.forEach((insight) => {
            addText(`${insight.title} • ${aiIndicatorValues[insight.key] ?? '--'}`, 11, accentColor);
            addText(insight.effect, 10);
            addText(`${localized.report.pdfImprovementLabel}: ${insight.improvement}`, 10);
            cursorY += 1;
          });
        }

        if (aiPlanEntries.length > 0) {
          addSectionTitle(localized.report.pdfAiPlanHeader);
          aiPlanEntries.forEach((item, index) => {
            const severityLabel = localized.plan.severity?.[item.severity] || item.severity;
            const color = bandColorFromKey(item.severity);
            addText(`${index + 1}. ${severityLabel} • ${item.title}`, 11, color);
            addText(item.description, 10);
            item.actions.forEach((action) => addText(`• ${action}`, 10));
            cursorY += 1;
          });
        }

        if (standardInsights.length > 0) {
          addSectionTitle(localized.report.pdfInsightsHeader);
          standardInsights.forEach((insight) => {
            addText(`${insight.title} • ${indicatorValues[insight.key] ?? '--'}`, 11, accentColor);
            addText(insight.effect, 10);
            addText(`${localized.report.pdfImprovementLabel}: ${insight.improvement}`, 10);
            cursorY += 1;
          });
        }

        if (standardPlanEntries.length > 0) {
          addSectionTitle(localized.report.pdfStandardPlanHeader);
          addText(localized.plan.intro, 10);
          standardPlanEntries.forEach((item, index) => {
            const severityLabel = localized.plan.severity?.[item.severity] || item.severity;
            const color = bandColorFromKey(item.severity);
            addText(`${index + 1}. ${severityLabel} • ${item.title}`, 11, color);
            addText(item.description, 10);
            item.actions.forEach((action) => addText(`• ${action}`, 10));
            cursorY += 1;
          });
        }

        if (servicePlanEntries.length > 0) {
          addSectionTitle(localized.report.pdfServicePlanHeader);
          servicePlanEntries.forEach((item, index) => {
            const severityLabel = localized.plan.severity?.[item.severity] || item.severity;
            const color = bandColorFromKey(item.severity);
            addText(`${index + 1}. ${severityLabel} • ${item.title}`, 11, color);
            addText(item.description, 10);
            item.actions.forEach((action) => addText(`• ${action}`, 10));
            cursorY += 1;
          });
        }

        if (aiRecommendationsList.length > 0) {
          addSectionTitle(localized.report.pdfAiRecommendationsHeader);
          aiRecommendationsList.forEach((rec, index) => addText(`${index + 1}. ${rec}`));
        }

        if (standardRecommendations.length > 0) {
          addSectionTitle(localized.report.pdfStandardRecommendationsHeader);
          standardRecommendations.forEach((rec, index) => {
            const prefix = rec.section ? `${rec.section} • ` : '';
            addText(`${index + 1}. ${prefix}${rec.text}`);
          });
        }

        addSectionTitle('Botler 360');
        addText(localized.report.pdfCta, 11, accentColor);

        const hostname = (() => {
          try {
            return new URL(data.url).hostname;
          } catch {
            return 'audit';
          }
        })();

        const dataUri = doc.output('datauristring');
        const base64 = dataUri.split(',')[1] || '';

        if (shouldDownload) {
          doc.save(`botler-audit-${hostname}.pdf`);
        }

        return base64;
      } catch (error) {
        console.error('PDF generation failed:', error);
        return '';
      }
    },
    [getLogoDataUrl, localized],
  );

  const submitLeadToSheet = useCallback(
    async (lead, auditData, hasReport, personaDetails = {}) => {
      if (!lead?.firstName || !lead?.lastName || !lead?.email) {
        return;
      }
      const now = new Date();
      const payload = {
        nom: lead.lastName,
        prenom: lead.firstName,
        email: lead.email,
        telephone: '',
        entreprise: '',
        secteur: '',
        typeProjet: 'Audit site web',
        message: auditData
          ? `Audit automatique Botler 360 pour ${auditData.url || 'URL inconnue'} le ${now.toLocaleString()}`
          : `Audit automatique Botler 360 non abouti le ${now.toLocaleString()}`,
        objectifsSite: [],
        objectifsSiteAutre: '',
        publicCible: [],
        publicCibleAutre: '',
        fonctionnalites: [],
        fonctionnalitesAutre: '',
        refsUrls: auditData?.url || '',
        aEviter: '',
        folderName: '',
        gcsFolderPrefix: '',
        uploadedFilesCount: 0,
        rapport: hasReport ? 'true' : 'false',
        langue: language,
        source: 'audit-site-web',
        audit_score: auditData?.scores?.global_score ?? '',
        role: personaDetails.role || '',
        contexteMetier: personaDetails.businessContext || '',
        objectifsAudit: personaDetails.objectives || '',
        contraintesAudit: personaDetails.constraints || '',
      };
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } catch (sheetError) {
        console.warn('Sheet logging failed', sheetError);
      }
    },
    [language],
  );

  const queueAuditAutomation = useCallback(
    (reportData, hasReport, personaDetails = {}) => {
      if (!leadInfo.email) {
        return;
      }
      const payload = {
        source: 'audit',
        lead: {
          clientName: reportData?.url || targetUrl || leadInfo.email,
          firstName: leadInfo.firstName || '',
          lastName: leadInfo.lastName || '',
          email: leadInfo.email,
          language,
        },
        form: {
          auditUrl: targetUrl,
          language,
          hasReport,
          report: hasReport ? reportData : null,
          submittedAt: new Date().toISOString(),
          persona: personaDetails,
        },
        uploads: [],
      };
      sendIntakeLead(payload);
    },
    [language, leadInfo, targetUrl],
  );

  const sendReportEmailToUser = useCallback(
    (lead, data, pdfBase64) => {
      if (!lead?.email || !pdfBase64) {
        return;
      }
      const scoreLabel =
        language === 'en'
          ? `Global score: ${formatScore(data.scores?.global_score)}`
          : `Score global : ${formatScore(data.scores?.global_score)}`;
      triggerEmailDelivery({
        recipient: lead.email,
        firstName: lead.firstName,
        language,
        pdfBase64,
        summary: scoreLabel,
      });
    },
    [language],
  );

  const kpis = report?.kpis || {};
  const standardSections = Array.isArray(report?.standard?.sections) ? report.standard.sections : [];
  const aiSections = Array.isArray(report?.ai?.sections) ? report.ai.sections : [];
  const standardOverview = report?.standard?.overview || '';
  const aiOverview = report?.ai?.overview || '';
  const keyFindings = Array.isArray(report?.ai?.keyFindings) ? report.ai.keyFindings : [];
  const finalSummary = report?.finalSummary || '';
  const showFinalSummary = Boolean(finalSummary) || keyFindings.length > 0;

  const standardScoreValue = useMemo(() => {
    const direct = report?.scores?.standard_score;
    if (typeof direct === 'number' && Number.isFinite(direct)) {
      return Math.round(direct);
    }
    const fallbackMetrics = ['performance', 'seo', 'ux', 'content', 'accessibility', 'security']
      .map((key) => report?.scores?.[key])
      .filter((value) => typeof value === 'number' && Number.isFinite(value));
    return averageScores(fallbackMetrics);
  }, [report]);

  const aiScoreValue = useMemo(() => {
    const direct = report?.scores?.ai_score;
    if (typeof direct === 'number' && Number.isFinite(direct)) {
      return Math.round(direct);
    }
    const sectionValues = aiSections
      .map((section) => (typeof section?.score === 'number' ? section.score : null))
      .filter((value) => typeof value === 'number' && Number.isFinite(value));
    if (sectionValues.length) {
      return averageScores(sectionValues);
    }
    const aiKpiValues = [
      report?.kpis?.readability_score,
      report?.kpis?.message_clarity_score,
      report?.kpis?.message_coherence_score,
    ].filter((value) => typeof value === 'number' && Number.isFinite(value));
    return averageScores(aiKpiValues);
  }, [report, aiSections]);

  const globalScoreValue = useMemo(() => {
    const direct = report?.scores?.global_score;
    if (typeof direct === 'number' && Number.isFinite(direct)) {
      return Math.round(direct);
    }
    return averageScores([standardScoreValue, aiScoreValue]);
  }, [report, standardScoreValue, aiScoreValue]);

  const boolLabel = useCallback(
    (value) => (value ? localized.labels.yes : localized.labels.no),
    [localized.labels.no, localized.labels.yes],
  );

  const indicatorValues = useMemo(() => computeIndicatorValues(kpis, boolLabel), [kpis, boolLabel]);
  const aiIndicatorValues = useMemo(() => computeAiIndicatorValues(kpis), [kpis]);

  const standardMetricCards = useMemo(() => {
    const insights = Array.isArray(localized.metricsInsights) ? localized.metricsInsights : [];
    return insights.map((insight) => ({
      key: insight.key,
      title: insight.title,
      value: indicatorValues[insight.key] ?? '--',
      effect: insight.effect,
      improvement: insight.improvement,
    }));
  }, [indicatorValues, localized.metricsInsights]);

  const aiMetricCards = useMemo(() => {
    const insights = Array.isArray(localized.aiMetricsInsights)
      ? localized.aiMetricsInsights
      : [];
    return insights.map((insight) => ({
      key: insight.key,
      title: insight.title,
      value: aiIndicatorValues[insight.key] ?? '--',
      effect: insight.effect,
      improvement: insight.improvement,
    }));
  }, [aiIndicatorValues, localized.aiMetricsInsights]);

  const actionPlanEntries = useMemo(
    () => (report ? buildActionPlan(report, localized) : []),
    [report, localized],
  );

  const standardActionPlanEntries = actionPlanEntries.filter((entry) => entry.target === 'standard');
  const aiActionPlanEntries = actionPlanEntries.filter((entry) => entry.target === 'ai');
  const serviceActionEntries = actionPlanEntries.filter((entry) => entry.target === 'service');

  const headlineScores = report
    ? [
        { key: 'global', label: localized.report.scoreLabels.global, value: globalScoreValue },
        { key: 'ai', label: localized.report.scoreLabels.ai, value: aiScoreValue },
        { key: 'standard', label: localized.report.scoreLabels.standard, value: standardScoreValue },
      ]
    : [];

  const standardScoreCards = report
    ? [
        { key: 'performance', label: localized.report.standardLabels.performance, value: report.scores?.performance },
        { key: 'seo', label: localized.report.standardLabels.seo, value: report.scores?.seo },
        { key: 'ux', label: localized.report.standardLabels.ux, value: report.scores?.ux },
        { key: 'content', label: localized.report.standardLabels.content, value: report.scores?.content },
        { key: 'accessibility', label: localized.report.standardLabels.accessibility, value: report.scores?.accessibility },
        { key: 'security', label: localized.report.standardLabels.security, value: report.scores?.security },
      ]
    : [];

  const aiScoreCards = aiSections.map((section) => ({
    key: section.key,
    label: section.label || localized.report.aiLabels?.[section.key] || section.key,
    score: section.score,
    summary: section.summary,
    actions: Array.isArray(section.actions) ? section.actions : [],
    risks: Array.isArray(section.risks) ? section.risks : [],
  }));

  const standardRecommendations = useMemo(
    () => deriveSectionRecommendations(standardSections, 8),
    [standardSections],
  );

  const aiRecommendationsList = useMemo(() => {
    if (!report) {
      return [];
    }
    const entries = [...(report.recommendations || [])];
    if (marketingRecommendation && !entries.includes(marketingRecommendation)) {
      entries.push(marketingRecommendation);
    }
    return entries;
  }, [report, marketingRecommendation]);

  const eeatInsights = useMemo(() => deriveEeatInsights(report, localized), [report, localized]);

  const hasStandardPlan =
    standardActionPlanEntries.length > 0 || standardRecommendations.length > 0;
  const hasAiPlan =
    aiActionPlanEntries.length > 0 ||
    serviceActionEntries.length > 0 ||
    aiRecommendationsList.length > 0;

  const personaCode = report?.persona?.role || auditDetails.role;
  const personaLabel = personaCode && roleOptions[personaCode] ? roleOptions[personaCode] : personaCode;

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-amber-50">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={buildCanonicalUrl(seo.canonicalPath)} />
      </Helmet>
      <JsonLd data={jsonLd} />

      <section className="pt-16 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.2fr_1fr] gap-10 items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              {localized.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold leading-tight text-slate-900">
              {localized.hero.title}
            </h1>
            <p className="mt-3 text-2xl font-semibold text-blue-700">{localized.hero.highlight}</p>
            <p className="mt-6 text-lg text-slate-600">{localized.hero.description}</p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {localized.highlights.map((item) => (
                <div key={item.title} className="rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-sm">
                  <p className="text-sm font-semibold text-blue-900">{item.title}</p>
                  <p className="text-sm text-slate-600 mt-2">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

              <Card className="backdrop-blur bg-white/90 shadow-xl border-blue-100">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-900">Botler Audit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                        {localized.form.firstNameLabel}
                        <Input
                          value={leadInfo.firstName}
                          onChange={handleLeadChange('firstName')}
                          placeholder={localized.form.firstNamePlaceholder}
                          disabled={loading}
                          className="h-11 text-base"
                        />
                      </label>
                      <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                        {localized.form.lastNameLabel}
                        <Input
                          value={leadInfo.lastName}
                          onChange={handleLeadChange('lastName')}
                          placeholder={localized.form.lastNamePlaceholder}
                          disabled={loading}
                          className="h-11 text-base"
                        />
                      </label>
                    </div>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.emailLabel}
                      <Input
                        type="email"
                        value={leadInfo.email}
                        onChange={handleLeadChange('email')}
                        placeholder={localized.form.emailPlaceholder}
                        disabled={loading}
                        className="h-11 text-base"
                      />
                      <span className="text-xs text-slate-500">{localized.form.contactHelper}</span>
                    </label>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.roleLabel}
                      <select
                        value={auditDetails.role}
                        onChange={handleAuditDetailChange('role')}
                        disabled={loading}
                        className="h-11 rounded-md border border-slate-300 bg-white px-3 text-base text-slate-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">{localized.form.rolePlaceholder}</option>
                        {Object.entries(roleOptions).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <span className="text-xs text-slate-500">{localized.form.roleHelper}</span>
                    </label>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.businessLabel}
                      <Textarea
                        value={auditDetails.businessContext}
                        onChange={handleAuditDetailChange('businessContext')}
                        placeholder={localized.form.businessPlaceholder}
                        disabled={loading}
                        className="min-h-[96px] text-base"
                      />
                    </label>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.objectivesLabel}
                      <Textarea
                        value={auditDetails.objectives}
                        onChange={handleAuditDetailChange('objectives')}
                        placeholder={localized.form.objectivesPlaceholder}
                        disabled={loading}
                        className="min-h-[96px] text-base"
                      />
                    </label>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.constraintsLabel}
                      <Textarea
                        value={auditDetails.constraints}
                        onChange={handleAuditDetailChange('constraints')}
                        placeholder={localized.form.constraintsPlaceholder}
                        disabled={loading}
                        className="min-h-[80px] text-base"
                      />
                    </label>
                    <label className="text-sm font-medium text-slate-700 flex flex-col gap-2">
                      {localized.form.label}
                      <Input
                        value={targetUrl}
                        onChange={(event) => setTargetUrl(event.target.value)}
                    placeholder={localized.form.placeholder}
                    disabled={loading}
                    className="h-12 text-base"
                  />
                </label>
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-12 text-base font-semibold bg-blue-700 hover:bg-blue-800"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {localized.form.button}
                    </span>
                  ) : (
                    localized.form.button
                  )}
                </Button>
              </form>

              {progress > 0 && (
                <div className="space-y-2">
                  <Progress value={progress} className="h-2" />
                  <p className="text-sm text-slate-600">{localizedStatus}</p>
                </div>
              )}

              {!progress && (
                <p className="text-sm text-slate-500">{localizedStatus || localized.form.helper}</p>
              )}

              {error && (
                <Alert variant="destructive" className="border-red-200 bg-red-50">
                  <AlertTitle>{localized.errors.generic}</AlertTitle>
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <p className="text-xs text-slate-500">{localized.form.helper}</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {localized.methodology.steps.map((step) => (
            <Card key={step.title} className="bg-white/80 border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg text-slate-900">{step.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">{step.description}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {report && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="bg-white rounded-3xl shadow-xl border border-blue-100 p-8 space-y-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-2xl space-y-3">
                  <p className="text-sm uppercase tracking-[0.4em] text-blue-700">
                    {localized.report.title}
                  </p>
                  <h2 className="text-4xl font-bold text-slate-900">
                    {formatScore(globalScoreValue)}
                  </h2>
                  <p className="text-slate-600">{localized.report.intro}</p>
                  {localized.report.overviewSteps?.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {localized.report.overviewTitle && (
                        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                          {localized.report.overviewTitle}
                        </p>
                      )}
                      <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700">
                        {localized.report.overviewSteps.map((step, index) => (
                          <li key={`report-overview-${index}`}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {personaLabel && (
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                      {localized.report.personaRecapLabel}: {personaLabel}
                    </p>
                  )}
                </div>
                <div className="grid sm:grid-cols-3 gap-4 w-full lg:w-auto">
                  {headlineScores.map((score) => (
                    <div
                      key={score.key}
                      className="rounded-2xl border border-slate-200 bg-white/90 px-5 py-4 text-center shadow-sm"
                    >
                      <p className="text-xs uppercase tracking-widest text-blue-600">{score.label}</p>
                      <p className="text-2xl font-semibold text-blue-900 mt-2">{formatScore(score.value)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
                  <Button
                    onClick={() => setShowAiDetails((prev) => !prev)}
                    className="w-full sm:w-auto"
                    disabled={!report}
                  >
                    {showAiDetails
                      ? localized.report.hideAiDetails
                      : localized.report.viewAiDetails}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowAiPlan((prev) => !prev)}
                    className="w-full sm:w-auto"
                    disabled={!hasAiPlan}
                  >
                    {showAiPlan
                      ? localized.report.hideAiActionPlan
                      : localized.report.viewAiActionPlan}
                  </Button>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-start">
                  <Button
                    onClick={() => setShowStandardDetails((prev) => !prev)}
                    className="w-full sm:w-auto"
                    disabled={!report}
                  >
                    {showStandardDetails
                      ? localized.report.hideStandardDetails
                      : localized.report.viewStandardDetails}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowStandardPlan((prev) => !prev)}
                    className="w-full sm:w-auto"
                    disabled={!hasStandardPlan}
                  >
                    {showStandardPlan
                      ? localized.report.hideStandardActionPlan
                      : localized.report.viewStandardActionPlan}
                  </Button>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (report) {
                      generatePdfReport(report);
                    }
                  }}
                  className="w-full sm:w-auto"
                  disabled={!report}
                >
                  <FileDown className="w-4 h-4" />
                  {localized.report.downloadPdf}
                </Button>
              </div>
              <p className="text-xs text-slate-500">{localized.report.pdfAuto}</p>
            </div>

            {eeatInsights.length > 0 && (
              <Card className="bg-white border-blue-100 shadow-sm">
                <CardHeader className="space-y-2">
                  <CardTitle className="text-xl text-slate-900">{localized.eeat.title}</CardTitle>
                  {localized.eeat.intro && (
                    <p className="text-sm text-slate-600">{localized.eeat.intro}</p>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {eeatInsights.map((pillar) => (
                      <div
                        key={`eeat-${pillar.key}`}
                        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-3 shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-slate-900">{pillar.label}</p>
                            {pillar.description && (
                              <p className="text-xs text-slate-500">{pillar.description}</p>
                            )}
                          </div>
                          <span
                            className={`text-xs font-semibold uppercase tracking-wide rounded-full px-3 py-1 ${getEeatStatusBadgeClass(
                              pillar.statusKey,
                            )}`}
                          >
                            {pillar.statusLabel}
                          </span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900">{formatScore(pillar.score)}</p>
                        {pillar.statusDescription && (
                          <p className="text-xs text-slate-600">{pillar.statusDescription}</p>
                        )}
                        {pillar.signals.length > 0 && (
                          <div className="space-y-1">
                            <p className="text-xs uppercase tracking-wide font-semibold text-slate-600">
                              {localized.eeat.signalsLabel}
                            </p>
                            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                              {pillar.signals.map((signal, index) => (
                                <li key={`eeat-${pillar.key}-signal-${index}`}>{signal}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {pillar.actions.length > 0 && (
                          <div className="space-y-1">
                            <p className="text-xs uppercase tracking-wide font-semibold text-blue-700">
                              {localized.eeat.actionsLabel}
                            </p>
                            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                              {pillar.actions.map((action, index) => (
                                <li key={`eeat-${pillar.key}-action-${index}`}>{action}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {showAiDetails && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{localized.report.aiHeading}</h3>
                  {localized.report.aiDefinition && (
                    <p className="mt-1 text-sm font-semibold text-blue-700">
                      {localized.report.aiDefinition}
                    </p>
                  )}
                  {aiOverview && <p className="mt-2 text-slate-600">{aiOverview}</p>}
                </div>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {aiScoreCards.map((section) => (
                    <div key={`${section.key}-summary`} className="rounded-2xl border border-blue-100 bg-white px-5 py-4 shadow-sm">
                      <p className="text-sm font-semibold text-blue-800">{section.label}</p>
                      <p className="text-3xl font-bold text-blue-900 mt-3">{formatScore(section.score)}</p>
                      {section.summary && (
                        <p className="text-sm text-slate-600 mt-3">{section.summary}</p>
                      )}
                    </div>
                  ))}
                </div>
                {aiMetricCards.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-slate-900">
                      {localized.report.aiKpisHeading}
                    </h4>
                    <p className="text-sm text-slate-600">{localized.report.aiKpisDescription}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {aiMetricCards.map((metric) => (
                        <div
                          key={`ai-metric-${metric.key}`}
                          className="rounded-2xl border border-blue-100 bg-blue-50/60 px-5 py-4 shadow-sm space-y-2"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-blue-900">{metric.title}</p>
                            <span className="text-sm font-semibold text-blue-700">{metric.value}</span>
                          </div>
                          <p className="text-xs text-blue-900/80">{metric.effect}</p>
                          <p className="text-xs text-blue-700/70">
                            {localized.report.pdfImprovementLabel}: {metric.improvement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-900">
                    {localized.report.aiSectionsHeading}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {aiScoreCards.map((section, index) => (
                      <Card key={`${section.key || index}-ai`} className="border-blue-100 bg-white shadow-sm">
                        <CardHeader className="space-y-1">
                          <CardTitle className="text-xl text-slate-900 flex items-center justify-between gap-2">
                            <span>{section.label}</span>
                            {typeof section.score === 'number' && (
                              <span className="text-sm font-semibold text-blue-700">{formatScore(section.score)}</span>
                            )}
                          </CardTitle>
                          {section.summary && <p className="text-sm text-slate-600">{section.summary}</p>}
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {section.actions.length > 0 && (
                            <div className="space-y-1">
                              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                                {localized.report.aiSectionActionsLabel}
                              </p>
                              <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                                {section.actions.map((action, actionIndex) => (
                                  <li key={`ai-action-${index}-${actionIndex}`}>{action}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {section.risks.length > 0 && (
                            <div className="space-y-1">
                              <p className="text-xs font-semibold uppercase tracking-wide text-amber-600">
                                {localized.report.aiSectionRisksLabel}
                              </p>
                              <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                                {section.risks.map((risk, riskIndex) => (
                                  <li key={`ai-risk-${index}-${riskIndex}`}>{risk}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {showAiDetails && showFinalSummary && (
              <Card className="bg-white border-blue-100 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl text-slate-900">
                    {localized.report.finalSummaryHeading}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600">
                  {finalSummary && <p>{finalSummary}</p>}
                  {keyFindings.length > 0 ? (
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-wide font-semibold text-blue-700">
                        {localized.report.keyFindingsHeading}
                      </p>
                      <ul className="list-disc pl-5 space-y-1">
                        {keyFindings.map((finding, index) => (
                          <li key={`finding-${index}`}>{finding}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            )}

            {(showAiDetails || showStandardDetails) && (
              <div className="grid lg:grid-cols-1 gap-6">
                <Card className="bg-white border-slate-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-slate-900">{localized.report.rawTitle}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-slate-600">{localized.report.rawHelper}</p>
                    <div className="bg-slate-900 text-slate-50 rounded-xl p-4 text-xs font-mono overflow-auto max-h-64">
                      <pre>{JSON.stringify(report, null, 2)}</pre>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Button onClick={handleDownloadJson} className="w-full gap-2">
                        <Download className="w-4 h-4" />
                        {localized.report.download}
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => {
                          if (report) {
                            generatePdfReport(report);
                          }
                        }}
                        className="w-full gap-2"
                      >
                        <FileDown className="w-4 h-4" />
                        {localized.report.downloadPdf}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {showStandardDetails && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{localized.report.standardHeading}</h3>
                  {localized.report.standardDefinition && (
                    <p className="mt-1 text-sm font-semibold text-blue-700">
                      {localized.report.standardDefinition}
                    </p>
                  )}
                  {standardOverview && <p className="mt-2 text-slate-600">{standardOverview}</p>}
                </div>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {standardScoreCards.map((card) => (
                    <div key={card.key} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 shadow-sm">
                      <p className="text-sm font-semibold text-slate-700">{card.label}</p>
                      <p className="text-3xl font-bold text-slate-900 mt-3">{formatScore(card.value)}</p>
                      <Progress value={card.value || 0} className="h-1.5 mt-3" />
                    </div>
                  ))}
                </div>
                {standardMetricCards.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-lg font-semibold text-slate-900">
                      {localized.report.standardKpisHeading}
                    </h4>
                    <p className="text-sm text-slate-600">{localized.report.standardKpisDescription}</p>
                    <div className="grid md:grid-cols-2 gap-4">
                      {standardMetricCards.map((metric) => (
                        <div
                          key={metric.key}
                          className="rounded-2xl border border-slate-100 bg-white px-5 py-4 shadow-sm space-y-2"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <p className="text-sm font-semibold text-slate-800">{metric.title}</p>
                            <span className="text-sm font-semibold text-blue-700">{metric.value}</span>
                          </div>
                          <p className="text-xs text-slate-600">{metric.effect}</p>
                          <p className="text-xs text-slate-500">
                            {localized.report.pdfImprovementLabel}: {metric.improvement}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-900">
                    {localized.report.standardSectionsHeading}
                  </h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    {standardSections.map((section, index) => (
                      <Card key={`${section.key || index}-standard`} className="border-slate-200 bg-white shadow-sm">
                        <CardHeader className="space-y-1">
                          <CardTitle className="text-xl text-slate-900 flex items-center justify-between gap-2">
                            <span>{section.label || localized.report.standardLabels[section.key] || section.key}</span>
                            {typeof section.score === 'number' && (
                              <span className="text-sm font-semibold text-blue-700">{formatScore(section.score)}</span>
                            )}
                          </CardTitle>
                          {section.summary && <p className="text-sm text-slate-600">{section.summary}</p>}
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {Array.isArray(section.issues) && section.issues.length > 0 && (
                            <div className="space-y-1">
                              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                                {localized.report.standardSectionIssuesLabel}
                              </p>
                              <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                                {section.issues.map((issue, issueIndex) => (
                                  <li key={`issue-${index}-${issueIndex}`}>{issue}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {Array.isArray(section.actions) && section.actions.length > 0 && (
                            <div className="space-y-1">
                              <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
                                {localized.report.standardSectionActionsLabel}
                              </p>
                              <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                                {section.actions.map((action, actionIndex) => (
                                  <li key={`action-${index}-${actionIndex}`}>{action}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {(showStandardPlan || showAiPlan) && (
              <div className="space-y-6">
                {showStandardPlan && (
                  <Card className="border-slate-200 bg-white shadow-sm">
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-lg text-slate-900">
                      {localized.report.standardPlanHeading}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {standardActionPlanEntries.length > 0 ? (
                      <div className="space-y-4">
                        {standardActionPlanEntries.map((item, index) => (
                          <div key={`standard-plan-${item.key || index}`} className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <p className="text-sm font-semibold text-slate-900">
                                {index + 1}. {item.title}
                              </p>
                              <span
                                className={`text-xs font-semibold uppercase tracking-wide rounded-full px-3 py-1 ${getSeverityBadgeClass(
                                  item.severity,
                                )}`}
                              >
                                {localized.plan.severity?.[item.severity] || item.severity}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600">{item.description}</p>
                            {Array.isArray(item.actions) && item.actions.length > 0 && (
                              <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                                {item.actions.map((action, actionIndex) => (
                                  <li key={`standard-plan-action-${item.key || index}-${actionIndex}`}>{action}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500">{localized.report.planEmpty}</p>
                    )}

                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-wide font-semibold text-blue-700">
                        {localized.report.standardRecommendationsHeading}
                      </p>
                      {standardRecommendations.length > 0 ? (
                        <ul className="space-y-2">
                          {standardRecommendations.map((rec, index) => (
                            <li key={`standard-rec-${rec.key || index}`} className="text-sm text-slate-700">
                              {rec.section ? (
                                <span className="font-semibold text-slate-900">{rec.section} • </span>
                              ) : null}
                              {rec.text}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500">{localized.recommendations.empty}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
                )}

                {showAiPlan && (
                  <Card className="border-blue-100 bg-white shadow-sm">
                  <CardHeader className="space-y-1">
                    <CardTitle className="text-lg text-slate-900">
                      {localized.report.aiPlanHeading}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {aiActionPlanEntries.length > 0 ? (
                      <div className="space-y-4">
                        {aiActionPlanEntries.map((item, index) => (
                          <div key={`ai-plan-${item.key || index}`} className="space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <p className="text-sm font-semibold text-slate-900">
                                {index + 1}. {item.title}
                              </p>
                              <span
                                className={`text-xs font-semibold uppercase tracking-wide rounded-full px-3 py-1 ${getSeverityBadgeClass(
                                  item.severity,
                                )}`}
                              >
                                {localized.plan.severity?.[item.severity] || item.severity}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600">{item.description}</p>
                            {Array.isArray(item.actions) && item.actions.length > 0 && (
                              <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
                                {item.actions.map((action, actionIndex) => (
                                  <li key={`ai-plan-action-${item.key || index}-${actionIndex}`}>{action}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500">{localized.report.planEmpty}</p>
                    )}

                    {serviceActionEntries.length > 0 && (
                      <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4 space-y-2">
                        <p className="text-sm font-semibold text-blue-900">
                          {localized.plan.marketingTitle}
                        </p>
                        <p className="text-sm text-blue-900/80">{localized.plan.marketing}</p>
                        <ul className="list-disc pl-5 text-sm text-blue-900 space-y-1">
                          {(serviceActionEntries[0].actions || []).map((action, index) => (
                            <li key={`service-action-${index}`}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-3">
                      <p className="text-xs uppercase tracking-wide font-semibold text-blue-700">
                        {localized.report.aiRecommendationsHeading}
                      </p>
                      {aiRecommendationsList.length > 0 ? (
                        <ul className="space-y-2">
                          {aiRecommendationsList.map((rec, index) => (
                            <li key={`ai-rec-${index}`} className="flex items-start gap-3 text-sm text-slate-700">
                              <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5" />
                              <span>{rec}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-sm text-slate-500">{localized.recommendations.empty}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white border border-slate-200 text-slate-900 rounded-3xl p-10 flex flex-col lg:flex-row gap-6 items-center shadow-lg">
          <div className="flex-1">
            <h3 className="text-2xl font-semibold">{localized.contactCta.title}</h3>
            <p className="text-sm text-slate-600 mt-3">
              {language === 'en'
                ? 'We can turn this audit into a prioritized action plan across SEO, UX and conversion.'
                : 'Nous pouvons transformer cet audit en plan d\'action priorise sur le SEO, l\'UX et la conversion.'}
            </p>
          </div>
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-[#1335E2] via-[#246BFF] to-[#4AA8FF] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-[#246BFF]/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#246BFF]/35 focus-visible:ring-4 focus-visible:ring-[#4AA8FF]/40"
          >
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 text-white">
              {localized.contactCta.button}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AuditSiteWeb;
