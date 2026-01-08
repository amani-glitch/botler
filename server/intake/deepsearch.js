import OpenAI from 'openai';

const OPENAI_MODEL = process.env.OPENAI_DEEPSEARCH_MODEL || 'gpt-4.1-mini';
let openaiClient;

export function hasDeepsearchClient() {
  return Boolean(process.env.OPENAI_API_KEY);
}

function getClient() {
  if (!openaiClient && process.env.OPENAI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
}

function extractPrimaryUrl(form = {}, lead = {}) {
  const candidates = [];
  if (form?.siteActuel) candidates.push(form.siteActuel);
  if (form?.refsUrls) candidates.push(...String(form.refsUrls).split(/\s+/));
  if (form?.message) candidates.push(...String(form.message).split(/\s+/));
  if (lead?.website) candidates.push(lead.website);

  const urlPattern = /https?:\/\/[^\s)]+/i;
  for (const value of candidates) {
    const match = String(value).match(urlPattern);
    if (match) {
      return match[0];
    }
  }
  return 'Information non communiquée';
}

function buildManusTemplate(companyName) {
  const header = `# Prompt Manus – ${companyName}\n\n`;
  const body = String.raw`Here’s a ready-to-use system prompt you can insert into Manus (or any assistant interface) to ensure your team correctly builds and prepares a React + Vite static website that works locally, for demos, and for production with minimal engineer intervention.

✅ Manus System Prompt for Static Website Projects
Prompt:
You are building a static showcase website for a brand or client using React + Vite. The website will be deployed first for demonstration (under a subpath like /website-example/) and then for production (under root /).
 Follow these critical rules to ensure the website works seamlessly in all environments (local, demo, production), and avoid post-build deployment issues:

🔧 Build Setup
Respect the environment variable:
 VITE_BASE → this defines the website’s base path. Default to /.

Ensure vite.config.js uses:


base: process.env.VITE_BASE || '/'

Ensure the build command reads this value:


Demo: VITE_BASE=/website-example/ vite build


Prod: VITE_BASE=/ vite build



🌐 Router Configuration
Use BrowserRouter with base:


<BrowserRouter basename={import.meta.env.BASE_URL}>

Use NavLink for active nav states.


Use Link for internal routes. Only use <a> for mailto, tel, or external links.



🖼️ Asset Handling
Never use /images/... — this breaks under subpaths.


Use this helper instead:


const asset = (p) => new URL(p, import.meta.env.BASE_URL).href;

Usage:


<img src={asset('images/photo.jpg')} />
<div style={{ backgroundImage: 'url(' + asset('images/bg.jpg') + ')' }} />

Preferred: import assets from src/assets/ when possible.



🧼 index.html Hygiene
Place favicon, styles, and entry scripts properly — let Vite prefix them.


No absolute hardcoded URLs like /something.html inside index.html.



🔁 SPA Reloads Must Not 404
Demo (shared domain):
 Rewrite all paths like /website-example/* → /website-example/index.html.


Production (own domain):
 Rewrite all unknown paths → /index.html.


Do not redirect; serve index.html with HTTP 200.



🧪 Preview & Dev Testing
vite dev → runs at root / (expected).


vite preview → honors base.
 Example: for base: /website-example/, open http://localhost:4173/website-example/.



✅ Acceptance Checklist (Must Pass All)
✅ Can navigate to /services and reload without 404 (in both demo and prod builds).


✅ All images, CSS, JS load correctly at / and /website-example/.


✅ Navigation highlighting works as expected.



📦 Optional Scripts
Add this to package.json for convenience:
{
  "scripts": {
    "build:root": "VITE_BASE=/ vite build",
    "build:subpath": "VITE_BASE=/website-example/ vite build",
    "preview": "vite preview"
  }
}

🧠 Common Pitfall: Images 404 in Demo
What happens: You use <img src="/images/photo.jpg"> and it breaks on demo.


Why: /images/... points to domain root, not subpath.


Fix: Use asset() helper:


<img src={asset('images/photo.jpg')} />

🎯 Workflow
Ask Manus to generate the site for demo with VITE_BASE=/website-example/.


After client validation, ask Manus to rebuild with VITE_BASE=/ for production.


Deliver final dist/ folder to be deployed on Google Cloud Bucket (correctly rewired).


✅ With these rules followed, the output will work everywhere (local, preview, demo, production) with no need for dev intervention.

Let me know if you want this formatted as a .md or .txt file for your team to use in your project onboarding.
`;
  return header + body;
}

