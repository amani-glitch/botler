import path from 'node:path';
import { google } from 'googleapis';

const GMAIL_SCOPES = ['https://www.googleapis.com/auth/gmail.send'];

function resolveKeyPath() {
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH;
  if (!keyPath) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_KEY_PATH n\'est pas configuré.');
  }
  return path.isAbsolute(keyPath) ? keyPath : path.resolve(process.cwd(), keyPath);
}

function getAuthClient() {
  if (!process.env.EMAIL_IMPERSONATE_USER) {
    throw new Error('EMAIL_IMPERSONATE_USER doit être défini pour envoyer des emails.');
  }
  return new google.auth.GoogleAuth({
    keyFile: resolveKeyPath(),
    scopes: GMAIL_SCOPES,
    clientOptions: {
      subject: process.env.EMAIL_IMPERSONATE_USER,
    },
  });
}

function encodeMessage(message) {
  return Buffer.from(message)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export async function sendAuditReportEmail({ to, firstName, language = 'fr', pdfBase64, summary }) {
  const auth = await getAuthClient();
  const gmail = google.gmail({ version: 'v1', auth });

  const fromEmail = process.env.EMAIL_FROM || process.env.EMAIL_IMPERSONATE_USER;
  const fromName = process.env.EMAIL_FROM_NAME || 'Botler 360';
  const boundary = 'botler_audit_boundary';
  const subject =
    language === 'en'
      ? 'Your Botler 360 website audit'
      : 'Votre audit automatisé Botler 360';

  const intro =
    language === 'en'
      ? `Hello ${firstName || ''},<br /><br />Here is your automated website audit.`
      : `Bonjour ${firstName || ''},<br /><br />Voici votre audit automatisé.`;

  const outro =
    language === 'en'
      ? 'Need help applying those insights? Reply to this email and we’ll handle everything for you.'
      : 'Besoin d’aide pour appliquer ces recommandations ? Répondez à cet email et nous nous occupons de tout.';

  const highlights = summary
    ? `<p style="margin-top:12px;margin-bottom:12px;">${summary}</p>`
    : '';

  const htmlBody = `${intro}${highlights}<p>${outro}</p>`;

  const message = [
    `From: ${fromName} <${fromEmail}>`,
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    '',
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: 7bit',
    '',
    htmlBody,
    '',
    `--${boundary}`,
    'Content-Type: application/pdf; name="botler-audit.pdf"',
    'Content-Transfer-Encoding: base64',
    'Content-Disposition: attachment; filename="botler-audit.pdf"',
    '',
    pdfBase64.replace(/([^\0]{76})/g, '$1\n'),
    `--${boundary}--`,
  ].join('\n');

  await gmail.users.messages.send({
    userId: 'me',
    requestBody: { raw: encodeMessage(message) },
  });
}
