# Phase 4 — Content consistency and regression testing

- **Date:** December 7, 2026
- **Branch:** `feature/professional-portfolio`
- **Scope:** A-10 and A-11 in the [pre-production audit](../pre-production-audit.md). Prior work is recorded in [Phase 1](phase-01-build-security.md), [Phase 2](phase-02-accessibility-functional.md) and [Phase 3](phase-03-performance.md).

## Executive summary

The current site and downloadable resume agree on the principal titles, employment periods, education, professional experience and contact details. Patitas Seguras needs editorial sign-off on the label for its registration total and on whether to name New Relic in the public case study. The PDF contains a provenance attachment and XMP dates from 2013. Both findings are documented for owner review. The application's professional content and PDF were left unchanged.

The production regression suite uses Node's test runner with externally provisioned Puppeteer Core and axe-core. It runs the default Turbopack build and a second isolated build to exercise a published article and a draft. It requires no changes to the project's dependencies.

## Professional content audit

| Area | Current evidence |
|---|---|
| Homepage and About | Both describe 16+ years and engineering leadership with hands-on CTO experience. Their titles and trajectory align with `src/data/portfolio.ts`, the resume, and the site identity in `src/data/site.ts`. |
| Work and employment | Patitas CTO & Co-owner is October 2023–present. FactoryFix Engineering Manager & Team Lead is March 2022–September 2023. GlobalLogic Team Lead & Full-stack Developer is January 2011–March 2022, with GlobalLogic identified as the employer and K4Connect as its client. Belatrix SF Java Developer is January 2010–January 2011. The current resume formats agree on these periods. The K4Connect engagement has no separately confirmed dates. |
| Case studies and achievements | FactoryFix describes shared design direction, hands-on NestJS subscription implementation, automated migration from Stripe subscription management to Maxio, and team ATS/REST integration work. K4Connect describes growth from four to eight, technical delivery across four interfaces, and team practices spanning testing, CI/CD and mentorship. Patitas identifies an initial six-person multidisciplinary startup, technology leadership and personal engineering contributions. Summaries vary by medium. No confirmed conflicting team-size claim appeared in the current public surfaces. |
| Stacks and course records | The technical stacks are compatible summaries of the work described in the case studies and resume. The education record is Systems Engineer at Universidad Tecnológica Nacional, 2009. The website and PDF group approved Anthropic and Udemy courses and describe the ongoing engineering leadership study as self-directed. Course attendance and completion are presented separately from formal certification. The unconfirmed course stays unpublished. |
| Contact and availability | The site, PDF and structured data use the same professional email, LinkedIn profile and Mendoza location. Home, Resume and Contact describe full-time availability. Contact explicitly says the new full-time position would be the primary professional commitment and Patitas work would continue outside working hours. The PDF states remote international availability and omits the personal-time explanation. |
| Insights, SEO and JSON-LD | The live registry is empty. No public article makes an additional professional claim. Page metadata and Person structured data use the current name, professional title, email, LinkedIn, Mendoza and UTN. The isolated suite validates rendered metadata and JSON syntax. |

### Confirmed discrepancies and owner decisions

1. **Patitas adoption wording.** The case-study narrative and metric card use “169 registered PetLovers” with December 2026. The case-study outcome, online resume and PDF use “169 registered pet care providers.” Confirm whether those labels are interchangeable for this cohort, approve one public label, and confirm the as-of date before synchronizing surfaces. The case study explicitly distinguishes registrations from active or paying customers, transactions, revenue growth and product-market fit. The audited materials do not describe the cohort as verified users.
2. **New Relic omission.** The case study describes application instrumentation and performance investigations without naming the tool. The PDF likewise describes instrumentation without vendor attribution. The supplied clarification identifies New Relic for application observability and performance monitoring. If the owner wants public disclosure, approve placement in the case-study performance section and use that limited description. The two Mixpanel references remain confined to legacy FactoryFix tool lists. No Patitas Mixpanel claim was found.
3. **Legacy source history.** README records the old FactoryFix split and education range of 2004–2010. The public materials consistently follow the supplied combined FactoryFix period and 2009 graduation year. The legacy January 2023 FactoryFix role transition is a finer breakdown and should only be republished if explicitly confirmed. No revision to the current public dates is indicated solely by the old files.
4. **Implementation versus plans.** Patitas lists onboarding, listings/geolocation, booking, messaging, notifications, payments and identity verification as implemented work. The case study marks availability management and reviews as status to confirm. The identity-verification capability does not establish the verification status of the 169 registrations. The registration wizard time comparison remains a personal estimate. Keep the measured scope and attribution if copy is edited.

