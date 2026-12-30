import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const VALID_AUTH_DOMAIN_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

function buildCsp(isServe: boolean, rawAuthDomain: string): string {
  const trimmed = rawAuthDomain.trim();
  if (trimmed && !VALID_AUTH_DOMAIN_RE.test(trimmed)) {
    throw new Error(`Invalid VITE_FIREBASE_AUTH_DOMAIN for CSP frame-src: "${trimmed}"`);
  }
  const firebaseFrameOrigin = trimmed ? `https://${trimmed}` : '';
  const frameSources = ['https://accounts.google.com', firebaseFrameOrigin]
    .filter(Boolean)
    .join(' ');

  if (isServe) {
    return [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://apis.google.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://*.googleusercontent.com",
      "font-src 'self'",
      "connect-src 'self' ws: wss: http://localhost:* http://127.0.0.1:* https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com",
      `frame-src ${frameSources}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');
  }

  return [
    "default-src 'self'",
    "script-src 'self' https://apis.google.com",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com",
    `frame-src ${frameSources}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

function cspPlugin(): Plugin {
  let activeCsp = buildCsp(false, '');
  return {
    name: 'ff7doc-strict-csp',
    configResolved(config) {
      const envAuth =
        (typeof config.env?.VITE_FIREBASE_AUTH_DOMAIN === 'string'
          ? config.env.VITE_FIREBASE_AUTH_DOMAIN
          : '') ||
        process.env.VITE_FIREBASE_AUTH_DOMAIN ||
        '';
      activeCsp = buildCsp(config.command === 'serve', envAuth);
    },
    transformIndexHtml(html) {
      return html.replace('__CSP__', activeCsp);
    },
  };
}

export default defineConfig({
  base: '/FFVII-DoC-Guide/',
  plugins: [react(), cspPlugin()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('firebase') &&
            !dep.includes('weapons-data') &&
            !dep.includes('extra-missions-data') &&
            !dep.includes('achievements-data') &&
            !dep.includes('encyclopedia-reference'),
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
            return 'firebase';
          }
          if (id.includes('src/data/weaponsData')) {
            return 'weapons-data';
          }
          if (id.includes('src/data/extraMissionsData')) {
            return 'extra-missions-data';
          }
          if (id.includes('src/data/achievementsData')) {
            return 'achievements-data';
          }
          if (id.includes('src/data/encyclopediaData')) {
            return 'encyclopedia-reference';
          }
          if (
            id.includes('node_modules/react') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/scheduler')
          ) {
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
});
