export const CHROME_FLAGS = [
  '--headless=new',
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--disable-gpu',
  '--disable-setuid-sandbox',
];

export const CTA_KEYWORDS = [
  'contact',
  'devis',
  'devis gratuit',
  'acheter',
  'commander',
  'reserver',
  'reservation',
  'book',
  'quote',
  'pricing',
  'demo',
  'demonstration',
  'call',
  'appel',
  'rappel',
  'essai',
  'essayer',
  'try',
  'start',
  'en savoir plus',
  'learn more',
  'subscribe',
  'abonnez',
  'abonnement',
  'inscription',
  'signup',
  'connect',
  'talk to us',
  'get started',
  'join',
  'download',
];

export const AUDIT_NAVIGATION_TIMEOUT = Number(process.env.AUDIT_NAVIGATION_TIMEOUT ?? 45000);
export const MAX_AI_TEXT_LENGTH = Number(process.env.AUDIT_AI_TEXT_LIMIT ?? 7000);
export const DEFAULT_VIEWPORT = { width: 1366, height: 768 };
