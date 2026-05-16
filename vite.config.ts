import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Actions sets GITHUB_PAGES_BASE=/your-repo-name/ for project pages.
 * Local dev: leave unset → relative `./` (fine for Render, previews).
 * User/org site at https://USER.github.io (repo USER.github.io): set base to `/` in the workflow.
 */
const base = process.env.GITHUB_PAGES_BASE?.trim() || './';

export default defineConfig({
  plugins: [react()],
  base,
});
