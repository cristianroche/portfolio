# Pre-production engineering audit

- **Date:** December 7, 2026
- **Branch:** `feature/professional-portfolio`
- **Recommendation:** **Not ready for production**

## Executive summary

The Next.js portfolio passed lint and typecheck. A production Webpack build rendered all nine published pages and the custom 404, delivered the exact downloadable resume, and produced working social image endpoints. Simulated production and preview builds emitted the expected canonical URLs and HTML indexing directives.

The repository's default production build fails in this environment when a Turbopack CSS worker attempts to bind a port. The intended release build still needs to pass in the target CI/Vercel environment. npm reports three high-severity advisories in the production dependency tree. Their runtime reachability is unverified. Chrome confirmed mobile Lighthouse performance below 95 on every sampled route, low-contrast case-study text, a case-study deep link obscured by the header, and an extra web resume print page. The downloadable resume is already two pages.

## Validation results

| Command or check | Result |
|---|---|
| `git status --short --branch`, `git diff --name-only`, `rg --files` | 64 status entries before the audit, covering the in-progress Angular-to-Next migration, including an existing untracked audit report. The requested report was refreshed in place. Application source, dependency manifests and configuration were preserved. |
| `npm run lint` | Exit 0, no diagnostics. |
| `npm run typecheck` | Exit 0, no diagnostics. |
| `npm run build` | Exit 1 with sandbox and escalated execution. Turbopack 16.5.0 failed to create a CSS worker while binding a port for `src/app/globals.css` (OS error 1). Neither run reached static generation. Logs were written to `/tmp/next-panic-19d8c9b254830907616b4458eb919fce.log` and `/tmp/next-panic-506775fc2d7bb7b83f29301401c1686f.log`. |
| `npm run build -- --webpack` | Exit 0 from the workspace, compiled in 21.4 s, passed build-time TypeScript and generated 20 framework-reported static pages. Used solely as a diagnostic and production QA build. |
| `npm run start -- --hostname 127.0.0.1 --port 4387` | Served the Webpack production output. Next warned to use the standalone entry point for packaged standalone output. |
| Isolated build repeats with production and preview env | Both Webpack builds exited 0 and generated 20 static pages each outside the sandbox. The sandboxed attempts failed parsing the TypeScript worker's empty `--showConfig` output. Temporary copies symlinked installed dependencies and emitted a warning about 27 traced files outside the standalone root. Both copies served via `next start` using the installed dependencies. |
| `npm audit --json`, `npm audit --omit=dev --json` | Initial registry lookup failed with `EAI_AGAIN`. Escalated registry queries completed and returned nonzero due to 7 total findings (5 high, 1 moderate, 1 low), including 3 high in the production tree. |
| Puppeteer, Chrome, axe-core, Lighthouse | Chrome 158.0.8127.88, Puppeteer Core 24, axe-core 4.14.1 and Lighthouse 12.8.2 measured the local production build. Audit tools were installed under `/tmp` after approval, with one deprecated OpenTelemetry package warning from that temporary tool install. |
| `pdfinfo`, `pdfdetach`, `pdftotext`, `pdftoppm` | Verified PDF page counts and publication metadata, extracted text, and visually inspected the downloaded and browser-generated documents. |

Node 20.19.6 and npm 10.8.2 were used. The workspace uses npm lockfile v3 with Next.js 16.5.0, React 19.3.1, TypeScript 5.9.3, ESLint 9.39.5 and Tailwind 4.3.5 installed. Spare optional/extraneous packages appeared in `npm ls --depth=0`. Build repeatability was shown for Webpack with the existing install. A fresh lockfile-only install, default Turbopack reproducibility, and actual Vercel infrastructure were outside the verified results.

## Functional and responsive results

The following **12 URLs were rendered at each of the eight widths** (96 direct browser visits). Viewport height was 900 CSS px for the route matrix. Nine public routes returned 200: `/`, `/about`, `/work`, `/work/patitas-seguras`, `/work/factoryfix`, `/work/k4connect`, `/resume`, `/insights`, and `/contact`. `/audit-missing`, `/work/audit-missing` and `/insights/audit-missing` returned 404 and displayed “This page isn’t available.” The empty Insights registry has no published article to open.

