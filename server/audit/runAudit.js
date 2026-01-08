import { analyzeHtmlStructure } from './htmlAnalyzer.js';
import { collectLighthouseMetrics } from './lighthouseRunner.js';
import { collectRuntimeInsights } from './puppeteerInsights.js';
import { analyzeSecurity } from './securityAnalyzer.js';
import { runOpenAiInsights } from './openaiAnalyzer.js';
import { buildScoreCard } from './scoreCalculator.js';
import { normalizeUrl, getOriginFromUrl, buildAbsoluteUrl } from './urlUtils.js';

const USER_AGENT = 'Botler360-Audit/1.0 (+https://www.botler360.com)';

async function resourceExists(origin, path) {
  const target = buildAbsoluteUrl(origin, path);
  try {
    let response = await fetch(target, {
      method: 'HEAD',
      redirect: 'follow',
      headers: { 'User-Agent': USER_AGENT },
    });

    if (response.ok) {
      return true;
    }

    if ([401, 403, 404, 405].includes(response.status)) {
      response = await fetch(target, {
        method: 'GET',
        redirect: 'follow',
        headers: { 'User-Agent': USER_AGENT },
      });
      return response.ok;
    }

    return false;
  } catch {
    return false;
  }
}

function buildFallbackRecommendations(kpis) {
  const suggestions = [];

  if (!kpis.meta_description_present) {
    suggestions.push('Ajoutez une meta description claire et unique pour chaque page.');
  }
  if (!kpis.h1_present) {
    suggestions.push('Ajoutez un titre H1 descriptif pour presenter votre page.');
  }
  if (!kpis.robots_present) {
    suggestions.push('Exposez un fichier robots.txt pour clarifier les regles de crawl.');
  }
  if (!kpis.sitemap_present) {
    suggestions.push('Publiez un sitemap.xml pour accelerer l\'indexation.');
  }
  if (kpis.images_count && kpis.images_with_alt / kpis.images_count < 0.5) {
    suggestions.push('Ajoutez des attributs alt decritifs sur vos visuels.');
  }
  if (!kpis.nav_present) {
    suggestions.push('Structurez un menu de navigation clair accessible sur desktop et mobile.');
  }
  if (!kpis.cta_count || kpis.cta_count < 2) {
    suggestions.push('Ajoutez des appels a l\'action visibles pour guider les visiteurs.');
  }

  return suggestions.slice(0, 6);
}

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
  const sum = filtered.reduce((acc, value) => acc + value, 0);
  return Math.round(sum / filtered.length);
};

const deriveFallbackAiKpis = (aiInsights = {}) => {
  const sections = Array.isArray(aiInsights.aiSections) ? aiInsights.aiSections : [];
  if (!sections.length) {
    return {
      readability: null,
      messageClarity: null,
      messageCoherence: null,
    };
  }

  const sectionScores = sections.reduce((acc, section) => {
    if (!section?.key) {
      return acc;
    }
    const normalizedKey = section.key.toString().toLowerCase();
    acc[normalizedKey] = clampScore(section.score);
    return acc;
  }, {});

  const readability = sectionScores.ai_content ?? null;
  const clarity = clampScore(
    averageScore([sectionScores.ai_readiness, sectionScores.ai_integration]),
  );
  const coherence = clampScore(
    averageScore([sectionScores.ai_optimization, sectionScores.ai_security]),
  );

  return {
    readability,
    messageClarity: clarity,
    messageCoherence: coherence,
  };
};

const normalizePersonaField = (value) => (typeof value === 'string' ? value.trim() : '');

