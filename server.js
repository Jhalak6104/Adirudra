// Entry point: load data, start the HTTP server.
//
// No top-level await in this file: Hostinger's LiteSpeed runner (lsnode.js) loads the
// entry with require(), which fails on ES modules that use top-level await. Everything
// async therefore happens inside main().
import { config } from './src/config.js';
import { createDb } from './src/db.js';
import { createApp } from './src/app.js';
import { createSiteStore } from './src/site.js';
import { createSettingsStore } from './src/settings.js';

async function main() {
  const db = createDb(config.dataDir);
  await db.load();

  const siteStore = createSiteStore(config.dataDir);
  await siteStore.load();

  const settingsStore = createSettingsStore(config.dataDir);
  await settingsStore.load();

  const app = createApp(db, siteStore, settingsStore);
  const server = app.listen(config.port, () => {
    console.log(`Adirudra catalogue running at http://localhost:${config.port}`);
    console.log(`Admin panel:            http://localhost:${config.port}/admin${config.admin.password ? '' : '  (disabled: set ADMIN_PASSWORD)'}`);
    console.log(`Data directory:         ${config.dataDir}`);
  });

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => server.close(() => process.exit(0)));
  }
}

main().catch((err) => {
  // Printed to the app's log in hPanel. The usual cause is a data/ directory the app
  // can't write to, or a missing dependency (redeploy so the build runs npm install).
  console.error('Failed to start the catalogue:', err && (err.code || ''), err && err.message);
  console.error(err);
  process.exit(1);
});
