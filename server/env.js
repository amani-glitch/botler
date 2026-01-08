import fs from 'node:fs';
import path from 'node:path';
import { config as loadEnv } from 'dotenv';

const rootDir = process.cwd();

const baseEnv = path.join(rootDir, '.env');
if (fs.existsSync(baseEnv)) {
  loadEnv({ path: baseEnv, override: false });
}

const envName = process.env.AUDIT_ENV || process.env.NODE_ENV || 'development';
const specificEnv = path.join(rootDir, `.env.${envName}`);
if (fs.existsSync(specificEnv)) {
  loadEnv({ path: specificEnv, override: true });
}