| CSS width | Header observed | Overflow and images |
|---:|---|---|
| 320 | Mobile | No document-width overflow or failed image decodes |
| 375 | Mobile | Same checks passed |
| 390 | Mobile | Same checks passed |
| 430 | Mobile | Same checks passed |
| 768 | Mobile | Same checks passed |
| 1024 | Desktop | Same checks passed |
| 1440 | Desktop | Same checks passed |
| 1920 | Desktop | Same checks passed |

Reference screenshots at 320, 390 and 1440 covered Home, Patitas Seguras and Resume. Visual review found a much taller Patitas title at 320 px, a stacked homepage and resume timeline on small screens, and preserved portrait proportions. No clipping appeared in those views. The 390 px 404 footer bottom was 453 px within the 900 px viewport, leaving a large blank area below it. Geometry and image decoding were checked across the matrix. Detailed visual review was sampled.

- Mobile drawer opened and closed on selection. Back returned to the original Patitas fragment URL and Forward returned to About. Desktop active states appeared on the corresponding top-level pages. Both menus missed the Work current-section indicator on case studies.
- No unexpected console errors, page errors, hydration errors or recorded request failures occurred in the route matrix. Console messages for deliberately missing routes were expected.
- The Contact email link points to the published address via `mailto:`. A configured mail client and message delivery were outside testing. LinkedIn URLs are consistent across the inspected pages. LinkedIn returned HTTP 999 to headless Chrome, so profile visibility to a normal signed-out visitor is unverified. All 11 unique root-relative URL targets returned 200, including the case-study fragment whose target exists in the HTML.
- `/resume.pdf` returned HTTP 200, `application/pdf`, 92,324 bytes, exactly matching the source file. The download link suggests `Cristian_Roche_Executive_Resume.pdf`. The Print Resume button called `window.print()` in a browser click check with a print spy. Chrome A4 PDF generation at 390 and 1440 px produced three pages at both widths. The tail of the document occupies the top of page three. The OS print dialog and physical printers were outside scope.

Evidence (local audit files): [responsive overview](/tmp/portfolio-audit-evidence/web-overview.png), [sticky-header capture](/tmp/portfolio-audit-evidence/sticky-anchor-390.png), [404 at 390 px](/tmp/portfolio-audit-evidence/404-390.png), [download and browser print comparison](/tmp/portfolio-audit-evidence/pdf-overview.png), [raw browser matrix](/tmp/portfolio-audit-evidence/browser.json).

## Accessibility results

**Automated.** axe-core ran WCAG 2.0, 2.1 and 2.2 A/AA rules at 390 and 1440 px on all nine public pages and a custom 404 (20 scans). It reported label-in-name mismatches on the two shared logo links, contrast violations on Patitas Seguras and FactoryFix at both widths, a desktop About contrast warning on decorative progression indices, and prohibited ARIA on four Resume markers. Decorative indices use `aria-hidden`; assess the WCAG decorative exception before remediation. Lighthouse accessibility scoring uses a different rule set and returned 100 on pages flagged by the separate axe scans.