## Downloadable PDF and privacy

`public/resume.pdf` is 92,324 bytes, PDF 1.7, with two A4 pages and selectable text. Both pages were rendered and visually inspected. Poppler identified a tagged, unencrypted document without forms, PDF JavaScript or suspicious structures. It contains email and LinkedIn link annotations that match the website. Its extracted content shows the public city and professional contact details. No personal phone number or street address was found in the PDF text or inspected metadata. The unused legacy Angular data includes a phone field outside `public`. Do not promote it to the site. If distributing raw standalone artifacts, review bundled source separately from public HTTP exposure.

The XMP metadata includes title **Executive Resume**, the author's published name, Writer and a LibreOffice producer/version. The creation, modification, metadata and Dublin Core dates read **2013-12-23**, which predates the described work and courses. The source of those dates is unverified. The single embedded **Content Credentials** attachment contains C2PA structures and OpenAI provenance/signing identifiers. A cryptographic validation of that manifest or an attribution of how the resume was generated was outside the evidence.

**Owner decision.** Keep the approved PDF and provenance, or authorize a fresh export with reviewed metadata. If authorized, start from the approved editable resume. Preserve exact wording, two-page A4 layout, selectable and tagged text, and functional mail and LinkedIn annotations. Set an intentional title, author and accurate export metadata. Treat any decision to preserve, regenerate, or omit Content Credentials as explicit because a fresh export or metadata rewrite can change provenance and signature validity. Inspect both pages and compare the extracted text, links and attachments before publishing. No PDF modification was made.

## Testing architecture

The project previously had lint, typecheck and build scripts. No Next.js test runner configuration or suite existed. Node's built-in runner plus the previously provisioned Puppeteer Core 24.43.1 and axe-core 4.14.1 cover Chromium and WCAG A/AA checks. A second automation framework would duplicate that coverage. Puppeteer drives installed Chromium and axe applies rules to rendered pages. Poppler's existing `pdfinfo` validates printing page counts and A4 geometry. `package.json` only adds `test:e2e`. `package-lock.json` and dependencies are unchanged.

If provisioning a new audit runner, Puppeteer Core and axe-core serve browser control and rule checks, respectively. Maintenance consists of updating the pinned tool versions deliberately alongside Chromium and periodically reviewing their advisories. Keep the tools outside application dependencies and use Chromium's sandbox on normal hosts. This run reused the existing tool directory. No installation was performed. The README has the separate-prefix installation example and environment setup.

- `tests/e2e/run.mjs` copies the checked working files and installed dependencies to a temporary directory, runs the default build and serves the packaged output on loopback. The second run adds one published and one draft MDX fixture to the copied registry, sets simulated preview env variables, and builds again. No fixture is added to the owner workspace.
- `tests/e2e/tools.mjs` and `support.mjs` share tool resolution, page setup, role locators and public route expectations.
- `routes.test.mjs` exercises status, headings, internal links and fragments, unexpected browser errors, visible images and shell behavior at 320, 390, 768 and 1440 px. Axe runs all nine pages and the custom 404 at 390 and 1440 px.
- `navigation.test.mjs` covers desktop and mobile navigation, Work selected-section styling on all cases, exact-page semantics, selecting a link, dismissal and focus restoration, skip focus and sticky-header fragment alignment.
- `resume.test.mjs` checks the served file signature, headers, contents, browser download, print invocation, print visibility and A4 page counts at mobile and desktop widths.
- `seo.test.mjs` checks canonical and Open Graph URLs, unique metadata, valid JSON-LD, sitemap, robots, RSS and OG responses. The catalog, sitemap and feed determine published coverage dynamically. The known fixtures prove draft exclusion independently of the live registry. Production and preview use reserved `.invalid` origins.

