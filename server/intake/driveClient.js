import fs from 'node:fs';
import path from 'node:path';
import { google } from 'googleapis';

const DRIVE_SCOPES = ['https://www.googleapis.com/auth/drive.file'];

function resolveKeyPath() {
  const keyPath = process.env.GOOGLE_SERVICE_ACCOUNT_KEY_PATH;
  if (!keyPath) {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_KEY_PATH is not defined.');
  }
  const absolute = path.isAbsolute(keyPath) ? keyPath : path.resolve(process.cwd(), keyPath);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Service account key not found at ${absolute}`);
  }
  return absolute;
}

const auth = new google.auth.GoogleAuth({
  keyFile: resolveKeyPath(),
  scopes: DRIVE_SCOPES,
});

const drive = google.drive({ version: 'v3', auth });

export async function uploadFileToDrive({ filePath, name, mimeType }) {
  if (!process.env.INTAKE_DRIVE_FOLDER_ID) {
    throw new Error('INTAKE_DRIVE_FOLDER_ID is not configured.');
  }

  const fileMetadata = {
    name,
    parents: [process.env.INTAKE_DRIVE_FOLDER_ID],
  };

  const media = {
    mimeType,
    body: fs.createReadStream(filePath),
  };

  const response = await drive.files.create({
    requestBody: fileMetadata,
    media,
    fields: 'id, name, webViewLink, webContentLink',
    supportsAllDrives: true,
  });

  return response.data;
}
