import type { NextConfig } from 'next';

// GITHUB_PAGES=true builds the static preview for
// https://shamiaali28.github.io/encouraging-lives-website (see .github/workflows/pages.yml).
// Without it, it's a normal Next.js build (for a server host such as Netlify at launch).
const isGitHubPages = process.env.GITHUB_PAGES === 'true';
const REPO_PATH = '/encouraging-lives-website';

const nextConfig: NextConfig = isGitHubPages
  ? {
      output: 'export',
      basePath: REPO_PATH,
      assetPrefix: REPO_PATH,
      trailingSlash: true,
      images: { unoptimized: true },
      // Static export can't run server actions, so the call-back form talks to
      // a stand-in that says "this is a preview" (see email.actions.preview.ts).
      turbopack: {
        resolveAlias: {
          '@/actions/email.actions': './src/actions/email.actions.preview.ts',
        },
      },
    }
  : {};

export default nextConfig;
