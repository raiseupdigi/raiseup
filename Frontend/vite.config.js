import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// In development, serve /api/contact with the same handler Vercel uses in production.
const devApi = (env) => ({
  name: 'dev-api',
  configureServer(server) {
    Object.assign(process.env, env);
    server.middlewares.use('/api/contact', async (req, res) => {
      const { default: handler } = await server.ssrLoadModule('/api/contact.js');
      return handler(req, res);
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return { plugins: [react(), devApi(env)] };
});
