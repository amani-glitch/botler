import OpenAI from 'openai';

const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

const client = OPENAI_API_KEY ? new OpenAI({ apiKey: OPENAI_API_KEY }) : null;

const DEFAULT_LANGUAGE = 'fr';
const EXPECTED_STANDARD_KEYS = ['performance', 'seo', 'ux', 'content', 'accessibility', 'security'];
const EXPECTED_AI_KEYS = ['ai_readiness', 'ai_integration', 'ai_optimization', 'ai_security', 'ai_content'];

const STANDARD_LABELS = {
  fr: {
    performance: 'Performance technique',
    seo: 'SEO technique & on-page',
    ux: 'UX / UI',
    content: 'Contenu',
    accessibility: 'Accessibilité',
    security: 'Sécurité traditionnelle',
  },
  en: {
    performance: 'Technical performance',
    seo: 'Technical & on-page SEO',
    ux: 'UX / UI',
    content: 'Content',
    accessibility: 'Accessibility',
    security: 'Traditional security',
  },
};

const AI_LABELS = {
  fr: {
    ai_readiness: 'AI-Readiness',
    ai_integration: 'Intégration IA',
    ai_optimization: 'Optimisation IA',
    ai_security: 'Sécurité IA',
    ai_content: 'Contenu IA-friendly',
  },
  en: {
    ai_readiness: 'AI Readiness',
    ai_integration: 'AI Integration',
    ai_optimization: 'AI Optimisation',
    ai_security: 'AI Security',
    ai_content: 'AI-friendly Content',
  },
};

const HEADER_LABELS = {
  hsts: 'Strict-Transport-Security',
  x_content_type_options: 'X-Content-Type-Options',
  x_frame_options: 'X-Frame-Options',
  content_security_policy: 'Content-Security-Policy',
};

const clampScore = (value) => {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return null;
  }
  return Math.min(100, Math.max(0, Math.round(value)));
};

const averageScore = (values) => {
  const filtered = values
    .map((value) => (typeof value === 'number' && Number.isFinite(value) ? value : null))
    .filter((value) => value !== null);
  if (!filtered.length) {
    return null;
  }
  return Math.round(filtered.reduce((acc, value) => acc + value, 0) / filtered.length);
};

const getLocale = (language) => (language === 'en' ? 'en-US' : 'fr-FR');

const formatNumber = (value, language, decimals = 0) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '--';
  }
  return value.toLocaleString(getLocale(language), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

const formatSeconds = (value, language) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '--';
  }
  const unit = language === 'en' ? 's' : ' s';
  return `${value.toFixed(2)}${unit}`;
};

const yesNo = (language, condition) => {
  const yes = language === 'en' ? 'Yes' : 'Oui';
  const no = language === 'en' ? 'No' : 'Non';
  return condition ? yes : no;
};

const computeAltRatio = (kpis = {}) => {
  if (!kpis || !kpis.images_count) {
    return 1;
  }
  return Math.min(1, Math.max(0, (kpis.images_with_alt || 0) / Math.max(1, kpis.images_count)));
};

const mapStandardKey = (rawKey = '') => {
  const normalized = rawKey.toString().toLowerCase();
  if (normalized.includes('performance')) return 'performance';
  if (normalized.includes('seo')) return 'seo';
  if (normalized.includes('ux')) return 'ux';
  if (normalized.includes('content')) return 'content';
  if (normalized.includes('access')) return 'accessibility';
  if (normalized.includes('secur')) return 'security';
  return null;
};

const mapAiKey = (rawKey = '') => {
  const normalized = rawKey.toString().toLowerCase();
  if (normalized.includes('readiness')) return 'ai_readiness';
  if (normalized.includes('integration')) return 'ai_integration';
  if (normalized.includes('optim')) return 'ai_optimization';
  if (normalized.includes('security')) return 'ai_security';
  if (normalized.includes('content')) return 'ai_content';
  return null;
};

