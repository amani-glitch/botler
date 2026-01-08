const clamp = (value, min = 0, max = 100) => Math.min(max, Math.max(min, value));

const inverseScale = (value, good, poor) => {
  if (value <= good) {
    return 100;
  }
  if (value >= poor) {
    return 0;
  }
  const ratio = (poor - value) / (poor - good);
  return clamp(Math.round(ratio * 100));
};

const positiveScale = (value, target) => {
  if (target <= 0) {
    return 100;
  }
  return clamp(Math.round((value / target) * 100));
};

const average = (values) => {
  const filtered = values.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (!filtered.length) {
    return 0;
  }
  return Math.round(filtered.reduce((acc, value) => acc + value, 0) / filtered.length);
};

export function buildScoreCard(kpis, securityScore, aiInsights) {
  const performanceScore = average([
    kpis.performance_score,
    kpis.mobile_score,
    kpis.desktop_score,
    inverseScale(kpis.lcp_s, 2.5, 6),
    inverseScale(kpis.cls, 0.1, 0.3),
    inverseScale(kpis.tbt_ms, 200, 1000),
    inverseScale(kpis.page_size_kb, 1000, 4000),
    inverseScale(kpis.http_requests, 50, 200),
  ]);

  const seoChecks = [
    { valid: kpis.title_present, weight: 1 },
    { valid: kpis.meta_description_present, weight: 1 },
    { valid: kpis.h1_present, weight: 1 },
    { valid: kpis.h2_count >= 2, weight: 0.5 },
    { valid: kpis.h3_count >= 2, weight: 0.5 },
    { valid: kpis.robots_present, weight: 0.5 },
    { valid: kpis.sitemap_present, weight: 0.5 },
    { valid: kpis.canonical_present, weight: 0.5 },
    {
      valid: kpis.images_count > 0 ? kpis.images_with_alt / kpis.images_count >= 0.7 : true,
      weight: 1,
    },
  ];

  const seoScore = (() => {
    const totalWeight = seoChecks.reduce((acc, entry) => acc + entry.weight, 0);
    const gained = seoChecks.reduce(
      (acc, entry) => acc + (entry.valid ? entry.weight : 0),
      0,
    );
    return clamp(Math.round((gained / totalWeight) * 100));
  })();

  const uxScore = average([
    kpis.accessibility_score,
    kpis.nav_present ? 100 : 40,
    positiveScale(kpis.links_count, 30),
    positiveScale(kpis.images_with_alt, Math.max(1, Math.round(kpis.images_count * 0.7))),
    positiveScale(kpis.cta_above_fold_estimate, Math.max(1, Math.round(kpis.cta_count * 0.4))),
  ]);

  const securityScoreNormalized = clamp(Math.round(securityScore ?? 0));
  const contentScore = average([
    aiInsights.readability,
    aiInsights.messageClarity,
    aiInsights.messageCoherence,
    kpis.meta_description_present ? 100 : 45,
    kpis.h1_present ? 95 : 50,
    kpis.canonical_present ? 85 : 55,
  ]);

  const accessibilityScore = average([
    kpis.accessibility_score,
    positiveScale(kpis.images_with_alt, Math.max(1, Math.round(kpis.images_count * 0.8))),
    positiveScale(kpis.forms_count, 2),
    positiveScale(kpis.links_count, 25),
    kpis.nav_present ? 95 : 50,
  ]);

  return {
    performance: performanceScore,
    seo: seoScore,
    security: securityScoreNormalized,
    ux: uxScore,
    content: contentScore,
    accessibility: accessibilityScore,
    standard: average([
      performanceScore,
      seoScore,
      securityScoreNormalized,
      uxScore,
      contentScore,
      accessibilityScore,
    ]),
  };
}