function composeManusPrompt({ template, research, payload, companyName, meta = {} }) {
  if (!template) {
    return null;
  }

  const lead = payload?.lead || {};
  const form = payload?.form || {};
  const contactName = [lead.firstName, lead.lastName].filter(Boolean).join(' ') || 'Non communiqué';
  const contactEmail = lead.email || 'Non communiqué';
  const projectType = form.typeProjet || 'Non communiqué';
  const preferredLanguage = lead.language || form.langue || 'fr';
  const primaryUrl = meta.primaryUrl || extractPrimaryUrl(form, lead);
  const sector = meta.sector || form.secteur || 'Non communiqué';
  const country = meta.country || form.pays || 'Non communiqué';
  const foundingDate = meta.foundingDate || form.dateCreation || 'Non communiqué';

  const metaLines = [
    '📌 Project Snapshot',
    `Client / marque : ${companyName}`,
    `Contact principal : ${contactName}`,
    `Email : ${contactEmail}`,
    `Type de projet : ${projectType}`,
    `Langue préférée : ${preferredLanguage}`,
    `URL principale : ${primaryUrl}`,
    `Secteur : ${sector}`,
    `Pays : ${country}`,
    `Date de création : ${foundingDate}`,
  ];

  const contextIntro = [
    '📚 Contexte Botler Deepsearch',
    'Utilise ce rapport comme contexte stratégique. Il synthétise la recherche effectuée pour ce client. Tu dois t’appuyer dessus pour toutes les décisions de conception et de contenu.',
  ];

  const sanitizedResearch = research?.trim() || 'Rapport indisponible.';

  return [
    template.trim(),
    '',
    metaLines.join('\n'),
    '',
    contextIntro.join('\n'),
    '--- DEEPRESEARCH REPORT START ---',
    sanitizedResearch,
    '--- DEEPRESEARCH REPORT END ---',
  ].join('\n\n');
}