const computeAiHeuristicScores = (kpis = {}, security = {}, lighthouse = {}) => {
  const performanceScore = averageScore([
    kpis.performance_score,
    lighthouse?.mobile?.performance,
    lighthouse?.desktop?.performance,
  ]);

  const aiReadinessScore = averageScore([
    kpis.h1_present ? 90 : 50,
    kpis.h2_count >= 2 ? 85 : 55,
    kpis.meta_description_present ? 85 : 45,
    kpis.canonical_present ? 80 : 50,
    kpis.robots_present ? 80 : 50,
    kpis.sitemap_present ? 80 : 50,
  ]);

  const aiIntegrationScore = averageScore([
    performanceScore,
    Math.min(100, (kpis.cta_count || 0) * 18),
    Math.min(100, (kpis.forms_count || 0) * 30),
    kpis.nav_present ? 90 : 55,
  ]);

  const requestsScore =
    typeof kpis.http_requests === 'number'
      ? Math.max(35, 120 - Math.min(250, kpis.http_requests))
      : null;
  const weightScore =
    typeof kpis.page_size_kb === 'number'
      ? Math.max(35, 120 - Math.min(4000, kpis.page_size_kb) / 2)
      : null;
  const aiOptimizationScore = averageScore([performanceScore, requestsScore, weightScore]);

  const aiSecurityScore = averageScore([
    security?.securityScore,
    kpis.https_active ? 95 : 40,
    kpis.ssl_valid ? 90 : 40,
  ]);

  const readability = kpis.readability_score ?? null;
  const clarity = kpis.message_clarity_score ?? null;
  const coherence = kpis.message_coherence_score ?? null;

  const aiContentScore = averageScore([
    readability ?? (kpis.meta_description_present ? 70 : 50),
    clarity ?? (kpis.h1_present ? 70 : 45),
    coherence ?? (kpis.h2_count >= 2 ? 65 : 45),
    computeAltRatio(kpis) >= 0.7 ? 90 : 55,
  ]);

  return {
    ai_readiness: clampScore(aiReadinessScore),
    ai_integration: clampScore(aiIntegrationScore),
    ai_optimization: clampScore(aiOptimizationScore),
    ai_security: clampScore(aiSecurityScore),
    ai_content: clampScore(aiContentScore),
  };
};

