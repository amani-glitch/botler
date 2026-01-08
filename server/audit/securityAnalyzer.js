import https from 'node:https';
import { URL } from 'node:url';

const HEADER_KEYS = {
  hsts: 'strict-transport-security',
  xContentTypeOptions: 'x-content-type-options',
  xFrameOptions: 'x-frame-options',
  contentSecurityPolicy: 'content-security-policy',
};

const USER_AGENT = 'Botler360-Audit/1.0 (+https://www.botler360.com)';

function scoreFromPresence(presentCount, total) {
  if (!total) {
    return 0;
  }
  return Math.round((presentCount / total) * 100);
}

function fetchHeaders(url) {
  return fetch(url, {
    method: 'HEAD',
    redirect: 'follow',
    headers: { 'User-Agent': USER_AGENT },
  });
}

function getCertificateDetails(targetUrl) {
  return new Promise((resolve) => {
    try {
      const parsed = new URL(targetUrl);
      const requestOptions = {
        host: parsed.hostname,
        port: parsed.port || 443,
        method: 'GET',
        rejectUnauthorized: false,
      };

      const req = https.request(requestOptions, (res) => {
        const certificate = res.socket.getPeerCertificate();
        const now = Date.now();
        let valid = false;
        let daysLeft = 0;

        if (certificate && certificate.valid_to) {
          const expiry = new Date(certificate.valid_to).getTime();
          valid = expiry > now;
          daysLeft = Math.max(0, Math.round((expiry - now) / (1000 * 60 * 60 * 24)));
        }

        res.destroy();
        resolve({ valid, daysLeft });
      });

      req.on('error', () => resolve({ valid: false, daysLeft: 0 }));
      req.end();
    } catch {
      resolve({ valid: false, daysLeft: 0 });
    }
  });
}

export async function analyzeSecurity(url) {
  const httpsActive = url.startsWith('https://');
  let sslInfo = { valid: false, daysLeft: 0 };
  let headerPresence = {
    hsts: false,
    xContentTypeOptions: false,
    xFrameOptions: false,
    contentSecurityPolicy: false,
  };

  if (httpsActive) {
    sslInfo = await getCertificateDetails(url);
  }

  try {
    let response = await fetchHeaders(url);
    if (!response.ok && response.status === 405) {
      response = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        headers: { 'User-Agent': USER_AGENT },
      });
    }

    if (response && response.headers) {
      headerPresence = {
        hsts: Boolean(response.headers.get(HEADER_KEYS.hsts)),
        xContentTypeOptions: response.headers.get(HEADER_KEYS.xContentTypeOptions)?.toLowerCase() === 'nosniff',
        xFrameOptions: Boolean(response.headers.get(HEADER_KEYS.xFrameOptions)),
        contentSecurityPolicy: Boolean(response.headers.get(HEADER_KEYS.contentSecurityPolicy)),
      };
    }
  } catch {
    // Headers unavailable -> keep defaults
  }

  const presentCount = Object.values(headerPresence).filter(Boolean).length;
  const headerScore = scoreFromPresence(presentCount, Object.keys(headerPresence).length);
  const sslScore = sslInfo.valid ? 100 : 0;
  const httpsScore = httpsActive ? 100 : 40;

  const securityScore = Math.round((headerScore * 0.4) + (sslScore * 0.4) + (httpsScore * 0.2));

  return {
    httpsActive,
    sslValid: sslInfo.valid,
    sslDaysLeft: sslInfo.daysLeft,
    headers: headerPresence,
    securityScore,
  };
}