### Publishing defect reproduced by the fixtures

The first populated build failed while prerendering `/insights`. The catalog is a Client Component and received the whole published record, including its server-side MDX render function. The empty live registry had hidden this defect. The fix projects the fields displayed by the catalog at the server boundary and narrows its prop type accordingly. Article pages still consume the MDX on the server, and the fixture test verifies its rendered body. Only `src/components/pages/InsightsPage.tsx` and `src/components/pages/InsightCatalog.tsx` changed in the application. The registry and all professional content remain intact.

See [README](../../README.md) for execution, Chromium and Poppler requirements, and artifact handling.

## Execution results

| Validation | Result |
|---|---|
| `npm run lint` and `npm run typecheck` | Passed after the catalog boundary change. |
| Default `npm run build` | Passed for the normal and fixture builds with Next.js 16.5.0 Turbopack. Next reported 20 and 22 generated static pages, respectively. The two existing Insights filesystem tracing warnings remain. |
| `npm audit --omit=dev` | Zero reported production vulnerabilities. The lockfile is byte-for-byte unchanged from Phase 3. |
| `npm run test:e2e` | **11 passed, 0 failed, 0 skipped.** The normal suite passed 10 tests in 38.0 s. The preview fixture suite passed one test in 6.0 s. End-to-end elapsed time including both builds and staging was **102.2 s**. |
| Browser and accessibility | Chrome 158.0.8127.88 rendered the nine public routes and custom 404 in 40 responsive visits. No unexpected browser errors, failed images, or horizontal overflow were detected. Axe-core 4.14.1 reported zero violations across 20 scans. Chromium was run without its sandbox in the isolated audit environment. |
| Publishing | The published fixture was generated, listed, rendered from MDX, and included in sitemap, RSS and OG output. The draft and unknown article routes and OG paths returned 404. The preview pages carried noindex and used the reserved preview canonical origin. |
| Resume and asset integrity | Downloaded bytes matched the source file. Chromium produced two A4 pages at 390 and 1440 px. The source PDF SHA-256 remains `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. The Phase 3 Inter subset and other font assets are unchanged, and the normal production HTML retains the subset and Plus Jakarta Sans preloads. |

Runs used Node 20.19.6, npm 10.8.2, Puppeteer Core 24.43.1, and Poppler 22.02.0 in an isolated Linux workspace with the Phase 3 locked dependency installation. An initial lint failure from a helper named like a React hook and an overly literal comparison of equivalent homepage Open Graph URLs were corrected in the tests. The first MDX fixture build exposed the catalog defect described above. [Final suite log](/tmp/portfolio-phase04/final-suite.log).

## Status and Vercel Preview readiness

- **A-10 — Partially resolved.** Public content and the PDF were reviewed. Owner decisions remain on the 169 cohort label and date, New Relic attribution, and whether to keep the current PDF metadata and provenance or approve a fresh export.
- **A-11 — Resolved.** A repeatable production regression suite is documented and passed with a real populated MDX fixture after correcting the catalog boundary.
- **Vercel Preview — Ready for a controlled preview validation from the local build and regression perspective.** The hosted environment, protection, headers and actual origin have yet to be checked. The simulated HTML noindex check does not establish that hosted PDF assets are protected. Review the existing standalone file-tracing warnings before distributing a raw server artifact. Production release still has the owner content decisions and Phase 3 mobile targets to assess. Performance evaluation was deferred to the hosted preview as requested.
- **Remaining manual checks.** Review owner-approved public wording and PDF provenance, test preview access and indexing, and sample external contact actions in a real browser. Browser print coverage is limited to Chromium A4. Automated axe checks are one part of accessibility validation.

Changed files are the seven `tests/e2e/*.mjs` files, the two Insights catalog components, `package.json` for the test script, `README.md` for setup, and this report. No dependencies were installed, no professional claims were changed, and the downloadable PDF was preserved. Nothing was committed, pushed or deployed.
