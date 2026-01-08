import { URL } from 'node:url';

const TRAILING_SLASH_REGEX = /\/$/;

export function normalizeUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    throw new Error('Merci de fournir une URL pour lancer un audit.');
  }

  let candidate = rawUrl.trim();
  if (!candidate) {
    throw new Error('Merci de fournir une URL pour lancer un audit.');
  }

  if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`;
  }

  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error('Le format de l\'URL est invalide.');
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Seuls les protocoles HTTP et HTTPS sont pris en charge.');
  }

  if (!parsed.hostname.includes('.')) {
    throw new Error('Merci de fournir un nom de domaine complet (par exemple exemple.com).');
  }

  parsed.hash = '';
  const normalized = parsed.toString();
  if (normalized === 'https://' || normalized === 'http://') {
    throw new Error('Impossible de lancer l\'audit sans nom de domaine.');
  }

  if (normalized.endsWith('/') && parsed.pathname === '/' && !parsed.search) {
    return normalized.slice(0, -1);
  }

  return normalized.replace(/(?<=https?:\/\/[^/]+)\/$/, '');
}

export const getOriginFromUrl = (url) => {
  const parsed = new URL(url);
  return parsed.origin;
};

export const buildAbsoluteUrl = (origin, path = '/') => {
  if (!origin) {
    throw new Error('Origin manquant pour construire une URL absolue.');
  }
  return new URL(path, origin).toString().replace(TRAILING_SLASH_REGEX, '');
};
