import express from 'express';
import { runAudit } from './audit/runAudit.js';
import intakeRouter from './intake/router.js';
import { sendAuditReportEmail } from './email/gmailClient.js';

const DEFAULT_TIMEOUT = Number(process.env.AUDIT_TIMEOUT_MS ?? 240000);
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
};

const buildContentSecurityPolicy = () => {
  const directives = [
    "default-src 'self'",
    "script-src 'self' https://chatbot-bestoftours.fly.dev https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://chatbot-bestoftours.fly.dev",
    "img-src 'self' data: https://chatbot-bestoftours.fly.dev",
    "font-src 'self' https://fonts.gstatic.com data:",
    "connect-src 'self' https://chatbot-bestoftours.fly.dev https://www.google-analytics.com https://fonts.googleapis.com https://fonts.gstatic.com",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'"
  ];
  return directives.join('; ');
};

export function createServer() {
  const app = express();

  app.use(express.json({ limit: '10mb' }));

  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      const method = req.method;
      const url = req.originalUrl || req.url;
      const status = res.statusCode;
      console.log(`[AuditServer] ${method} ${url} -> ${status} (${duration}ms)`);
    });
    next();
  });

  app.use((req, res, next) => {
    Object.entries(SECURITY_HEADERS).forEach(([header, value]) => {
      res.setHeader(header, value);
    });
    if (!res.getHeader('Content-Security-Policy')) {
      res.setHeader('Content-Security-Policy', buildContentSecurityPolicy());
    }
    next();
  });

  app.use((req, res, next) => {
    const allowedOrigin = process.env.AUDIT_ALLOW_ORIGIN;
    if (allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    }
    if (req.method === 'OPTIONS') {
      return res.sendStatus(204);
    }
    return next();
  });

  app.get('/api/audit/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/audit', async (req, res) => {
    res.setTimeout(DEFAULT_TIMEOUT);

    const { url, language = 'fr', persona = {} } = req.body || {};
    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'Merci de fournir une URL valide.' });
    }

    try {
      const report = await runAudit(url, language, persona);
      return res.json(report);
    } catch (error) {
      console.error('[Audit] erreur:', error);
      return res.status(500).json({
        error: error.message || 'Audit impossible. Verifiez que votre site est accessible.',
      });
    }
  });

  app.use('/api/intake', intakeRouter);
  app.post('/api/audit/email-report', async (req, res) => {
    const { recipient, firstName, language = 'fr', pdfBase64, summary } = req.body || {};
    if (!recipient || !pdfBase64) {
      return res.status(400).json({ error: 'Recipient and attachment are required.' });
    }
    try {
      await sendAuditReportEmail({
        to: recipient,
        firstName,
        language,
        pdfBase64,
        summary,
      });
      return res.json({ status: 'sent' });
    } catch (error) {
      console.error('[Audit] email error', error);
      return res.status(500).json({ error: 'Impossible d\'envoyer le rapport par email.' });
    }
  });

  return app;
}
