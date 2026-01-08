import process from 'node:process';
import './env.js';
import { createServer } from './app.js';

const app = createServer();

const DEFAULT_PORT = Number(process.env.AUDIT_SERVER_PORT ?? 5055);
const MAX_RETRIES = 5;

const startServer = (port, attempt = 0) => {
  console.log(`[AuditServer] Booting on port ${port}`);

  const server = app.listen(port, () => {
    console.log(`[AuditServer] Ready on http://localhost:${port}`);
  });

  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && attempt < MAX_RETRIES) {
      const nextPort = port + 1;
      console.warn(
        `[AuditServer] Port ${port} in use, trying ${nextPort} (attempt ${attempt + 1}/${MAX_RETRIES})`,
      );
      startServer(nextPort, attempt + 1);
    } else {
      console.error('[AuditServer] Failed to start server:', error);
      process.exit(1);
    }
  });
};

startServer(DEFAULT_PORT);
