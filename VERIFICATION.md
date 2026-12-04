# Portfolio verification

## Local checks

Validated on Windows with Node.js 24.19.0, npm 11.17.0, Next.js 16.5.0, and Playwright 1.65.2 using headless Chromium.

| Check | Result |
| --- | --- |
| TypeScript | Passed `npm run typecheck`. |
| ESLint | Passed `npm run lint -- --max-warnings 0`. |
| Production build | Passed `npm run build`. All nine content routes were exported as static HTML. |
| Desktop and mobile | Playwright opened all nine routes at 1440 and 390 px, checked mobile overflow, and also checked the homepage at 320 px. |
| Interactions | Verified project card hover and navigation, first-visit light mode even with a dark OS preference, saved theme across reloads, mobile menu and Escape, reduced motion, and back to top. |
| Project data and profile README | Confirmed the same four unique projects in the requested order and exactly one Polo CopyTrade entry in the README. |
| Assets and SEO | Verified both images decoded, each route had a title, description and canonical URL, the sitemap and robots file resolved, and an unknown route returned 404. |
| GitHub Pages configuration | Passed actionlint and checked that the npm lock includes the Linux and Windows build binaries. |

The Windows build uses worker threads for static rendering after the default worker processes hit a filesystem permission error. Navigation loads route data on demand because the Windows export did not resolve some speculative Next.js segment-prefetch paths on a plain static server.

## Source review

- The GitHub account and its three public project repositories resolved through the GitHub API. The requested profile and account-level Pages repositories returned 404 during this review. Confirm destination ownership and visibility before creating either repository.
- Job Gap Agent V3.4.1 is a local release. The main commit checked was `35a316a9160aa418aad514ba411b522a1063cc31`. Its GitHub Actions job for unit tests and offline evaluations succeeded. The public run and job API did not expose an exact test count. [Release](https://github.com/zfen0061-lang/job-gap-agent/releases/tag/V3.4.1) · [Quality run](https://github.com/zfen0061-lang/job-gap-agent/actions/runs/46494495182)
- Polo CopyTrade source, local tests, limited Binance Futures Demo results, and outstanding exchange checks are documented on the case-study page. Its repository tree had logo assets and no app screenshot. Production starts disarmed and development completed no real-money trading cycle. [README v0.3.0](https://github.com/zfen0061-lang/polo-copytrade/blob/main/README.md) · [Demo verification record](https://github.com/zfen0061-lang/polo-copytrade/blob/main/docs/DEMO_VERIFICATION.md)
- Polaris Quant AI was verified through the authenticated repository connector as private and at project initialization. Its case study uses high-level project information.
- Ocean Conquest’s repository documents JavaScript, Canvas, and Node.js. The current offline game was opened in Chromium and rendered the canvas without a page error. The candidate Pages address returned HTTP 404. [Repository README](https://github.com/zfen0061-lang/ocean-conquest#readme)
- The public account, three project repositories, Job Gap Agent architecture file, release and CI run, and both Polo CopyTrade source documents resolved through the corresponding GitHub API endpoints. Public GitHub HTML requests from the shell timed out, so link targets were checked through the API.

## Deployment

- Passed `actionlint 1.7.12` against the GitHub Pages workflow. The Pages job deploys the static `out/` artifact from `main` and uses environment-scoped deployment permissions.
- Deployment and the public smoke test require the user’s approval to create or push to the destination repositories.
