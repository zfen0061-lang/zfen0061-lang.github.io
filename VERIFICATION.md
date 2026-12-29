# Portfolio verification

Tested with Node.js 24.19.0, npm 11.17.0, Next.js 16.5.0 and Playwright 1.65.2 using local Chrome on Windows.

## Repeatable checks

| Check | Coverage |
| --- | --- |
| `npm run lint -- --max-warnings 0` | ESLint across the application and test scripts |
| `npm run typecheck` | TypeScript with no emit |
| `npm run build` | Static export with two document languages and a custom 404 |
| `npm run test:browser` | [Production browser check](scripts/browser-check.mjs) against the exported files |

The browser check walks the sitemap, resolves local links and fragments, decodes images, and checks headings, language, descriptions and canonical URLs. It exercises 320, 390, 768, 980 and 1,440 pixel widths, including single-column project pages on phones. Set `POLO_QA_SCREENSHOTS` to a directory outside the repository to capture representative pages.

## What the browser test exercises

- Both language versions link to the CSV KeyCheck and pytest-rollcall demos. The test verifies the sample counts, release links and public feedback templates.

- All 15 case studies linked directly from each homepage and six measurable engineering highlights.
- Star counts attributed to upstream repositories, linked pull requests and a separate merged filter.
- Public reading paths for all eight private case studies, with the repository address separated from the primary action. The FrameCue case contains no video, embedded player, release link or screenshot.
- English and Chinese navigation, deep links, combined filters, search, empty results, reset, keyboard dismissal, a persisted theme and reduced motion.
- Ledger arithmetic, financial source selection and the unsupported résumé claim in the three independent fictional examples.
- Retrieval depth, editor draft preservation and idempotent retries in the engineering notes.
- The playable Ocean Conquest build, a missing route, and reading project details with JavaScript disabled.
- Network errors, page exceptions, off-site requests during portfolio rendering and broken local files.

The external links were checked separately. Third-party uptime, access to locked repositories, real trading and private application behavior are outside the browser test. The examples illustrate design decisions. They do not execute production workloads.