const buildFallbackStandardSections = (language, kpis = {}) => {
  const locale = language === 'en' ? 'en' : 'fr';
  const labels = STANDARD_LABELS[locale];
  const sections = [];

  const performanceIssues = [];
  if (!kpis.lcp_s || kpis.lcp_s > 2.5) {
    performanceIssues.push(
      locale === 'en'
        ? `Largest Contentful Paint above the 2.5s target (${formatSeconds(kpis.lcp_s, language)}).`
        : `LCP supérieur au seuil de 2,5 s (${formatSeconds(kpis.lcp_s, language)}).`,
    );
  }
  if (typeof kpis.page_size_kb === 'number' && kpis.page_size_kb > 1500) {
    performanceIssues.push(
      locale === 'en'
        ? `Page weight at ${formatNumber(kpis.page_size_kb, language)} KB increases latency.`
        : `Poids de page de ${formatNumber(kpis.page_size_kb, language)} Ko qui alourdit le chargement.`,
    );
  }
  if (typeof kpis.tbt_ms === 'number' && kpis.tbt_ms > 200) {
    performanceIssues.push(
      locale === 'en'
        ? `Total Blocking Time at ${formatNumber(kpis.tbt_ms, language)} ms.`
        : `TBT mesuré à ${formatNumber(kpis.tbt_ms, language)} ms.`,
    );
  }
  if (!performanceIssues.length) {
    performanceIssues.push(
      locale === 'en'
        ? 'Performance budget almost compliant; keep monitoring Core Web Vitals each release.'
        : 'Budget performance presque conforme ; surveillez les Core Web Vitals à chaque livraison.',
    );
  }
  const performanceActions =
    locale === 'en'
      ? [
          'Compress hero media (WebP/AVIF) and lazy-load below-the-fold assets.',
          'Defer non-critical scripts to bring Total Blocking Time below 200 ms.',
          'Bundle styles/scripts to stay under 80 HTTP requests.',
        ]
      : [
          'Compressez les visuels hero (WebP/AVIF) et chargez en différé les blocs non critiques.',
          'Différez les scripts non essentiels pour ramener le TBT sous les 200 ms.',
          'Mutualisez CSS/JS pour rester sous 80 requêtes HTTP.',
        ];
  sections.push({
    key: 'performance',
    label: labels.performance,
    summary:
      locale === 'en'
        ? `LCP is ${formatSeconds(kpis.lcp_s, language)}, Total Blocking Time ${formatNumber(
            kpis.tbt_ms,
            language,
          )} ms, and ${formatNumber(kpis.http_requests, language)} HTTP requests for ${formatNumber(
            kpis.page_size_kb,
            language,
          )} KB.`
        : `LCP à ${formatSeconds(kpis.lcp_s, language)}, TBT de ${formatNumber(
            kpis.tbt_ms,
            language,
          )} ms et ${formatNumber(kpis.http_requests, language)} requêtes pour ${formatNumber(
            kpis.page_size_kb,
            language,
          )} Ko.`,
    issues: performanceIssues,
    actions: performanceActions,
    score: null,
  });

  const seoIssues = [];
  if (!kpis.meta_description_present) {
    seoIssues.push(
      locale === 'en'
        ? 'Meta description missing or too short.'
        : 'Meta description absente ou trop courte.',
    );
  }
  if (!kpis.h1_present) {
    seoIssues.push(locale === 'en' ? 'Missing H1 heading.' : 'Balise H1 absente.');
  }
  if (!kpis.robots_present || !kpis.sitemap_present) {
    seoIssues.push(
      locale === 'en'
        ? 'robots.txt or sitemap.xml missing for crawl orchestration.'
        : 'robots.txt ou sitemap.xml absent pour orchestrer le crawl.',
    );
  }
  if (!seoIssues.length) {
    seoIssues.push(
      locale === 'en'
        ? 'Keep metadata unique and aligned with search intent.'
        : 'Vérifiez que chaque métadonnée reste unique et alignée sur l’intention de recherche.',
    );
  }
  const seoActions =
    locale === 'en'
      ? [
          'Write unique titles and meta descriptions (140-160 chars) for priority pages.',
          'Structure H1/H2 with keywords and business intents.',
          'Expose robots.txt and sitemap.xml and submit them to Search Console.',
        ]
      : [
          'Rédigez des titles et meta descriptions uniques (140-160 caractères) pour les pages prioritaires.',
          'Structurez H1/H2 avec vos mots-clés et intentions business.',
          'Exposez robots.txt et sitemap.xml et soumettez-les dans la Search Console.',
        ];
  sections.push({
    key: 'seo',
    label: labels.seo,
    summary:
      locale === 'en'
        ? `Meta description: ${yesNo(language, kpis.meta_description_present)} | H1: ${yesNo(
            language,
            kpis.h1_present,
          )} | H2: ${formatNumber(kpis.h2_count, language)} | H3: ${formatNumber(kpis.h3_count, language)}`
        : `Meta description : ${yesNo(language, kpis.meta_description_present)} | H1 : ${yesNo(
            language,
            kpis.h1_present,
          )} | H2 : ${formatNumber(kpis.h2_count, language)} | H3 : ${formatNumber(
            kpis.h3_count,
            language,
          )}`,
    issues: seoIssues,
    actions: seoActions,
    score: null,
  });

  const uxIssues = [];
  if (!kpis.nav_present) {
    uxIssues.push(
      locale === 'en' ? 'Navigation menu not detected.' : 'Menu de navigation non détecté.',
    );
  }
  if (!kpis.cta_count || kpis.cta_count < 2) {
    uxIssues.push(
      locale === 'en'
        ? 'Few visible calls-to-action; conversion paths feel limited.'
        : 'Peu de CTA visibles ; les parcours de conversion sont limités.',
    );
  }
  if (!kpis.forms_count) {
    uxIssues.push(
      locale === 'en'
        ? 'No accessible form detected for lead capture.'
        : 'Aucun formulaire accessible détecté pour capter des leads.',
    );
  }
  if (!uxIssues.length) {
    uxIssues.push(
      locale === 'en'
        ? 'Maintain contrast and clarity across navigation and CTAs.'
        : 'Maintenez contraste et clarté dans la navigation et les CTA.',
    );
  }
  const uxActions =
    locale === 'en'
      ? [
          'Expose a navigation bar and breadcrumb on all breakpoints.',
          'Place at least two prominent CTAs above the fold.',
          'Design a short form (3-4 fields) optimised for mobile input.',
        ]
      : [
          'Exposez une barre de navigation et un fil d’Ariane sur tous les breakpoints.',
          'Affichez au moins deux CTA visibles au-dessus de la ligne de flottaison.',
          'Proposez un formulaire court (3-4 champs) optimisé mobile.',
        ];
  sections.push({
    key: 'ux',
    label: labels.ux,
    summary:
      locale === 'en'
        ? `${formatNumber(kpis.links_count, language)} links | ${formatNumber(
            kpis.cta_count,
            language,
          )} CTAs | ${formatNumber(kpis.forms_count, language)} forms detected.`
        : `${formatNumber(kpis.links_count, language)} liens | ${formatNumber(kpis.cta_count, language)} CTA | ${formatNumber(
            kpis.forms_count,
            language,
          )} formulaires détectés.`,
    issues: uxIssues,
    actions: uxActions,
    score: null,
  });

  const contentIssues = [];
  if (kpis.readability_score === null) {
    contentIssues.push(
      locale === 'en'
        ? 'Readability not measured (insufficient text or blocked content).'
        : 'Lisibilité non mesurée (contenu insuffisant ou bloqué).',
    );
  }
  if (!kpis.message_clarity_score || kpis.message_clarity_score < 70) {
    contentIssues.push(
      locale === 'en'
        ? 'Value proposition clarity should be reinforced.'
        : 'Clarté de la proposition de valeur à renforcer.',
    );
  }
  if (!contentIssues.length) {
    contentIssues.push(
      locale === 'en'
        ? 'Keep storytelling aligned with buyer persona expectations.'
        : 'Maintenez un storytelling aligné sur les attentes de votre persona.',
    );
  }
  const contentActions =
    locale === 'en'
      ? [
          'Add structured text blocks (hook, proof, CTA) above the fold.',
          'Clarify the offer in a single sentence targeting the ideal customer.',
          'Enrich FAQs or knowledge snippets to fuel AI assistants.',
        ]
      : [
          'Ajoutez des blocs de texte structurés (accroche, preuve, CTA) au-dessus de la ligne de flottaison.',
          'Clarifiez l’offre en une phrase orientée client idéal.',
          'Enrichissez FAQ ou snippets pour nourrir vos assistants IA.',
        ];
  sections.push({
    key: 'content',
    label: labels.content,
    summary:
      locale === 'en'
        ? `Readability ${formatNumber(kpis.readability_score, language)} | Clarity ${formatNumber(
            kpis.message_clarity_score,
            language,
          )} | Coherence ${formatNumber(kpis.message_coherence_score, language)}`
        : `Lisibilité ${formatNumber(kpis.readability_score, language)} | Clarté ${formatNumber(
            kpis.message_clarity_score,
            language,
          )} | Cohérence ${formatNumber(kpis.message_coherence_score, language)}`,
    issues: contentIssues,
    actions: contentActions,
    score: null,
  });

  const accessibilityIssues = [];
  if (typeof kpis.accessibility_score === 'number' && kpis.accessibility_score < 90) {
    accessibilityIssues.push(
      locale === 'en'
        ? `Lighthouse accessibility score at ${formatNumber(kpis.accessibility_score, language)}.`
        : `Score d’accessibilité Lighthouse à ${formatNumber(kpis.accessibility_score, language)}.`,
    );
  }
  const altRatioPercent = Math.round(computeAltRatio(kpis) * 100);
  if (altRatioPercent < 80) {
    accessibilityIssues.push(
      locale === 'en'
        ? `Only ${altRatioPercent}% of images expose alt attributes.`
        : `Seulement ${altRatioPercent}% des images possèdent un attribut alt.`,
    );
  }
  if (!kpis.forms_count) {
    accessibilityIssues.push(
      locale === 'en'
        ? 'No accessible form detected for screen-reader flows.'
        : 'Aucun formulaire accessible détecté pour les lecteurs d’écran.',
    );
  }
  if (!accessibilityIssues.length) {
    accessibilityIssues.push(
      locale === 'en'
        ? 'Maintain semantic structure and keyboard navigation coverage.'
        : 'Maintenez la structure sémantique et la navigation clavier.',
    );
  }
  const accessibilityActions =
    locale === 'en'
      ? [
          'Raise Lighthouse accessibility above 90 by fixing ARIA roles and contrast.',
          'Guarantee descriptive alt text for every product or illustrative image.',
          'Test keyboard-only navigation and focus states on all CTAs/forms.',
        ]
      : [
          'Faites passer le score d’accessibilité Lighthouse au-dessus de 90 en corrigeant ARIA et contrastes.',
          'Garantissez un texte alternatif descriptif pour chaque image produit ou illustrative.',
          'Testez la navigation au clavier et les focus sur tous les CTA/formulaires.',
        ];
  sections.push({
    key: 'accessibility',
    label: labels.accessibility,
    summary:
      locale === 'en'
        ? `Accessibility score ${formatNumber(kpis.accessibility_score, language)} | Alt coverage ${altRatioPercent}%.`
        : `Score d’accessibilité ${formatNumber(kpis.accessibility_score, language)} | Couverture alt ${altRatioPercent}%.`,
    issues: accessibilityIssues,
    actions: accessibilityActions,
    score: null,
  });

  const securityIssues = [];
  if (!kpis.https_active) {
    securityIssues.push(
      locale === 'en' ? 'HTTPS not enforced across the site.' : 'HTTPS non activé sur l’ensemble du site.',
    );
  }
  if (!kpis.ssl_valid) {
    securityIssues.push(
      locale === 'en'
        ? 'SSL certificate invalid or close to expiry.'
        : 'Certificat SSL invalide ou proche d’expiration.',
    );
  }
  const missingHeaders = Object.entries(kpis.security_headers_present || {})
    .filter(([, present]) => !present)
    .map(([header]) => HEADER_LABELS[header] || header);
  if (missingHeaders.length) {
    securityIssues.push(
      locale === 'en'
        ? `Missing security headers: ${missingHeaders.join(', ')}.`
        : `Headers de sécurité manquants : ${missingHeaders.join(', ')}.`,
    );
  }
  if (!securityIssues.length) {
    securityIssues.push(
      locale === 'en'
        ? 'Security baseline acceptable; maintain certificate rotation and header monitoring.'
        : 'Socle de sécurité acceptable ; maintenez la rotation des certificats et la surveillance des headers.',
    );
  }
  const securityActions =
    locale === 'en'
      ? [
          'Force HTTPS redirection and enable automatic SSL renewal.',
          'Deploy HSTS, X-Frame-Options and Content-Security-Policy headers.',
          'Document incident response and restrict admin interface exposure.',
        ]
      : [
          'Forcer la redirection HTTPS et activer le renouvellement automatique du SSL.',
          'Déployer les headers HSTS, X-Frame-Options et Content-Security-Policy.',
          'Documenter la réponse à incident et limiter l’exposition des interfaces admin.',
        ];
  sections.push({
    key: 'security',
    label: labels.security,
    summary:
      locale === 'en'
        ? `HTTPS: ${yesNo(language, kpis.https_active)} | SSL valid: ${yesNo(
            language,
            kpis.ssl_valid,
          )} | Days left: ${formatNumber(kpis.ssl_days_left, language)}`
        : `HTTPS : ${yesNo(language, kpis.https_active)} | SSL valide : ${yesNo(language, kpis.ssl_valid)} | Jours restants : ${formatNumber(
            kpis.ssl_days_left,
            language,
          )}`,
    issues: securityIssues,
    actions: securityActions,
    score: null,
  });

  return sections;
};

