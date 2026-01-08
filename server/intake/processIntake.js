import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import archiver from 'archiver';
import { downloadGcsObject } from './storageClient.js';
import { uploadFileToDrive } from './driveClient.js';
import { runDeepsearch } from './deepsearch.js';
import { ensureDir, slugify, writeJson, safeUnlink } from './utils.js';

function createJobDirectories(baseDir) {
  const dirs = {
    root: baseDir,
    assets: path.join(baseDir, 'assets', 'uploads'),
    content: path.join(baseDir, 'content'),
  };
  Object.values(dirs).forEach((dir) => ensureDir(dir));
  return dirs;
}

async function downloadUploads(uploads = [], assetsDir) {
  const downloaded = [];
  for (const file of uploads) {
    if (!file.bucket || !file.objectName) {
      continue;
    }
    try {
      const savedPath = await downloadGcsObject({
        bucket: file.bucket,
        objectName: file.objectName,
        destinationDir: assetsDir,
        preferredName: file.originalName,
      });
      if (savedPath) {
        downloaded.push({ ...file, localPath: savedPath });
      }
    } catch (error) {
      console.warn(`[Intake] unable to download ${file.objectName}`, error.message);
    }
  }
  return downloaded;
}

function zipFolder({ sourceDir, outputPath }) {
  return new Promise((resolve, reject) => {
    const archive = archiver('zip', { zlib: { level: 9 } });
    const output = fs.createWriteStream(outputPath);

    output.on('close', () => resolve(outputPath));
    archive.on('error', (err) => reject(err));

    archive.pipe(output);
    archive.directory(sourceDir, false);
    archive.finalize();
  });
}

export function createIntakeJob(payload) {
  return async () => {
    const submittedAt = new Date();
    const slug = slugify(payload.lead?.clientName || payload.lead?.email || 'client');
    const dateStamp = submittedAt.toISOString().split('T')[0];
    const jobDir = path.join(os.tmpdir(), `intake-${slug}-${submittedAt.getTime()}`);
    const packageRoot = path.join(jobDir, 'package');
    const dirs = createJobDirectories(packageRoot);

    try {
      // Download assets
      await downloadUploads(payload.uploads, dirs.assets);

      // Run Deepsearch
      let deepsearchResult = null;
      try {
        deepsearchResult = await runDeepsearch(payload);
      } catch (error) {
        console.warn('[Intake] Deepsearch failed', error);
      }

      if (deepsearchResult) {
        if (deepsearchResult.type === 'json') {
          if (deepsearchResult.data) {
            writeJson(path.join(dirs.content, 'deepsearch.json'), deepsearchResult.data);
          } else if (deepsearchResult.raw) {
            fs.writeFileSync(path.join(dirs.content, 'deepsearch-raw.txt'), deepsearchResult.raw, 'utf8');
          }
        } else if (deepsearchResult.type === 'text' && deepsearchResult.data) {
          fs.writeFileSync(path.join(dirs.content, 'deepsearch-report.md'), deepsearchResult.data, 'utf8');
        }

        if (deepsearchResult.manusPrompt) {
          fs.writeFileSync(path.join(dirs.content, 'manus-prompt.txt'), deepsearchResult.manusPrompt, 'utf8');
        }
      }

      // Zip everything
      const zipName = `${slug}_${dateStamp}.zip`;
      const zipPath = path.join(jobDir, zipName);
      await zipFolder({ sourceDir: dirs.root, outputPath: zipPath });

      let driveResult = null;
      try {
        driveResult = await uploadFileToDrive({
          filePath: zipPath,
          name: zipName,
          mimeType: 'application/zip',
        });
      } catch (error) {
        console.error('[Intake] Drive upload failed', error);
        throw error;
      }

      console.log('[Intake] package ready', {
        client: payload.lead?.clientName || payload.lead?.email,
        driveFileId: driveResult?.id,
        driveLink: driveResult?.webViewLink || driveResult?.webContentLink,
      });
    } finally {
      safeUnlink(jobDir);
    }
  };
}
