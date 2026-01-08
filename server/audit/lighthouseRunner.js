import { launch as launchChromeInstance } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import puppeteer from 'puppeteer';
import { CHROME_FLAGS } from './constants.js';

const LIGHTHOUSE_CATEGORIES = ['performance', 'accessibility', 'seo', 'best-practices'];

const SCREEN_EMULATION = {
  mobile: {
    mobile: true,
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    disabled: false,
  },
  desktop: {
    mobile: false,
    width: 1366,
    height: 768,
    deviceScaleFactor: 1,
    disabled: false,
  },
};

const USER_AGENTS = {
  mobile:
    'Mozilla/5.0 (Linux; Android 12; AuditBot) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
  desktop:
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
};

async function launchChrome() {
  const executablePath = await puppeteer.executablePath();
  return launchChromeInstance({
    chromeFlags: CHROME_FLAGS,
    chromePath: executablePath,
  });
}

async function runSingleLighthouse(url, formFactor) {
  const chrome = await launchChrome();
  try {
    const options = {
      logLevel: 'error',
      output: 'json',
      onlyCategories: LIGHTHOUSE_CATEGORIES,
      port: chrome.port,
      formFactor,
      screenEmulation: SCREEN_EMULATION[formFactor],
      emulatedUserAgent: USER_AGENTS[formFactor],
    };

    const config = {
      extends: 'lighthouse:default',
      settings: {
        formFactor,
        screenEmulation: SCREEN_EMULATION[formFactor],
        onlyCategories: LIGHTHOUSE_CATEGORIES,
      },
    };

    const result = await lighthouse(url, options, config);
    const audits = result?.lhr?.audits ?? {};
    const categories = result?.lhr?.categories ?? {};

    return {
      performance: Math.round((categories.performance?.score || 0) * 100),
      accessibility: Math.round((categories.accessibility?.score || 0) * 100),
      lcp: (audits['largest-contentful-paint']?.numericValue || 0) / 1000,
      cls: audits['cumulative-layout-shift']?.numericValue || 0,
      tbt: audits['total-blocking-time']?.numericValue || 0,
    };
  } finally {
    await chrome.kill();
  }
}

export async function collectLighthouseMetrics(url) {
  const mobile = await runSingleLighthouse(url, 'mobile');
  const desktop = await runSingleLighthouse(url, 'desktop');
  return { mobile, desktop };
}