const missingHeaderCount = (kpis = {}) => {
  const entries = Object.entries(kpis.security_headers_present || {});
  return entries.filter(([, present]) => !present).length;
};

const buildFallbackAiSections = (language, kpis = {}, security = {}, lighthouse = {}) => {
  const locale = language === 'en' ? 'en' : 'fr';
  const labels = AI_LABELS[locale];
  const heuristicScores = computeAiHeuristicScores(kpis, security, lighthouse);
  const altPercent = Math.round(computeAltRatio(kpis) * 100);

  return EXPECTED_AI_KEYS.map((key) => {
    const score = heuristicScores[key];
    if (key === 'ai_readiness') {
      return {
        key,
        label: labels[key],
        score,
        summary:
          locale === 'en'
            ? `H1: ${yesNo(language, kpis.h1_present)} | H2 count: ${formatNumber(
                kpis.h2_count,
                language,
              )} | Meta description: ${yesNo(language, kpis.meta_description_present)}.`
            : `H1 : ${yesNo(language, kpis.h1_present)} | H2 : ${formatNumber(
                kpis.h2_count,
                language,
              )} | Meta description : ${yesNo(language, kpis.meta_description_present)}.`,
        actions:
          locale === 'en'
            ? [
                'Map every key page with consistent H1/H2 naming conventions.',
                'Document canonical URLs, robots rules and sitemap ownership.',
                'Centralise data sources (FAQs, briefs, product sheets) before AI ingestion.',
              ]
            : [
                'Cartographiez chaque page clé avec des conventions H1/H2 cohérentes.',
                'Documentez les URL canoniques, règles robots et propriétaires du sitemap.',
                'Centralisez FAQ, briefs et fiches produits avant ingestion IA.',
              ],
        risks:
          locale === 'en'
            ? [
                'LLMs struggle when headings are missing or inconsistent.',
                'Search engines misinterpret intent without meta baselines.',
              ]
            : [
                'Les LLM peinent lorsque les titres sont absents ou incohérents.',
                'Les moteurs peinent à interpréter l’intention sans socle méta.',
              ],
      };
    }

    if (key === 'ai_integration') {
      return {
        key,
        label: labels[key],
        score,
        summary:
          locale === 'en'
            ? `${formatNumber(kpis.cta_count, language)} CTAs, ${formatNumber(
                kpis.forms_count,
                language,
              )} forms and navigation ${yesNo(language, kpis.nav_present)}.`
            : `${formatNumber(kpis.cta_count, language)} CTA, ${formatNumber(
                kpis.forms_count,
                language,
              )} formulaires et navigation ${yesNo(language, kpis.nav_present)}.`,
        actions:
          locale === 'en'
            ? [
                'Outline the lead qualification journey before deploying a chatbot.',
                'Connect forms/CTAs to a CRM or marketing automation stack.',
                'Define guardrails for human handover (support, sales, success).',
              ]
            : [
                'Cartographiez le parcours de qualification avant de déployer un chatbot.',
                'Reliez formulaires/CTA à votre CRM ou marketing automation.',
                'Définissez des garde-fous pour le passage à un humain (support, ventes, success).',
              ],
        risks:
          locale === 'en'
            ? [
                'AI assistants fail when no source-of-truth or CRM workflow exists.',
                'Visitors abandon journeys without clear CTAs or handoffs.',
              ]
            : [
                'Les assistants IA échouent sans référentiel ni workflow CRM.',
                'Les visiteurs décrochent sans CTA ni relais clair vers un humain.',
              ],
      };
    }

    if (key === 'ai_optimization') {
      return {
        key,
        label: labels[key],
        score,
        summary:
          locale === 'en'
            ? `Performance score ${formatNumber(kpis.performance_score, language)} with ${formatNumber(
                kpis.http_requests,
                language,
              )} requests and ${formatNumber(kpis.page_size_kb, language)} KB.`
            : `Score performance ${formatNumber(kpis.performance_score, language)} avec ${formatNumber(
                kpis.http_requests,
                language,
              )} requêtes et ${formatNumber(kpis.page_size_kb, language)} Ko.`,
        actions:
          locale === 'en'
            ? [
                'Implement caching/CDN policies before plugging RAG or chat interfaces.',
                'Monitor latency budgets (TTFB < 1s, LCP < 2.5s) for AI endpoints.',
                'Version and monitor prompts/models like critical software components.',
              ]
            : [
                'Déployez des politiques de cache/CDN avant d’activer RAG ou chat.',
                'Surveillez les budgets de latence (TTFB < 1 s, LCP < 2,5 s) pour les endpoints IA.',
                'Versionnez et monitorez prompts/modèles comme des composants critiques.',
              ],
        risks:
          locale === 'en'
            ? [
                'High latency degrades SGE/AI ranking and user experience.',
                'Uncontrolled prompt changes create inconsistent answers.',
              ]
            : [
                'Une forte latence dégrade le classement SGE/IA et l’expérience utilisateur.',
                'Des prompts non maîtrisés créent des réponses incohérentes.',
              ],
      };
    }

    if (key === 'ai_security') {
      return {
        key,
        label: labels[key],
        score,
        summary:
          locale === 'en'
            ? `HTTPS ${yesNo(language, kpis.https_active)}, SSL ${yesNo(
                language,
                kpis.ssl_valid,
              )}, headers hardened: ${missingHeaderCount(kpis)} gaps.`
            : `HTTPS ${yesNo(language, kpis.https_active)}, SSL ${yesNo(
                language,
                kpis.ssl_valid,
              )}, renforcement headers : ${missingHeaderCount(kpis)} manques.`,
        actions:
          locale === 'en'
            ? [
                'Activate logging, rate limiting and abuse monitoring for any AI endpoint.',
                'Sanitise user prompts to prevent injection or data exfiltration.',
                'Store training data separately with clear retention and consent policies.',
              ]
            : [
                'Activez logs, rate limiting et surveillance d’abus sur tout endpoint IA.',
                'Nettoyez les prompts utilisateurs pour éviter l’injection ou l’exfiltration.',
                'Stockez les données d’entraînement séparément avec politiques de rétention claires.',
              ],
        risks:
          locale === 'en'
            ? [
                'Prompt injection can leak internal data without strict sanitisation.',
                'Lack of monitoring exposes AI endpoints to abuse or overuse.',
              ]
            : [
                'L’injection de prompts peut fuiter des données internes sans sanitation stricte.',
                'Sans monitoring, les endpoints IA sont exposés aux abus ou surconsommations.',
              ],
      };
    }

    // ai_content
    return {
      key,
      label: labels[key],
      score,
      summary:
        locale === 'en'
          ? `Readability ${formatNumber(kpis.readability_score, language)} | Alt coverage ${altPercent}% | Canonical ${yesNo(
              language,
              kpis.canonical_present,
            )}.`
          : `Lisibilité ${formatNumber(kpis.readability_score, language)} | Couverture alt ${altPercent}% | Canonical ${yesNo(
              language,
              kpis.canonical_present,
            )}.`,
      actions:
        locale === 'en'
          ? [
              'Write scannable paragraphs (<80 words) and include structured FAQs.',
              'Tag authoritative authors, dates and schema.org metadata for E-E-A-T.',
              'Keep tone and terminology consistent with training prompts and chatbots.',
            ]
          : [
              'Rédigez des paragraphes scannables (<80 mots) et ajoutez des FAQ structurées.',
              'Balisez auteurs, dates et méta Schema.org pour l’E-E-A-T.',
              'Maintenez un ton et une terminologie cohérents avec vos prompts et chatbots.',
            ],
      risks:
        locale === 'en'
          ? [
              'Unstructured content limits indexing by LLMs and AI search.',
              'Inconsistent terminology confuses assistants and end-users.',
            ]
          : [
              'Un contenu non structuré limite l’indexation par les LLM et la recherche IA.',
              'Une terminologie incohérente perturbe assistants et utilisateurs.',
            ],
    };
  });
};