function buildPrompt(payload) {
  const { lead = {}, form = {}, uploads = [] } = payload || {};
  const typeProjet = String(form.typeProjet || '').toLowerCase();
  const wantsWebsite = typeProjet.includes('site');

  if (wantsWebsite) {
    const companyName = lead.clientName || form.entreprise || 'Client Botler 360';
    const primaryUrl = extractPrimaryUrl(form, lead);
    const sector = form.secteur || 'Information non communiquée';
    const country = form.pays || 'Information non communiquée';
    const foundingDate = form.dateCreation || 'Information non disponible';

    const structuredPrompt = `Mission\n-------\nRéalise une recherche approfondie (deep research) sur **${companyName}**\n• URL principale : ${primaryUrl}\n• Secteur / industrie : ${sector}\n• Pays de siège : ${country}\n• Date de création connue ? ${foundingDate}\n\nLivrable\n--------\nRédige un rapport structuré en **français** (tu peux citer tes sources en fin de paragraphe).\nUtilise des titres clairs, des listes quand pertinent et garde un ton professionnel mais accessible.\n\nPlan détaillé à respecter\n-------------------------\n1. **Fiche d’identité express**\n- Raison sociale, forme juridique, siège, effectif estimé, CA/levers de financement (si publics), fondateurs & équipe dirigeante.\n\n2. **Historique & jalons clés**\n- Ligne du temps synthétique (année : fait marquant) + acquisitions ou pivots notables.\n\n3. **Produits / services & business-model**\n- Gammes, USP, segments clients cibles, canaux de distribution, modèle de revenus.\n\n4. **Analyse financière succincte**\n- Derniers chiffres disponibles (CA, marge, levées, valorisation), tendances YOY, ratio clé (ex : EBITDA, CAC/LTV) – ou « Données non publiques » si indisponible.\n\n5. **Analyse digitale**\nA. **Site web**\n- UX/UI générale, vitesse (Core Web Vitals), SEO (mots-clés rankés, backlinks, trafic estimé), “accessibilité & RGPD” rapide, points d’amélioration concrets.\nB. **Présence & performance social media**\n- Plateformes actives (FB, IG, X, LinkedIn, TikTok, YouTube, autres).\n- KPIs : followers, engagement rate, fréquence, type de contenu qui fonctionne / floppe.\n- Tono-voc & cohérence marque.\nC. **Réputation en ligne**\n- Avis clients (Trustpilot, Google, App Stores), Score moyen & thèmes récurrents (positifs / négatifs), gestion du SAV public.\n\n6. **Paysage concurrentiel**\n- Top 5 concurrents directs + 2-3 substituts/alternatives.\n- Tableau comparatif succinct (positionnement, prix, USP).\n- Part de voix digitale estimée (ou classe « leader / challenger / niche »).\n\n7. **SWOT** (forces, faiblesses, opportunités, menaces) synthétique.\n\n8. **Opportunités & recommandations (angles de mission)**\n- Axe **refonte ou optimisation site web** (UX, SEO, funnel).\n- Axe **chatbot / IA conversationnelle** (pré-vente, SAV, lead gen).\n- Axe **gestion & croissance réseaux sociaux** (stratégie contenu, ads, community).\n- Axe **internationalisation** (marchés cibles, barrières, priorités — si pertinent).\n- Axe **diversification revenus** (nouveaux canaux, modèles d’abonnement, marketplace, produits connexes).\n- Autres pistes (automatisation, CRM, data & analytics…).\n\n9. **Feuille de route 90-jours proposée**\n- Séquencer les quick wins (0-30 j), projets cœur (30-60 j) et chantiers moyens (60-90 j).\n- Indiquer livrables, métriques de succès, ressources nécessaires.\n\n10. **Annexes**\n- Sources & liens (format URL courte + date d’accès).\n- Glossaire ou notes méthodo si utile.\n\nContraintes de rédaction\n------------------------\n- Pas de phrase vide ; chaque section doit apporter un insight ou indiquer « Information non disponible publiquement ».\n- Si une donnée n’est pas publique : proposer une méthode d’estimation (ex : Similarweb, LinkedIn Employee Count × CA moyen).\n- Regroupe les recommandations dans un encadré final « À proposer au client ».\n\n---\nInformations supplémentaires fournies par le formulaire :\n${JSON.stringify(form, null, 2)}\n\nFichiers ou ressources fournis :\n${uploads && uploads.length ? uploads.map((file) => `- ${file.originalName || file.objectName || 'fichier'} (${file.contentType || 'inconnu'})`).join('\n') : 'Aucun fichier fourni'}\n`;

    return {
      mode: 'text',
      systemMessage:
        'Tu es analyste business senior et consultant en transformation numérique pour Botler 360. Rédige des rapports complets et actionnables en français en suivant strictement les consignes fournies. Cite les sources lorsque pertinent.',
      prompt: structuredPrompt,
      manusTemplate: buildManusTemplate(companyName),
      manusMeta: { companyName, primaryUrl, sector, country, foundingDate },
    };
  }

  const sections = [
    `Client name: ${lead.clientName || 'N/A'}`,
    `Primary contact: ${(lead.firstName || '')} ${(lead.lastName || '')}`.trim(),
    `Email: ${lead.email || 'N/A'}`,
    `Language preference: ${lead.language || 'fr'}`,
    '',
    `Form data:\n${JSON.stringify(form || {}, null, 2)}`,
    '',
    `Uploaded artifacts:\n${uploads && uploads.length ? uploads.map((file) => `- ${file.originalName || file.objectName || 'file'} (${file.contentType || 'unknown'})`).join('\n') : 'None provided'}`,
    '',
    'Task: run a deep research sweep about this company. Summarize its activity, target customers, tone of voice, unique value propositions, suggested website structure (hero, services, proof/social, CTA), keywords, and any marketing angles that stand out. Produce actionable recommendations for building a high-converting website.',
    'Return JSON with keys: company_overview (string), differentiators (array of strings), audience (array), goals (array), suggested_structure (array of sections with title + description + ctas), brand_voice (array of bullet points), seo_keywords (array), and recommendations (array).',
  ];

  return {
    mode: 'json',
    systemMessage:
      "You are Botler 360's DeepSearch model. Respond strictly in JSON matching the requested keys. Avoid markdown fences.",
    prompt: sections.join('\n'),
    manusTemplate: null,
    manusMeta: null,
  };
}

export async function runDeepsearch(payload) {
  if (!hasDeepsearchClient()) {
    return null;
  }

  const client = getClient();
  const promptConfig = buildPrompt(payload);

  if (!promptConfig) {
    return null;
  }

  const { mode, systemMessage, prompt, manusTemplate, manusMeta } = promptConfig;

  const response = await client.responses.create({
    model: OPENAI_MODEL,
    input: [
      {
        role: 'system',
        content: systemMessage,
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.3,
  });

  const message = response.output?.[0]?.content?.[0]?.text || response.choices?.[0]?.message?.content;
  if (!message) {
    return null;
  }

  if (mode === 'json') {
    try {
      return { type: 'json', data: JSON.parse(message), manusPrompt: null };
    } catch (error) {
      console.warn('Deepsearch JSON parse error', error);
      return { type: 'json', data: null, raw: message, manusPrompt: null };
    }
  }

  const finalManusPrompt = composeManusPrompt({
    template: manusTemplate,
    research: message,
    payload,
    companyName: manusMeta?.companyName || payload?.lead?.clientName || 'Client Botler 360',
    meta: manusMeta,
  });

  return { type: 'text', data: message, manusPrompt: finalManusPrompt };
}
