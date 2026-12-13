import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const process:
  | {
      env?: Record<string, string | undefined>;
    }
  | undefined;

export default defineConfig(({ command }) => {
  const env = process?.env ?? {};
  const isGitHubActions = Boolean(env.GITHUB_ACTIONS);
  const customBase = env.VITE_BASE_PATH?.trim();

  // Use '/portfolio/' when building for GitHub Actions on OmPrasad22/portfolio,
  // or '/' for local development unless VITE_BASE_PATH overrides it.
  const base =
    customBase && customBase.length > 0
      ? customBase.startsWith('/')
        ? customBase
        : `/${customBase}`
      : command === 'build' && isGitHubActions
        ? '/portfolio/'
        : '/';

  return {
    base,
    plugins: [react(), tailwindcss()]
  };
});