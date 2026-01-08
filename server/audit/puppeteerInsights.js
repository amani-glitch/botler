import puppeteer from 'puppeteer';
import {
  AUDIT_NAVIGATION_TIMEOUT,
  CTA_KEYWORDS,
  CHROME_FLAGS,
  DEFAULT_VIEWPORT,
  MAX_AI_TEXT_LENGTH,
} from './constants.js';

export async function collectRuntimeInsights(url) {
  let browser;
  try {
    browser = await puppeteer.launch({
      headless: 'new',
      args: CHROME_FLAGS,
      defaultViewport: DEFAULT_VIEWPORT,
    });
    const page = await browser.newPage();
    page.setDefaultNavigationTimeout(AUDIT_NAVIGATION_TIMEOUT);
    await page.goto(url, { waitUntil: 'networkidle2', timeout: AUDIT_NAVIGATION_TIMEOUT });
    if (typeof page.waitForTimeout === 'function') {
      await page.waitForTimeout(1500);
    } else {
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }

    const html = await page.content();
    const runtimeData = await page.evaluate(
      (keywords, textLimit) => {
        const normalizedKeywords = keywords.map((key) => key.toLowerCase());
        const viewportHeight = window.innerHeight || 900;

        const isVisible = (element) => {
          if (!element) {
            return false;
          }
          const style = window.getComputedStyle(element);
          if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity || '1') === 0) {
            return false;
          }
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0;
        };

        const ctaElements = Array.from(document.querySelectorAll('button, a, [role="button"]'));
        let ctaCount = 0;
        let ctaAboveFold = 0;

        ctaElements.forEach((element) => {
          const text = (element.innerText || element.getAttribute('aria-label') || '').toLowerCase();
          const href = (element.getAttribute('href') || '').toLowerCase();
          const matchesKeyword = normalizedKeywords.some(
            (keyword) => text.includes(keyword) || href.includes(keyword),
          );
          if (matchesKeyword) {
            ctaCount += 1;
            const { top } = element.getBoundingClientRect();
            if (top <= viewportHeight) {
              ctaAboveFold += 1;
            }
          }
        });

        const visibleLinks = Array.from(document.querySelectorAll('a[href]')).filter(isVisible).length;
        const formsCount = document.querySelectorAll('form').length;
        const navPresent = Boolean(
          document.querySelector('nav, header nav, [role="navigation"], [aria-label*="menu" i]'),
        );

        const resources = performance?.getEntriesByType?.('resource') || [];
        const totalBytes = resources.reduce((acc, entry) => {
          const size = Number(entry.transferSize || entry.encodedBodySize || entry.decodedBodySize || 0);
          return acc + (Number.isFinite(size) ? size : 0);
        }, 0);

        const headingsAndParagraphs = Array.from(document.querySelectorAll('h1, h2, h3, p, li'))
          .map((node) => {
            const text = node.innerText?.trim();
            return text && text.length > 2 ? text : null;
          })
          .filter(Boolean);

        const extractedText = headingsAndParagraphs.join('\n').slice(0, textLimit);

        return {
          ctaCount,
          ctaAboveFold,
          formsCount,
          navPresent,
          linksCount: visibleLinks,
          totalBytes,
          httpRequests: resources.length + 1,
          extractedText,
          imageCount: document.querySelectorAll('img').length,
        };
      },
      CTA_KEYWORDS,
      MAX_AI_TEXT_LENGTH,
    );

    return {
      html,
      ...runtimeData,
      pageSizeKb: runtimeData.totalBytes ? Math.max(1, Math.round(runtimeData.totalBytes / 1024)) : 0,
    };
  } catch (error) {
    throw new Error(`Impossible de charger la page pour analyse : ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