const buildFallbackInsights = ({ language, persona = {}, kpis = {}, security = {}, lighthouse = {} }) => {
  const standardSections = buildFallbackStandardSections(language, kpis);
  const aiSections = buildFallbackAiSections(language, kpis, security, lighthouse);
  const aiScore = averageScore(aiSections.map((section) => clampScore(section.score)));
  const locale = language === 'en' ? 'en' : 'fr';
  const personaLabel = persona.role || (locale === 'en' ? 'decision-maker' : 'décideur');
  const lcpText = formatSeconds(kpis.lcp_s, language);

  const standardOverview =
    locale === 'en'
      ? 'Stabilise Core Web Vitals, metadata and conversion paths before layering advanced AI touchpoints.'
      : 'Stabilisez Core Web Vitals, métadonnées et parcours de conversion avant d’ajouter des briques IA avancées.';

  const aiOverview =
    locale === 'en'
      ? 'Consolidate knowledge bases and security safeguards to deploy conversational AI safely.'
      : 'Consolidez vos bases de connaissances et vos garde-fous sécurité pour déployer sereinement des IA conversationnelles.';

  const finalSummary =
    locale === 'en'
      ? `As a ${personaLabel}, reduce the LCP to under 2.5 s, normalise H1/meta blocks, and document knowledge sources before launching AI workflows.`
      : `En tant que ${personaLabel}, ramenez le LCP sous 2,5 s, normalisez H1/meta et documentez vos sources avant d’activer des workflows IA.`;

  const keyFindings =
    locale === 'en'
      ? [
          `LCP at ${lcpText} with ${formatNumber(kpis.http_requests, language)} requests.`,
          `Meta description: ${yesNo(language, kpis.meta_description_present)} | H1: ${yesNo(
            language,
            kpis.h1_present,
          )}.`,
          `HTTPS: ${yesNo(language, kpis.https_active)} | SSL valid: ${yesNo(
            language,
            kpis.ssl_valid,
          )}.`,
        ]
      : [
          `LCP à ${lcpText} avec ${formatNumber(kpis.http_requests, language)} requêtes.`,
          `Meta description : ${yesNo(language, kpis.meta_description_present)} | H1 : ${yesNo(
            language,
            kpis.h1_present,
          )}.`,
          `HTTPS : ${yesNo(language, kpis.https_active)} | SSL valide : ${yesNo(
            language,
            kpis.ssl_valid,
          )}.`,
        ];

  const recommendations =
    locale === 'en'
      ? [
          'Compress critical assets and remove blocking scripts to hit <2.5s LCP.',
          'Publish unique meta descriptions and a clean sitemap.xml to fuel search and LLM crawlers.',
          'Create a central knowledge repository (FAQs, pricing, policies) before training any AI assistant.',
        ]
      : [
          'Compressez les assets critiques et supprimez les scripts bloquants pour viser un LCP < 2,5 s.',
          'Publiez des meta descriptions uniques et un sitemap.xml propre pour nourrir moteurs et LLM.',
          'Créez un référentiel central (FAQ, tarifs, politiques) avant d’entraîner un assistant IA.',
        ];

  return {
    readability: kpis.readability_score ?? null,
    messageClarity: kpis.message_clarity_score ?? null,
    messageCoherence: kpis.message_coherence_score ?? null,
    recommendations,
    standardSections,
    standardOverview,
    aiSections,
    aiOverview,
    aiScore,
    finalSummary,
    keyFindings,
  };
};

