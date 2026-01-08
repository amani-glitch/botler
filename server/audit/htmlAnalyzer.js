import * as cheerio from 'cheerio';

export function analyzeHtmlStructure(html = '') {
  const $ = cheerio.load(html || '');

  const title = $('title').text().trim();
  const metaDescription = $('meta[name="description"]').attr('content')?.trim() ?? '';
  const canonicalHref = $('link[rel="canonical"]').attr('href') || '';

  const h1Count = $('h1').length;
  const h2Count = $('h2').length;
  const h3Count = $('h3').length;

  const images = $('img');
  const imagesWithAlt = images.filter((_, el) => {
    const value = $(el).attr('alt');
    return typeof value === 'string' && value.trim().length > 0;
  }).length;

  return {
    titlePresent: Boolean(title),
    titleLength: title.length,
    metaDescriptionPresent: metaDescription.length > 0,
    metaDescriptionLength: metaDescription.length,
    h1Present: h1Count > 0,
    h2Count,
    h3Count,
    imagesCount: images.length,
    imagesWithAlt,
    canonicalPresent: Boolean(canonicalHref),
    canonicalUrl: canonicalHref || null,
  };
}
