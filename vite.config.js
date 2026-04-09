import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const fallbackRepo = 'arict';

  return {
    plugins: [react()],
    base: mode === 'production' ? `/${repoName || fallbackRepo}/` : '/',
  };
});
