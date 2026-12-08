# Cristian Roche — Professional Portfolio

Next.js App Router portfolio with typed professional data, statically generated case studies, and a local MDX editorial system for future Insights.

## Local development

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Visit `http://localhost:3000`. Run `npm run lint`, `npm run typecheck`, and `npm run build` before publishing. Copy `.env.example` to `.env.local` when a canonical URL is available and set `NEXT_PUBLIC_SITE_URL` to the exact public production origin (for example, `https://your-configured-host`); do not include a path, query, or fragment. There is no assumed custom domain. On Vercel, production and preview deployment hosts are used as a fallback when this variable is not set. Local development does not emit canonical URLs. Preview deployments are marked `noindex`; production builds without a public URL are also kept out of search results until configured.

## Vercel deployment

Import the repository into Vercel and use the Next.js framework preset. Set `NEXT_PUBLIC_SITE_URL` to the actual production origin when one is configured. Vercel's deployment host is used for previews, which are blocked from indexing. Vercel installs the dependencies and runs the production build.

## Resume and professional development

Portfolio and web resume experience comes from `src/data/portfolio.ts`. Education and verified professional development records live in `src/data/professional-development.ts`; update those typed records when confirmed information changes. The current education entry follows the supplied 2009 graduation year. Existing Angular data has a conflicting 2004–2010 range, documented below.

The course list in `src/data/professional-development.ts` uses the course names and completion dates supplied for this portfolio. Course records support optional credential URLs, IDs, and certificate images; absent values are hidden. Courses are distinct from academic degrees and formal professional certifications. “Introduction to Claude Tag” remains in the typed source as unpublished until its official title is confirmed. Change its `published` flag only after confirmation. The ongoing Engineering Leadership & AI Management initiative is self-directed, not a formal certification.

The current approved executive résumé is `public/resume.pdf`. All download actions use that asset and suggest the filename `Cristian_Roche_Executive_Resume.pdf`. The PDF is selectable text. It was reviewed for contact details; it includes city, email, and LinkedIn, but no personal phone number or residential address. The web résumé mirrors its verified employment history, education, and professional development while retaining semantic HTML and print styling.

## Insights articles

Insights content is local MDX. The public site currently contains no approved articles and therefore shows the editorial introduction rather than sample or placeholder posts. The private topic roadmap is in `internal/editorial/insights-roadmap.md`; it is outside `public/` and is not a publication list.

To prepare an article:

1. Create `content/insights/<slug>.mdx`, using `content/insights/_template.mdx` if useful. Keep the file there rather than under `public/`.
2. Import its compiled MDX component in `src/data/insights.ts` and add a typed `InsightDefinition` to `insightRegistry` with the same slug and `contentPath`.
3. Set a concise title, descriptive summary, one category ID from `src/data/insight-categories.ts`, tags, an ISO `YYYY-MM-DD` publication date, and `draft: true` while the article is under review. Set optional `featured: true` only for an approved article selected for the featured position.
4. Optionally add a valid `updatedDate`, an existing LinkedIn discussion URL, references with HTTPS URLs, or a cover image stored under `public/images/`.
5. Run `npm run lint`, `npm run typecheck`, and `npm run build`. Metadata is checked during static route and sitemap generation. Drafts are excluded from the listing, article static routes, RSS feed, and sitemap.
6. Publish only after approval by setting `draft: false`. The article then becomes eligible for the listing, route, RSS feed, sitemap, related-article links, canonical and Open Graph metadata, and BlogPosting structured data.

Do not add invented dates, opinions, credentials, metrics, confidential details, or LinkedIn links. Add references as `{ title, url }` records and verify each source. Set a LinkedIn discussion only when a real public discussion exists. Reading time is estimated from the MDX source at 200 words per minute.

## Content and source notes

The previous Angular app contains structured work history and skills plus the portrait reused on the site. The old data lists FactoryFix as January 2023–September 2023 for Engineering Manager and March 2022–January 2023 for Team Lead, which conflicts with the supplied March 2022–September 2023 combined role. Education is recorded as 2004–2010 in the old data, while the supplied professional information states graduation in 2009. This portfolio follows the supplied role timeline and degree year. Add certification names only after confirming them against a current resume or approved source.

Case studies describe scope and working practices from verified professional information. The Patitas Seguras section does not present feature status as shipped where implementation has not been verified. The online résumé shares verified experience, education, and professional development data with the current downloadable executive résumé; update both from their reviewed sources when professional details change.

## Architecture

- `src/app` contains App Router routes, metadata, sitemap, robots, and RSS.
- `src/components/layout`, `src/components/pages`, and `src/components/ui` contain shared layout, route sections, and reusable UI.
- `src/data/portfolio.ts` centralizes typed professional content and case studies; `src/data/professional-development.ts` contains education and learning records.
- `src/data/insights.ts` validates article metadata and supplies published-only content to static routes, sitemap, and RSS.
- `content/insights` contains local MDX articles; `internal/editorial` contains non-public editorial planning.
- `public/images` contains the approved portrait and project imagery.
- `src/app/fonts` contains the locally loaded Inter and Plus Jakarta Sans WOFF2 variable fonts and their SIL Open Font Licenses. Inter is from the official `rsms/inter` repository; Plus Jakarta Sans is the official Google Fonts Latin variable subset by Tokotype.
- `src/data/site.ts` centralizes professional and deployment metadata. `NEXT_PUBLIC_SITE_URL` is documented in `.env.example`; configure it to the actual production origin when available.
- `src/app/og` provides branded 1200×630 social image endpoints for the site, case studies, and approved articles. Next.js `ImageResponse` generates the PNGs locally without external font requests. Its bundled Geist font is used because the site's Inter and Plus Jakarta Sans WOFF2 files are not supported by `ImageResponse` (which supports TTF, OTF, and WOFF).

## Production regression tests

Install the application from its lockfile with `npm ci`. Run `npm run test:e2e` with Node, an installed Chromium or Chrome executable, and Poppler's `pdfinfo` on PATH. The suite uses Node's built-in test runner and reuses a separately provisioned Puppeteer Core 24 and axe-core 4 tool directory. This avoids adding browser tools to application dependencies. If tooling needs provisioning, install it in a separate prefix after approval, for example `npm install --prefix /path/to/qa-tools --no-save puppeteer-core@24.43.1 axe-core@4.14.1`. Pin and review tool updates with browser updates.

```sh
E2E_TOOLS_DIR=/path/to/qa-tools CHROME_BIN=/usr/bin/google-chrome npm run test:e2e
```

The suite copies the installed project into a temporary directory, runs the default production build, and serves standalone output on loopback. A second build exercises published and draft MDX fixtures with a simulated preview origin. Both use reserved `.invalid` origins and the suite does not contact external destinations. Generated PDFs are temporary. Set `E2E_KEEP_ARTIFACTS=1` to retain the temporary workspace and PDFs for diagnosis. Allow worker loopback access for Turbopack and the local servers. Keep Chromium's sandbox enabled on normal hosts. On a trusted, isolated test runner where Chromium cannot start with its sandbox, set `E2E_CHROME_NO_SANDBOX=1` for this local suite.

The suite checks routes, navigation, accessibility, layout, downloadable and printed resumes, and search/publication metadata. Axe results cover detectable rules. A4 pagination is verified in Chromium and may differ in other browser print engines or with physical printer settings.
