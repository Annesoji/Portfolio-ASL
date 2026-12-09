#!/usr/bin/env node
/**
 * Lance scripts/kb/check-kb.ts avec Vite.
 *
 * Le contenu du portfolio utilise des imports propres à Vite (`fichier.md?raw`, `import.meta.glob`).
 * Vite charge donc le script exactement comme il charge le site : ce qui est vérifié est ce qui est affiché.
 */
import { createServer } from 'vite';

const server = await createServer({
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
});
let code = 0;
try {
  ({ exitCode: code } = await server.ssrLoadModule('/scripts/kb/check-kb.ts'));
} catch (error) {
  console.error(error);
  code = 1;
} finally {
  await server.close();
}
process.exit(code);
