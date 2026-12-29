# Polo · Engineering portfolio

[English](https://zfen0061-lang.github.io/) · [中文](https://zfen0061-lang.github.io/zh/) · [Project index](https://zfen0061-lang.github.io/projects/) · [Upstream work](https://zfen0061-lang.github.io/open-source/) · [Interactive notes](https://zfen0061-lang.github.io/engineering/)

This Next.js and TypeScript site exports 40 English and Chinese pages for GitHub Pages. It includes 14 project case studies in each language, a searchable contribution index and six interactive examples. The illustrations, fonts and portfolio scripts are served locally.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Verify a static export

```sh
npm run lint -- --max-warnings 0
npm run typecheck
npm run build
npx playwright install chromium
npm run test:browser
```

An existing Chrome installation can be used by setting `POLO_BROWSER_CHANNEL=chrome` instead of installing Chromium. The browser check starts an ephemeral loopback server for `out/` and shuts it down on completion. [Verification scope](VERIFICATION.md) · [Illustrations and source credits](ASSETS.md)

## Where the content lives

- [Projects](src/projects.ts) pairs each English case with its Chinese translation, access status, stack, workflow, limitations and repository URL. Add a matching illustration under `public/illustrations/`.
- [Upstream contributions](src/contributions.ts) records submitted patches and a dated snapshot of upstream stars. Update the date and all counts together. Confirm the merge in the upstream repository before changing a status. The original PR remains the live record.
- [Project walkthroughs](src/components/walkthroughs.tsx) use small fictional examples. [Engineering notes](src/views/engineering.tsx) link the interactive explanations to their public evidence.
- [Routes](src/app) share views and use separate root layouts for the document language. [The sitemap](src/app/sitemap.ts) generates paired URLs. The default language is English, with Chinese available under `/zh/`.

## Publication boundary

All case studies are public. A lock next to a repository means the code requires authorization. GitHub can return a 404 to other visitors. Some projects may be open-sourced later.

Keep private source, configuration, keys, personal data, internal logs and real account records out of this repository. The portfolio has no runtime dependency on the private applications. All example interactions use local state. The theme preference and the standalone game’s progress use browser storage.

The existing [Pages workflow](.github/workflows/pages.yml) checks pull requests, then builds and deploys the static export on pushes to `main`.
