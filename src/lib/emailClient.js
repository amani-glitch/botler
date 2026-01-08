const EMAIL_ENDPOINT = import.meta.env.VITE_AUDIT_EMAIL_URL || '/api/audit/email-report';

export async function sendAuditReportEmail(payload) {
  try {
    await fetch(EMAIL_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    console.error('Audit email failed', error);
  }
}