export async function runAudit(targetUrl, language = 'fr', personaInput = {}) {
  const url = normalizeUrl(targetUrl);
  const origin = getOriginFromUrl(url);

  const persona = {
    role: normalizePersonaField(personaInput.role),
    businessContext: normalizePersonaField(personaInput.businessContext),
    objectives: normalizePersonaField(personaInput.objectives),
    constraints: normalizePersonaField(personaInput.constraints),
  };

  const runtimePromise = collectRuntimeInsights(url);
  const lighthousePromise = collectLighthouseMetrics(url);
  const securityPromise = analyzeSecurity(url);
  const robotsPromise = resourceExists(origin, '/robots.txt');
  const sitemapPromise = resourceExists(origin, '/sitemap.xml');

  const runtime = await runtimePromise;
  const htmlMetrics = analyzeHtmlStructure(runtime.html);

  const [lighthouse, security, robotsPresent, sitemapPresent] = await Promise.all([
    lighthousePromise,
    securityPromise,
    robotsPromise,
    sitemapPromise,
  ]);

  const performanceScore = Math.round(
    (lighthouse.mobile.performance + lighthouse.desktop.performance) / 2,
  );

  const baseKpis = {
    lcp_s: Number((lighthouse.mobile.lcp || 0).toFixed(2)),
    cls: Number((lighthouse.mobile.cls || 0).toFixed(3)),
    tbt_ms: Math.round(lighthouse.mobile.tbt || 0),
    performance_score: performanceScore,
    page_size_kb: runtime.pageSizeKb,
    http_requests: runtime.httpRequests,
    mobile_score: lighthouse.mobile.performance,
    desktop_score: lighthouse.desktop.performance,

    title_present: htmlMetrics.titlePresent,
    title_length: htmlMetrics.titleLength,
    meta_description_present: htmlMetrics.metaDescriptionPresent,
    meta_description_length: htmlMetrics.metaDescriptionLength,
    h1_present: htmlMetrics.h1Present,
    h2_count: htmlMetrics.h2Count,
    h3_count: htmlMetrics.h3Count,
    robots_present: robotsPresent,
    sitemap_present: sitemapPresent,
    images_count: htmlMetrics.imagesCount,
    images_with_alt: htmlMetrics.imagesWithAlt,
    canonical_present: htmlMetrics.canonicalPresent,

    https_active: security.httpsActive,
    ssl_valid: security.sslValid,
    ssl_days_left: security.sslDaysLeft,
    security_headers_present: {
      hsts: security.headers.hsts,
      x_content_type_options: security.headers.xContentTypeOptions,
      x_frame_options: security.headers.xFrameOptions,
      content_security_policy: security.headers.contentSecurityPolicy,
    },
    security_score: security.securityScore,

    accessibility_score: lighthouse.mobile.accessibility,
    links_count: runtime.linksCount,
    nav_present: runtime.navPresent,

    cta_count: runtime.ctaCount,
    forms_count: runtime.formsCount,
    cta_above_fold_estimate: runtime.ctaAboveFold,

    readability_score: null,
    message_clarity_score: null,
    message_coherence_score: null,
  };

  const aiInsights = await runOpenAiInsights({
    text: runtime.extractedText,
    language,
    url,
    persona,
    kpis: baseKpis,
    lighthouse,
    security,
  });

  const fallbackAiKpis = deriveFallbackAiKpis(aiInsights);

  const readabilityScore =
    typeof aiInsights.readability === 'number'
      ? clampScore(aiInsights.readability)
      : fallbackAiKpis.readability;
  const messageClarityScore =
    typeof aiInsights.messageClarity === 'number'
      ? clampScore(aiInsights.messageClarity)
      : fallbackAiKpis.messageClarity;
  const messageCoherenceScore =
    typeof aiInsights.messageCoherence === 'number'
      ? clampScore(aiInsights.messageCoherence)
      : fallbackAiKpis.messageCoherence;

  const kpis = {
    ...baseKpis,
    readability_score: readabilityScore,
    message_clarity_score: messageClarityScore,
    message_coherence_score: messageCoherenceScore,
  };

  const scoreCard = buildScoreCard(kpis, security.securityScore, {
    readability: readabilityScore,
    messageClarity: messageClarityScore,
    messageCoherence: messageCoherenceScore,
  });

  const standardScore = scoreCard.standard;
  const aiScore = (() => {
    if (typeof aiInsights.aiScore === 'number') {
      return clampScore(aiInsights.aiScore);
    }
    const sectionScores = Array.isArray(aiInsights.aiSections)
      ? aiInsights.aiSections
          .map((section) => clampScore(section.score))
          .filter((value) => value !== null)
      : [];
    return sectionScores.length ? averageScore(sectionScores) : null;
  })();

  const globalScore = (() => {
    const hasStandard = typeof standardScore === 'number';
    const hasAi = typeof aiScore === 'number';
    if (hasStandard && hasAi) {
      return Math.round((standardScore + aiScore) / 2);
    }
    if (hasStandard) {
      return standardScore;
    }
    if (hasAi) {
      return aiScore;
    }
    return null;
  })();

  const recommendations =
    Array.isArray(aiInsights.recommendations) && aiInsights.recommendations.length > 0
      ? aiInsights.recommendations
      : buildFallbackRecommendations(kpis);

  return {
    url,
    persona,
    scores: {
      global_score: globalScore,
      standard_score: standardScore,
      ai_score: aiScore,
      performance: scoreCard.performance,
      seo: scoreCard.seo,
      security: scoreCard.security,
      ux: scoreCard.ux,
      content: scoreCard.content,
      accessibility: scoreCard.accessibility,
      business: scoreCard.content,
    },
    kpis,
    standard: {
      overview: aiInsights.standardOverview || '',
      sections: Array.isArray(aiInsights.standardSections) ? aiInsights.standardSections : [],
    },
    ai: {
      overview: aiInsights.aiOverview || '',
      sections: Array.isArray(aiInsights.aiSections) ? aiInsights.aiSections : [],
      keyFindings: Array.isArray(aiInsights.keyFindings) ? aiInsights.keyFindings : [],
    },
    finalSummary: aiInsights.finalSummary || '',
    recommendations,
  };
}
