import path from 'node:path';
import { Storage } from '@google-cloud/storage';
import { ensureDir } from './utils.js';

const storage = new Storage({
  keyFilename: process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH
    ? path.resolve(process.cwd(), process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH)
    : undefined,
});

export async function downloadGcsObject({ bucket, objectName, destinationDir, preferredName }) {
  if (!bucket || !objectName) {
    return null;
  }
  const file = storage.bucket(bucket).file(objectName);
  const safeName = preferredName || path.basename(objectName);
  const destinationPath = path.join(ensureDir(destinationDir), safeName);
  await file.download({ destination: destinationPath });
  return destinationPath;
}