**Manually reviewed and interaction-tested.** The shared layout sets English document language and renders banner, main and footer landmarks. Page-level headings have an H1, and the sampled content hierarchy, image alternatives, and decorative treatment generally support navigation. At mobile width, Tab reached the visible skip link with a solid outline. Enter and a subsequent Tab moved into Home content in Chrome. The disclosure exposed its expanded state, its control measured 40 × 40 CSS px, and Tab entered the navigation. Drawer links measured 274 × 46 CSS px at 390 px. Escape left it open and focus on the first link. The Chromium accessibility tree exposed the named mobile navigation and expected landmarks and headings on Patitas. The Home document computed `scroll-behavior: auto` when reduced motion was emulated. A 200% text-size stress check at 768 px on Home, Patitas, Resume and Contact found no horizontal document overflow. This check changed text font sizes in the DOM. Native browser zoom, exhaustive focus/touch-target checks, full screen-reader testing and every text/background state remain unverified. The accessibility findings are mapped to the [WCAG 2.2 standard](https://www.w3.org/TR/WCAG22/).

## Performance results

Three Lighthouse runs per route/profile, 30 runs total. Each table cell is the median of three runs. Lighthouse default mobile emulation and desktop screen emulation with desktop throttling parameters were used against the production Webpack server without a configured public origin. Transfer is in KiB, timing in seconds except TBT in milliseconds. Target scores in order are 95 / 100 / 100 / 100. Local results are lab measurements. Real-user CWV and INP field data are unavailable.

| Route | Profile | Perf / A11y / BP / SEO | FCP s | LCP s | Speed Index s | TBT ms | CLS | KiB |
|---|---|---|---:|---:|---:|---:|---:|---:|
| / | Mobile | 68 / 100 / 100 / 66 | 0.95 | 4.31 | 1.05 | 721 | 0 | 628 |
| / | Desktop | 99 / 100 / 100 / 66 | 0.27 | 0.88 | 0.35 | 48 | 0 | 683 |
| /work/patitas-seguras | Mobile | 77 / 96 / 100 / 66 | 0.92 | 4.07 | 0.92 | 397 | 0 | 561 |
| /work/patitas-seguras | Desktop | 99 / 96 / 100 / 66 | 0.27 | 0.86 | 0.28 | 43 | 0 | 687 |
| /resume | Mobile | 81 / 94 / 96 / 63 | 0.91 | 3.91 | 0.91 | 323 | 0 | 552 |
| /resume | Desktop | 100 / 94 / 100 / 63 | 0.26 | 0.78 | 0.29 | 44 | 0 | 584 |
| /insights | Mobile | 79 / 100 / 100 / 63 | 0.92 | 3.92 | 0.92 | 366 | 0 | 549 |
| /insights | Desktop | 100 / 100 / 100 / 63 | 0.26 | 0.78 | 0.27 | 49 | 0 | 581 |
| /contact | Mobile | 78 / 100 / 100 / 63 | 0.92 | 3.92 | 0.92 | 394 | 0 | 546 |
| /contact | Desktop | 100 / 100 / 100 / 63 | 0.27 | 0.78 | 0.27 | 49 | 0 | 580 |

One extra run per route/profile against the production-origin fixture scored SEO **100 on all ten runs**. Other sub-scores corroborated the baseline, including mobile Resume Best Practices 96 due to small text. [Configured Lighthouse run log](/tmp/portfolio-audit-evidence/lh-configured.ndjson).

- Both locally preloaded fonts transferred about 371 KiB combined, of which Inter was 344 KiB. Shared script transfer was approximately 145 to 149 KiB and shared CSS about 15 KiB compressed. On one Home mobile sample, the two largest shared chunks transferred about 130 KiB combined and RSC fetches about 17 KiB. This establishes transfer cost. A trace breakdown of hydration versus framework boot and prefetch cost remains open.
- The homepage portrait variant transferred about 18 KiB from `/_next/image`, despite its roughly 2 MB source. Patitas mobile did not request images during the representative Lighthouse initial view, consistent with deferred loading below the fold. Desktop transferred about 97 KiB of Patitas images in the representative run. Across deliberate browser scroll-independent decode checks, all observed image assets loaded.
- Home mobile was the noisiest performance result (scores 62, 68 and 73, with concurrent audit activity during early runs). All mobile medians missed the target. CLS stayed at zero. Fonts and script execution are measured candidates for investigation. LCP causation, unused CSS/JS coverage, and the timing impact of the shared stylesheet were unverified.
- Lighthouse page requests were first-party. Static HTML hit the prerender cache (`s-maxage=31536000`), PDF was revalidatable (`public, max-age=0`), and RSS was cached for an hour. Vercel edge cache and field performance remain untested. Raw lab data is available in [the Lighthouse run log](/tmp/portfolio-audit-evidence/lh.ndjson).

## Architecture and code quality

- `src/app` owns App Router routing, root layout, metadata, 404, OG images, robots, sitemap and RSS. The six named pages and three case studies are static in the build. Case studies use static params. RSS is the dynamic request-time handler. Unknown case/insight slugs returned 404. Route parameter types follow the installed Next.js async params API.
- Typed data in `src/data/portfolio.ts`, `patitas-seguras.ts`, and `professional-development.ts` drives reusable page, timeline and technical diagram components. Site identity and canonical handling are centralized. Page metadata sometimes repeats descriptions and positioning strings across the root layout, homepage and profile. Keeping the independent marketing copy is viable if the owner validates it together at release.
- Client boundaries are desktop navigation, mobile navigation, Resume print and the Insights catalog. The catalog is unnecessary on the current no-article state and is conditionally rendered on publication. Major page shells and display content remain server-rendered. Shared navigation embeds separate URL-matching rules in each client component.
- Tailwind 4 is integrated through PostCSS. `globals.css` combines tokens, page CSS, responsive rules, print and successive typography overrides in roughly 80 KiB of raw source. Print and accessibility changes have the clearest immediate benefit. A wholesale CSS or component rewrite has no demonstrated release value.
- Strict TypeScript, isolated modules and bundler resolution are enabled. `skipLibCheck` excludes dependency declaration checks. ESLint uses Next Core Web Vitals and TypeScript rules and contains two old Angular ignore paths. No current unit or E2E suites or test script were found. The internal roadmap, old Angular data, working screenshots under `resources` and duplicate portraits have different roles and warrant inventory before cleanup.
- `@next/mdx` integration and the typed explicit registry are appropriate for code-reviewed local articles. The MDX packages are wired through the Next integration even though their names do not occur in page source. No direct dependency was established as safely removable. The unpublished template and roadmap are outside `public`. Source applies published-only accessors to listings, static params, sitemap, feed and OG lookups. The empty registry and missing route were exercised. Actual draft exclusion with a fixture and future populated article rendering remain unverified.

## Security, privacy, SEO and deployment

- npm production-tree advisories affect transitive `braces@3.0.2`, `immutable@4.3.4` and `picomatch@2.3.1`. The complete audit also covers `@babel/core`, `browserslist`, `flatted` and `micromatch`. Dependency presence alone does not establish exposure.
- `.env.example` exposes only the public canonical origin setting. No credential-like values were identified in inspected current source/configuration. JSON-LD escapes `<` during serialization and parsed successfully in the response HTML. Compiled MDX is trusted repository code. Links opening a new tab use `noreferrer` in the tested shared destinations. The local homepage exposed `x-powered-by`, with no application-set CSP, HSTS, Referrer-Policy, Permissions-Policy, or nosniff observed on that response. The reviewed 404s exposed no stack trace. Vercel headers and production error handling were outside testing.
- The downloaded PDF is tagged, selectable, two A4 pages, and contains the published city, email and LinkedIn. Text review found no personal telephone or street address. `pdfdetach` identified one embedded Content Credentials attachment, with C2PA/OpenAI provenance strings present. The attachment's full provenance and signature were outside the audit.
- Both simulated Vercel contexts used reserved `.invalid` fixture origins. All nine production HTML responses had unique titles and descriptions, matching absolute canonical and OG URLs, absolute OG/X images, and parseable JSON-LD. The production robots file allowed crawling and listed the sitemap. The sitemap contained the nine URLs. RSS parsed, had the expected origin, and had no items. The preview used its own host even with a production origin set, emitted `noindex, nofollow, noarchive` on all nine pages, and allowed robots to fetch them. No localhost appeared in either configured HTML sample. In the no-origin build, robots disallowed crawling, the sitemap was empty, and the RSS link fell back to `http://localhost:4387/insights`.
- The favicon, SVG icon and 180 × 180 Apple icon returned expected types. Root and three case-study OG endpoints returned 1200 × 630 PNGs. An unknown article OG route returned 404. Article sharing remains untested until an approved MDX article exists.
- README documents the Vercel preset, build and environment variable. Installed Next requires Node ≥20.9.0. Select and exercise a Vercel-supported Node major, use the npm lockfile in CI, and check whether Vercel system vars are exposed before relying on the URL fallback. No production domain was supplied. Local Inter and Plus Jakarta Sans WOFF2 files include licenses and avoid external font delivery dependencies. The OG generator ran locally using Next's bundled font. Current `next/image` assets are local and require no remote pattern configuration. Standalone packaging details differ from the Vercel preset. [Vercel Node runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables).

## Content consistency

- Home, About, the resume and metadata consistently describe 16+ years and engineering leadership with hands-on CTO experience. Contact and the PDF describe full-time international/remote availability. Titles and principal dates align for Patitas Seguras (October 2023 to present), FactoryFix (March 2022 to September 2023), GlobalLogic (January 2011 to March 2022) and Belatrix (January 2010 to January 2011). K4Connect is presented as a GlobalLogic client and the four-to-eight team growth matches the PDF.
- Patitas is presented as an MVP pet care marketplace. The PDF's six-person initial team, provider registration count and estimated week-to-one-or-two-days AI-assisted example are broadly consistent with the case-study scope. The registration card uses “PetLovers,” while the case outcomes and resume use “pet care providers.” Confirm the cohort and as-of date. Technical outcomes across FactoryFix, GlobalLogic/K4Connect and Patitas are consistent in the reviewed materials. Independent evidence of employer and product claims was outside this audit.
- The supplied history follows a 2009 Systems Engineer degree at UTN. README documents the old Angular 2004–2010 education range and the older split of FactoryFix titles/dates. Current Anthropic/Udemy groupings and self-directed study match the PDF at a summary level. “Introduction to Claude Tag” is unpublished and absent from the inspected PDF and site. Confirm the final editorial wording without changing professional claims.

## Findings

### A-01 — High-severity production dependency advisories

- **Severity:** P1. **Category:** Security. **Affected:** `package-lock.json`.
- **Evidence and actual behavior:** The production-only npm audit reported high advisories for `braces`, `immutable` and `picomatch`. All are transitive. Deployment reachability was not established.
- **Expected:** High-severity issues are resolved or individually reviewed and accepted based on reachability and mitigation.
- **Recommended solution:** Inspect locked ancestry and the deployment trace, then update compatible dependencies or record an approved exception.
- **Complexity:** Medium. **Acceptance:** Production audit has zero unresolved high/critical findings or each remaining finding has a reviewed exception. Lint, typecheck and the target build pass.

### A-02 — Default release build is unverified

- **Severity:** P1, release gate. **Category:** Build. **Affected:** `npm run build`, `src/app/globals.css` processing.
- **Evidence and actual behavior:** Both default builds stopped at the same worker port denial. Webpack built and rendered the portfolio successfully.
- **Expected:** The default production command completes from a clean npm lockfile install on the chosen CI/Vercel Node runtime.
- **Recommended solution:** Run the default build on the target runtime with normal worker networking, preserve logs, and diagnose further only if the failure reproduces there.
- **Complexity:** Low for verification, medium if reproduced. **Acceptance:** Clean `npm ci`, lint, typecheck and default build pass. Smoke the emitted pages, assets and dynamic feed.

### A-03 — Mobile loading and main-thread budget missed

- **Severity:** P1. **Category:** Performance. **Affected:** All five Lighthouse routes, especially Home.
- **Evidence and actual behavior:** Mobile medians 68–81, LCP 3.91–4.31 s, TBT 323–721 ms. Shared fonts total about 371 KiB and scripts about 145–149 KiB. Desktop medians 99–100.
- **Expected:** Median mobile and desktop Lighthouse performance ≥95 per sampled route under the agreed lab profile.
- **Recommended solution:** Trace LCP candidate discovery and main-thread tasks. Measure a Latin Inter subset or narrower preload policy against actual glyph coverage, and profile framework startup, client boundaries and link prefetch before changing them.
- **Complexity:** Medium. **Acceptance:** Three controlled repetitions per route/profile meet the score target without visual, glyph, CLS or desktop performance regressions.

### A-04 — Case-study supporting text fails contrast

- **Severity:** P1. **Category:** Accessibility, WCAG 1.4.3. **Affected:** Patitas Seguras and FactoryFix, `src/app/globals.css`.
- **Evidence and actual behavior:** axe measured 4.1:1 for small `#64748b` text on `#e8eff8` in Patitas evolution and FactoryFix architecture and ingestion diagrams at 390 and 1440 px. Lighthouse scored Patitas accessibility 96.
- **Expected:** Normal-size informative text has at least 4.5:1 contrast.
- **Recommended solution:** Adjust the affected text/background combination and verify equivalent diagram labels. Review the 2.36:1 About sequence indices separately for decorative status.
- **Complexity:** Low. **Acceptance:** All affected informative text passes contrast in manual sampling and axe. Patitas Lighthouse accessibility reaches 100.

### A-05 — Real deployment origin and preview asset indexing

- **Severity:** P1, release gate. **Category:** SEO/deployment. **Affected:** `src/data/site.ts`, tags, robots, sitemap, RSS, preview PDF.
- **Evidence and actual behavior:** With reserved fixture hosts, production canonical/OG/RSS were correct and preview HTML had noindex. The unset origin yielded empty sitemap, blocked robots and request-host RSS. The simulated preview PDF was publicly retrievable with no `X-Robots-Tag`. Actual preview protection and final origin are unknown.
- **Expected:** Final production pages are indexable on the agreed HTTPS origin. Preview pages and public preview documents stay out of search.
- **Recommended solution:** Configure the real origin or verify the Vercel fallback. Confirm deployment protection for previews or add preview-specific indexing headers for downloadable documents. Decide the intended feed behavior without a canonical origin.
- **Complexity:** Low to medium. **Acceptance:** Validate live canonical and share URLs, sitemap, RSS and robots on the actual production host. Verify a preview's HTML noindex and protected or explicitly noindex PDF response. No localhost appears in configured public output.

### A-06 — Resume semantics and mobile text size

- **Severity:** P2. **Category:** Accessibility and responsive readability. **Affected:** `/resume`, `ResumePage.tsx`, `globals.css`.
- **Evidence and actual behavior:** Lighthouse and axe flagged four `aria-label` attributes on generic timeline spans. Lighthouse also identified an H1-to-H3 jump into work history. Mobile Best Practices was 96, with `font-size` reporting 11.5 px highlight text and additional 9–11 px copy.
- **Expected:** Logical section headings, valid ARIA, and easily readable, zoomable mobile text.
- **Recommended solution:** Give work history a semantic H2, make redundant dots decorative or expose meaningful status as text, and increase mobile body text while testing reflow.
- **Complexity:** Low to medium. **Acceptance:** Valid markers, navigable headings, axe issues cleared, mobile Best Practices and Accessibility reach 100, and 320 px and 200% text tests retain content and actions.

### A-07 — Brand link name omits its visible label

- **Severity:** P2. **Category:** Accessibility, WCAG 2.5.3. **Affected:** `Header.tsx`, `Footer.tsx`, all public routes.
- **Evidence and actual behavior:** Both links visibly say “CR.” but expose “Cristian Roche home” as the accessible name. axe flagged both at each sampled route and width.
- **Expected:** The accessible name contains the visible text for naming consistency and voice navigation.
- **Recommended solution:** Include the visible monogram in the name and retain understandable home context.
- **Complexity:** Low. **Acceptance:** Axe label-in-name passes and the computed names include the visible label on both links.

### A-08 — Navigation loses current section and covers a deep link

- **Severity:** P2. **Category:** Functional accessibility. **Affected:** Shared menus, `/work/*`, `#ai-assisted-engineering`.
- **Evidence and actual behavior:** Neither navigation marks Work current on child case studies. With reduced motion enabled and fonts settled, the Patitas fragment landed at approximately 0 px. The heading started at 52 px under a 68 px header on mobile and 63 px under a 76 px header on desktop. Escape left the mobile drawer expanded and focus on About.
- **Expected:** Case studies retain selected Work context, targeted headings are visible and keyboard users can dismiss the drawer predictably.
- **Recommended solution:** Share the active-section rule between menu variants and distinguish section context from exact `aria-current=page`. Give fragment targets sticky-header offset. Support Escape with focus return as a disclosure usability improvement.
- **Complexity:** Low to medium. **Acceptance:** Verify all three case studies from both menus, direct and in-page fragment jumps at mobile and desktop, and Tab/Escape behavior without focus loss.

### A-09 — Browser print creates a sparse third page

- **Severity:** P2. **Category:** Functional/print. **Affected:** `/resume`, print rules in `globals.css`.
- **Evidence and actual behavior:** Chromium A4 print produced three pages from both viewport sizes. At the start of pages two and three, text continues from prior content, and page three contains only the end of the learning section and a note.
- **Expected:** Readable, complete two-page web resume where practical.
- **Recommended solution:** Adjust print-only section spacing, flow and break rules while keeping body text readable. Preserve the independently approved downloadable PDF.
- **Complexity:** Medium. **Acceptance:** Two visually inspected readable A4 pages with no clipped or orphaned text, complete resume content, and unchanged download behavior.

### A-10 — Public resume provenance and professional wording need owner review

- **Severity:** P2. **Category:** Content/privacy. **Affected:** `public/resume.pdf`, Patitas case and resume copy, legacy education and role records.
- **Evidence and actual behavior:** One PDF C2PA Content Credentials attachment is shipped. The Patitas metric card says “PetLovers” while outcome and resume copy say “pet care providers.” README documents conflicting historical education and FactoryFix records.
- **Expected:** Authorized download metadata and one owner-approved meaning and date for each professional claim.
- **Recommended solution:** Confirm the attachment is intentional, reconcile cohort wording and exact as-of date, and obtain owner sign-off on the documented source discrepancies.
- **Complexity:** Low. **Acceptance:** Owner approves PDF metadata and contact disclosure, and written claims map to approved titles, dates, team sizes and metrics across surfaces.

### A-11 — Targeted release regression checks are missing

- **Severity:** P2. **Category:** QA and maintainability. **Affected:** `package.json`, routes and editorial metadata.
- **Evidence and actual behavior:** Lint, typecheck and build are the project gates. No existing automated production route, SEO, print/download or published-only Insights regression suite was found.
- **Expected:** Critical deployment behavior can be rechecked consistently after ordinary code or content changes.
- **Recommended solution:** Add a small production smoke suite and a fixture for draft/published filtering, with no broad framework rollout.
- **Complexity:** Medium. **Acceptance:** CI covers public status codes, custom 404, exact PDF response, critical navigation, origin/indexing, and drafts excluded from list, route, sitemap and feed.

### A-12 — Local headers and standalone instructions need a target-runtime check

- **Severity:** P3. **Category:** Hosting hardening. **Affected:** `next.config.ts`, README and Vercel project settings.
- **Evidence and actual behavior:** `next start` served the full local build with a standalone warning. No application header baseline is configured, and the local homepage sends `x-powered-by`. Physical packaging and hosted edge behavior are distinct concerns.
- **Expected:** Documented deployment and startup paths with deliberate, verified headers on the hosted response.
- **Recommended solution:** Confirm Vercel preset and Node/npm settings. If standalone is distributed, test its required static folders and entry point. Review baseline headers at the edge and test any CSP in report-only mode with Next.js and Vercel before enforcing it.
- **Complexity:** Low to medium. **Acceptance:** Repeatable hosted smoke test, agreed headers, and documented standalone invocation if supported.

### A-13 — 404 footer stops midway down the viewport

- **Severity:** P3. **Category:** Visual polish. **Affected:** Shared layout and custom 404.
- **Evidence and actual behavior:** At 390 × 900 the footer ends at 453 px on 404. At all matrix widths the 404 footer ended above the viewport bottom.
- **Expected:** Short error pages have intentional empty-space treatment consistent with the rest of the site.
- **Recommended solution:** If the intended design anchors the footer on short pages, use a viewport-height shell and flexible main region.
- **Complexity:** Low. **Acceptance:** Compare 404 and regular pages at all requested widths, with the short-page footer placement approved and no clipping or added overflow.

## Release recommendation

**Not ready for production.** The default build has not passed, three production-tree high advisories await disposition, and the real deployment origin and preview settings remain unverified. Confirmed accessibility and mobile performance issues also miss the requested quality thresholds. The fallback production build confirms that the main routes, custom 404, image pipeline, print action, download and configured SEO output are available for remediation testing. No confirmed P0 application defect was established.

## Proposed remediation plan

1. **Build and dependency gate (A-01, A-02).** Reproduce a clean install and default build on target Node/Vercel, triage advisories and require a passing build plus smoke tests.
2. **Deployment controls (A-05, A-12).** Verify final canonical origin, protected preview assets, actual robots/SEO and headers on the intended platform.
3. **Accessible navigation and resume (A-04, A-06–A-09).** Fix contrast, names, heading structure, mobile text, exact keyboard/fragment behavior and A4 pagination. Verify with paired manual and automated checks.
4. **Performance (A-03).** Profile mobile LCP and tasks, measure font/runtime changes independently, and repeat the five-route, two-profile median suite.
5. **Content, regression coverage, polish (A-10, A-11, A-13).** Obtain editorial and PDF review, add focused release checks, and decide short-page footer treatment separately.

## Audit boundaries

No deploy, commit, push, app code changes, project dependency changes, or automatic security fixes were made. Browser observations apply to the local Webpack production build, and simulated preview findings apply before any Vercel deployment protection. The previous untracked audit report was copied to [the local evidence directory](/tmp/portfolio-audit-evidence/previous-report.md) before refreshing the requested report.