const mergeStandardSections = (fallbackSections, incomingSections, language) => {
  if (!Array.isArray(incomingSections)) {
    return fallbackSections;
  }
  const normalized = new Map();
  incomingSections.forEach((section) => {
    const expectedKey =
      mapStandardKey(section?.key) || mapStandardKey(section?.label) || mapStandardKey(section?.name);
    if (!expectedKey) {
      return;
    }
    normalized.set(expectedKey, {
      key: expectedKey,
      label: section.label,
      summary: section.summary,
      issues:
        Array.isArray(section.issues) && section.issues.length
          ? section.issues
          : Array.isArray(section.findings) && section.findings.length
          ? section.findings
          : [],
      actions: Array.isArray(section.actions) ? section.actions : [],
      score: typeof section.score === 'number' ? clampScore(section.score) : null,
    });
  });

  return fallbackSections.map((section) => {
    const candidate = normalized.get(section.key);
    if (!candidate) {
      return section;
    }
    return {
      ...section,
      label: candidate.label || section.label,
      summary: candidate.summary || section.summary,
      issues: candidate.issues.length ? candidate.issues : section.issues,
      actions: candidate.actions.length ? candidate.actions : section.actions,
      score: candidate.score ?? section.score,
    };
  });
};

const mergeAiSections = (fallbackSections, incomingSections) => {
  if (!Array.isArray(incomingSections)) {
    return fallbackSections;
  }
  const normalized = new Map();
  incomingSections.forEach((section) => {
    const expectedKey =
      mapAiKey(section?.key) || mapAiKey(section?.label) || mapAiKey(section?.name);
    if (!expectedKey) {
      return;
    }
    normalized.set(expectedKey, {
      key: expectedKey,
      label: section.label,
      summary: section.summary,
      actions: Array.isArray(section.actions) ? section.actions : [],
      risks: Array.isArray(section.risks) ? section.risks : [],
      score: typeof section.score === 'number' ? clampScore(section.score) : null,
    });
  });

  return fallbackSections.map((section) => {
    const candidate = normalized.get(section.key);
    if (!candidate) {
      return section;
    }
    return {
      ...section,
      label: candidate.label || section.label,
      summary: candidate.summary || section.summary,
      actions: candidate.actions.length ? candidate.actions : section.actions,
      risks: candidate.risks.length ? candidate.risks : section.risks,
      score: candidate.score ?? section.score,
    };
  });
};

