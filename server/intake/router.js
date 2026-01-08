import express from 'express';
import { enqueueJob } from './jobQueue.js';
import { createIntakeJob } from './processIntake.js';

const router = express.Router();

const MAX_UPLOADS = 100;

function normalizeArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return [value];
}

router.post('/lead', (req, res) => {
  const { source = 'contact', lead = {}, form = {}, uploads = [] } = req.body || {};

  if (!lead?.email) {
    return res.status(400).json({ error: 'Lead email is required.' });
  }

  const limitedUploads = normalizeArray(uploads).slice(0, MAX_UPLOADS).map((file) => ({
    bucket: file.bucket,
    objectName: file.objectName,
    originalName: file.originalName,
    size: file.size,
    contentType: file.contentType,
  }));

  const jobPayload = {
    source,
    lead: {
      clientName: lead.clientName || form.entreprise || form.nom || lead.email,
      firstName: lead.firstName || form.prenom || '',
      lastName: lead.lastName || form.nom || '',
      email: lead.email,
      language: lead.language || 'fr',
    },
    form,
    uploads: limitedUploads,
  };

  enqueueJob(createIntakeJob(jobPayload));
  return res.json({ status: 'queued' });
});

export default router;
