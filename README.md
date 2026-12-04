# Polo / Digital Workspace

English-language developer portfolio for Polo, built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide. The site uses a static export with a light default and a locally saved dark-mode preference.

## Local development

Use Node.js 24 and npm. Run these commands from the portfolio directory.

~~~sh
npm ci
npm run dev
~~~

Open the local address printed by Next.js. To test the static export, run:

~~~sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium --only-shell
npm run test:browser
~~~

For an existing Chromium browser, set `POLO_BROWSER_CHANNEL` to `chrome` or `msedge` and skip the browser install.

## Maintenance

- `src/projects.ts` defines the featured order, status, technologies, repositories, and case-study summaries.
- `src/app/projects/[slug]/page.tsx` renders detail pages and holds the extended CopyTrade case study.
- `src/app/site.css` holds the shared light and dark palette, responsive layout, and reduced-motion styles.
- `public/projects/` holds authentic portfolio images. See [asset provenance](ASSETS.md).
- `scripts/browser-check.mjs` checks the generated export. See [verification](VERIFICATION.md).

Use confirmed public URLs, and set a project’s demo URL only after checking it is playable. Verify CI against the current main commit before citing its result. Keep private source and project credentials outside the portfolio.

## GitHub Pages

Publish to the account-level repository `zfen0061-lang/zfen0061-lang.github.io`. It serves routes and application assets from the domain root. Select **GitHub Actions** in **Settings → Pages → Source**. Push the reviewed files to `main` and run **Portfolio Pages** manually if the source setting was enabled after the push. Check the deployment job and open its environment URL to verify the root, a direct access to a project route, and the sitemap. Set `NEXT_PUBLIC_SITE_URL` during builds if the site moves to another origin.

The GitHub profile README goes in the separate public profile repository `zfen0061-lang/zfen0061-lang`.

[GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