export async function runOpenAiInsights(options = {}) {
  const {
    text = '',
    language = DEFAULT_LANGUAGE,
    url = '',
    persona = {},
    kpis = {},
    lighthouse = {},
    security = {},
  } = options || {};

  const fallback = buildFallbackInsights({ language, persona, kpis, security, lighthouse });

  if (!client || !text) {
    return fallback;
  }

  const truncatedText = text.length > 12000 ? text.slice(0, 12000) : text;
  const schemaInstruction = `
Return a JSON object with the following keys:
- readability_score: integer 0-100 or null
- message_clarity_score: integer 0-100 or null
- message_coherence_score: integer 0-100 or null
- standard_sections: array of ${EXPECTED_STANDARD_KEYS.length} objects keyed ${EXPECTED_STANDARD_KEYS.join(
    ', ',
  )} with fields key, label, summary, issues (array), actions (array), score (integer 0-100 or null)
- ai_sections: array of ${EXPECTED_AI_KEYS.length} objects keyed ${EXPECTED_AI_KEYS.join(
    ', ',
  )} with fields key, label, summary, actions (array), risks (array), score (integer 0-100 or null)
- ai_score: integer 0-100 or null
- standard_overview: short paragraph (<=120 words)
- ai_overview: short paragraph (<=120 words)
- final_summary: paragraph (<=160 words) addressed to the provided role
- key_findings: array of 3 concise bullet strings
- recommendations: array of 3 to 6 actionable bullet strings
All strings must be in ${language === 'en' ? 'English' : 'French'} and match the role’s expectations.
`;

  const dataset = {
    url,
    persona,
    metrics: {
      kpis,
      lighthouse,
      security,
    },
  };

  const systemMessage = {
    role: 'system',
    content:
      language === 'en'
        ? 'You are Botler 360’s web audit copilot. Use precise, role-aware language. Never invent data beyond the provided dataset.'
        : 'Vous êtes le copilote d’audit web Botler 360. Utilisez un langage adapté au rôle et n’inventez aucune donnée au-delà du jeu fourni.',
  };

  const userMessage = {
    role: 'user',
    content: [
      language === 'en'
        ? `Role supplied via form: ${persona.role || 'Not provided'}`
        : `Rôle fourni par le formulaire : ${persona.role || 'Non fourni'}`,
      language === 'en'
        ? `Business context: ${persona.businessContext || 'Not provided'}`
        : `Contexte métier : ${persona.businessContext || 'Non fourni'}`,
      language === 'en'
        ? `Objectives or constraints: ${
            persona.objectives || persona.constraints || 'Not provided'
          }`
        : `Objectifs ou contraintes : ${persona.objectives || persona.constraints || 'Non fourni'}`,
      '',
      'Dataset:',
      JSON.stringify(dataset, null, 2),
      '',
      language === 'en'
        ? 'Page text excerpt (truncated):'
        : 'Extrait du texte de la page (tronqué) :',
      truncatedText || (language === 'en' ? '[no text captured]' : '[aucun texte capturé]'),
      '',
      schemaInstruction,
      language === 'en'
        ? 'Respect the schema exactly. Keep sentences concise and data-driven.'
        : 'Respectez strictement le schéma. Restez concis et factuel.',
    ].join('\n'),
  };

  try {
    const completion = await client.chat.completions.create({
      model: OPENAI_MODEL,
      temperature: 0.2,
      response_format: { type: 'json_object' },
      messages: [systemMessage, userMessage],
    });

    const rawContent = completion.choices?.[0]?.message?.content || '{}';
    const parsed = JSON.parse(rawContent);

    const merged = { ...fallback };

    if (typeof parsed.readability_score === 'number') {
      merged.readability = clampScore(parsed.readability_score);
    }
    if (typeof parsed.message_clarity_score === 'number') {
      merged.messageClarity = clampScore(parsed.message_clarity_score);
    }
    if (typeof parsed.message_coherence_score === 'number') {
      merged.messageCoherence = clampScore(parsed.message_coherence_score);
    }

    merged.standardSections = mergeStandardSections(
      fallback.standardSections,
      parsed.standard_sections,
      language,
    );
    merged.standardOverview = parsed.standard_overview || fallback.standardOverview;

    merged.aiSections = mergeAiSections(fallback.aiSections, parsed.ai_sections);
    merged.aiOverview = parsed.ai_overview || fallback.aiOverview;

    if (typeof parsed.ai_score === 'number') {
      merged.aiScore = clampScore(parsed.ai_score);
    } else {
      merged.aiScore = averageScore(merged.aiSections.map((section) => clampScore(section.score)));
    }

    if (Array.isArray(parsed.recommendations) && parsed.recommendations.length) {
      merged.recommendations = parsed.recommendations;
    }
    if (parsed.final_summary) {
      merged.finalSummary = parsed.final_summary;
    }
    if (Array.isArray(parsed.key_findings) && parsed.key_findings.length) {
      merged.keyFindings = parsed.key_findings;
    }

    return merged;
  } catch (error) {
    console.warn('OpenAI analysis skipped:', error.message);
    return fallback;
  }
}
