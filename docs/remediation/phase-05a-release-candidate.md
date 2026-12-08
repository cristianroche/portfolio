# Phase 5A — Release candidate preparation

## Executive summary

**Final staging status.** Screenshot privacy is cleared for the four sanitized derivatives. The release is staged on `feature/professional-portfolio` and remains ready for a protected Vercel Preview with the conditions below.

Vercel documents that a new project's first deployment is classified as Production even when the source is a feature branch. The setup below uses an existing deployment record or a separate inert bootstrap before allowing the portfolio to build. Keep the Preview off production aliases and verify protection for both HTML and static downloads. [Vercel environments](https://vercel.com/docs/deployments/environments).

Reviewed the [pre-production audit](../pre-production-audit.md) and the reports for [build and security](phase-01-build-security.md), [accessibility and functional quality](phase-02-accessibility-functional.md), [performance](phase-03-performance.md), and [content and regression testing](phase-04-content-regression.md). A-03 remains partially resolved and moves to hosted measurement in Phase 5B. The three previously outstanding A-10 content decisions are now owner-approved and applied as documented below.

## Repository review

| Item | Observed state |
|---|---|
| Branch and proposed PR base | `feature/professional-portfolio` → `main`. Local `main`, `origin/main`, `origin/HEAD` and feature HEAD all pointed at `5661345` during review. This uses the local remote-tracking ref. Confirm the current remote tip before opening a PR. |
| GitHub remote | `cristianroche/portfolio`. The local remote inventory has no tracking ref for the feature branch. |
| Effective diff | 34 tracked paths differ from `origin/main`, with 7,119 insertions and 11,417 deletions including lockfile migration. Another 105 untracked files were present before this report. The tracked patch and untracked file inventory are recorded separately because a Git diff alone omits untracked additions. Nothing was staged. [Tracked patch](/tmp/portfolio-phase05a/tracked.patch) · [Untracked inventory](/tmp/portfolio-phase05a/untracked.txt). |
| Application | Angular routes, specs, bootstrap, styles and config are deleted in the worktree. The replacement is Next.js 16.5.0 App Router, React 19, TypeScript, MDX, Tailwind/PostCSS and npm lockfile v3. App Router pages, components, typed data, routes, tests and public assets are currently untracked. |
| Assets and temporary work | Runtime assets live under `public/` and `src/app/fonts/`. `public/` is about 8.1 MiB and `resources/` about 8.3 MiB. Generated `.next/`, `node_modules/` and `tsconfig.tsbuildinfo` are already ignored. Browser traces, generated print PDFs and test staging workspaces are under `/tmp`. The only PDF identified in the release tree is the approved `public/resume.pdf`. |
| Secret and metadata screening | A targeted token/private-key pattern sweep found no matches in the inspected source/configuration and base tree. The only environment file found in the worktree was the blank variable template. This was a targeted check. Pillow found no EXIF tags in the inspected public/resource images. Several screenshots carry creation/software metadata, and image pixels require a separate disclosure review. |

### Files requiring owner review

| Paths | Recommended disposition |
|---|---|
| `src/assets/data/personal_data.json` and remaining `src/assets/` | The old Angular data includes a personal phone field, and the folder holds old JSON and original photos. No current Next application reference was found. The ordinary local Turbopack standalone artifact **included the legacy file**, because the Insights filesystem trace collects broad source paths. Approve retiring these tracked files from the release tree after making an owner-controlled archive. A future removal leaves earlier Git commits intact. Review repository visibility and Git history separately if historical exposure is a concern. |
| `public/images/Cristian_Roche.webp`, `public/images/trabajoRemoto.jpeg` | Byte-identical to the copies in `src/assets/images/`. No active application reference was found. Omit these untracked duplicates from the commit. Files in `public/` are directly servable by path. Keep the in-use `public/images/profile.png`. |
| `resources/` and `internal/editorial/insights-roadmap.md` | Omit from the release commit. The former contains working captures and duplicates of shipped media. The latter is an internal publication plan. Keep owner copies outside the deployment source. |
| `public/images/projects/patitas-seguras/` | Publish only the four sanitized derivatives. The original captures are archived locally outside the public directory. |
| `public/resume.pdf` | Include the owner-approved byte-identical PDF, including its existing XMP metadata and Content Credentials. |
| `.vscode/`, `next-env.d.ts`, local dotenv and `.vercel/` | VS Code settings still reference Angular and localhost:4200. Retire or update them in a separate approved cleanup. Next generates `next-env.d.ts` and recommends ignoring it. The current e2e launcher copies it, so generate it with `npm exec -- next typegen` before local typecheck/e2e on a fresh checkout if the owner excludes it. Keep `.env.example` with its blank value and keep populated dotenv files and CLI link state out of Git. |

## Final code review findings

- **Preview release controls.** App HTML emits `noindex, nofollow, noarchive` in the Preview simulation. Preview robots allows crawling so crawlers can observe the directive. The local standalone response serves the PDF directly and lacks a Preview-specific `X-Robots-Tag`; hosted Vercel protection and edge headers must be checked independently. Keep System Environment Variables enabled so the application can distinguish Preview and use the generated host. [Vercel response headers](https://vercel.com/docs/headers/response-headers).
- **Trace scope.** The two known dynamic filesystem warnings at `src/data/insights.ts:78` and `:84` persist on default Turbopack. The local artifact confirms excess legacy files can be copied. A build from the approved allowlist is the immediate mitigation. Review hosted function sizes and uploaded content before a production handoff. Keep the current trusted-repository MDX policy and the serializable catalog projection fixed in Phase 4.
- **Production-origin edge case.** The only application localhost origin is a development fallback. Explicit loopback is rejected in production. An unconfigured production build suppresses indexing and the sitemap, although RSS can derive its channel URL from the request host. Configure the release origin before permitting Production. Preview-first branching requires the Vercel system variables and an actual Preview deployment classification.
- **Headers and runtime.** No custom security-header policy, authentication layer, middleware or analytics integration was found. Local Next previously emitted `X-Powered-By`; use the hosted pass to verify HSTS, indexing and protection on actual responses. Consider CSP separately after observing hosted requirements. OG images, local Next Image paths, local WOFF2 fonts and the static PDF have no runtime font-service dependency.
- **Maintainability.** Lint and strict TypeScript are the existing required gates. Identified local-only launch config, an older `next/image` priority prop on some paths, and reproducibility drift from absent Node/package-manager pins. None warrants a refactor for this Preview. No debug console calls or debugger statements were found in application code. The locked package set should be installed with `npm ci`. Track ESLint 9 support status separately from this release.

## Initial Phase 5A validation

Validation ran in a temporary checkout assembled from the active source and lockfile, with Node **22.21.1**, npm **10.9.4**, Chrome **158.0.8127.88**, and existing audit tools. The source copy included the tracked legacy assets to test their interaction with tracing. Untracked raw resources and the internal roadmap were left outside the temporary build.

| Command or check | Result |
|---|---|
| `npm ci --no-audit` | Passed from the existing lockfile. Installed 543 packages. npm reported the existing ESLint 9.39.5 support deprecation. |
| `npm run lint` and `npm run typecheck` | Passed. |
| `npm run build` | Passed with Next.js 16.5.0 Turbopack and a reserved production-origin fixture. Generated 20 framework-reported static pages and standalone output. The two known Insights filesystem trace warnings persisted. |
| `npm audit --omit=dev` | Passed with zero production vulnerabilities. |
| `npm run test:e2e` | **11 passed, 0 failed, 0 skipped in 108.1 seconds**, including both builds. Ten tests passed against the ordinary production artifact and one against the populated Preview fixture, which generated 22 static pages. |
| Browser and outputs | The suite exercised all nine public routes and custom 404, four viewports, 20 axe scans, disclosure/keyboard navigation, deep links, byte-identical download and Chromium two-page A4 print. SEO output, OG images, published article routing and draft exclusion passed. |
| Separate allowlist build | A second temporary snapshot excluded `src/assets/`, the two unused public photos, `resources/` and `internal/`. Default Turbopack succeeded with `CI=1`, `VERCEL_ENV=preview` and a reserved generated hostname. Local HTTP checks returned 200 for Home, portrait, PDF, robots, sitemap and RSS, and 404 for both excluded photo URLs and the legacy contact-data path. The legacy contact file was also absent from the allowlisted standalone tree. Home carried HTML noindex and the Preview origin. The PDF was byte-identical and the local response had no `X-Robots-Tag`. [Allowlist build log](/tmp/portfolio-phase05a/allowlist-build.log). |
| Integrity | `public/resume.pdf` SHA-256 remains `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. The Phase 1 npm lockfile and Phase 3 font assets are unchanged. |

The full browser suite applies to the source snapshot. The reduced allowlist was independently built and smoke-checked over HTTP. Re-run the suite on the exact owner-approved commit before the Preview push. Neither the Vercel importer nor hosted authentication and headers were exercised here. Lighthouse was deferred to Phase 5B.

## Vercel configuration

| Setting | Required setup |
|---|---|
| Framework and root | **Next.js**, repository root `.`. Use the native Vercel build output. Leave Output Directory on auto-detect. |
| Node and npm | Select **22.x** to match the local validation major. Use npm with the checked-in `package-lock.json`. Set Install Command to `npm ci` and Build Command to `npm run build`. Vercel manages Node patch versions. |
| Standalone | Retain `output: 'standalone'`. It supports local self-hosting and the regression harness. Vercel should use its native Next.js integration. There is no reason to point the Vercel output directory at `.next/standalone` or configure a custom start command. When testing standalone locally, copy `public` and `.next/static` to the generated layout and launch `node .next/standalone/server.js`. |
| Preview variables | Enable **Automatically expose System Environment Variables**. The app reads Vercel-provided `VERCEL_ENV=preview` and `VERCEL_URL` for the generated hostname. Leave the custom `NEXT_PUBLIC_SITE_URL` unset in Preview. No application secrets or user-managed Preview variables are required. Vercel also provides the Git ref used by the temporary build guard. |
| Production variables | When the owner selects the public origin, set `NEXT_PUBLIC_SITE_URL` for **Production** to its exact HTTPS origin, with no path, query, or fragment. Vercel-provided `VERCEL_ENV=production` and `VERCEL_PROJECT_PRODUCTION_URL` or `VERCEL_URL` provide a fallback. Accept that fallback only after verifying it selects the approved host. A Production origin has yet to be selected. |
| Protection and domains | Use Standard Protection with Vercel Authentication, grant only the approved reviewers, and avoid protection exceptions, bypass links, or custom aliases in this phase. Confirm project visibility and the treatment of PDF and image responses. |

[Vercel Next.js integration](https://vercel.com/docs/frameworks/full-stack/nextjs) · [Build settings](https://vercel.com/docs/builds/configure-a-build) · [Node runtimes](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions) · [System environment variables](https://vercel.com/docs/environment-variables/system-environment-variables) · [Deployment protection](https://vercel.com/docs/deployment-protection).

## Confirmed owner decisions

- **169 registered PetLovers as of December 2026.** The live case-study narrative and metric already used this wording. The case-study outcome and online resume record now use it as well. The retained PDF continues to say “registered pet care providers,” covering the same approved figure and date.
- **New Relic.** The case study now credits New Relic for application observability and performance monitoring at Patitas Seguras. The attribution does not add an implementation or business impact claim.
- **Downloadable resume.** The owner approved retaining the current PDF, including its XMP metadata and Content Credentials. SHA-256 remains `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`.

The real Production origin remains a deployment decision. Use the generated Vercel hostname for the protected Preview.

## Commit strategy and PR draft

Use `main` as the proposed base. The final staging plan recommends the consolidated commit below. Compare the staged diff against the explicit allowlist before seeking commit approval.

**PR title**

`feat(portfolio): prepare the Next.js portfolio for protected Vercel Preview`

**PR description**

> Replaces the legacy Angular resume app with the Next.js professional portfolio. Includes work case studies, a downloadable and printable resume, trusted MDX Insights, SEO routes, local variable fonts, and production regression tests. Covers the completed security and accessibility remediations, the Latin-first Inter transfer improvement, and the fix for populated Insights prerendering.
>
> The review target is a protected Vercel Preview. The approved resume is byte-identical. The current article registry is empty. The test suite uses isolated published and draft examples. Mobile performance and the Production origin need hosted follow-up. The owner-approved Patitas wording and New Relic attribution are applied, and the existing PDF metadata and provenance are retained. Screenshot clearance is required before staging.
>
> Testing and rollback evidence are recorded below. Keep Production promotion outside this review.

### Release checklist and rollback

- [ ] Approve the file manifest and archive/exclude legacy data and unneeded media. Confirm permission for the visible marketplace screenshots.
- [ ] Confirm that the working patch targets the current `origin/main` and record the exact approved commit SHA. Stage and commit only after owner authorization.
- [ ] Verify Node 22.x, npm lockfile install, native Next.js preset, Preview env detection and reviewer-only protection before the feature build.
- [ ] Verify the deployed SHA, Preview classification, signed-out protection, SEO directives and signed-in smoke checks before sharing the URL.
- [ ] Use Phase 5B for hosted mobile performance. Keep Production origin, public copy, PDF disposition, production aliases and promotion as independent decisions.

For a bad Preview, stop sharing it and restore the last approved Preview by deploying its recorded commit from a non-production branch under the same protection. Preserve logs and leave `main` untouched. If this is the first candidate, disable access to that Preview until a corrected SHA is ready. A future Production incident may use Vercel Instant Rollback to an eligible previously served deployment. If none exists, revert the offending commit and rebuild from the last approved source and environment. Verify redirects, canonical, robots and PDF afterward. [Vercel rollback](https://vercel.com/docs/instant-rollback).

## Owner-run Preview deployment instructions

1. **Prepare the branch before connecting it.** Confirm the current remote base. Approve the manifest, resolve the legacy source exclusion, and create the selected commits. Use a clean release checkout and verify `git show --stat --oneline HEAD`. Install the Vercel GitHub App with access to `cristianroche/portfolio` for the intended team. Preserve the existing main branch.
2. **Prepare an empty project first if needed.** Sign in with the current Vercel CLI and select the intended team. Use `vercel project create "$VERCEL_PROJECT_NAME"` with an owner-selected project name. Avoid a GitHub import flow that starts a build immediately. In Project Settings, enable Vercel Authentication with Standard Protection, enable automatic System Environment Variables, and leave domains unassigned. The first-ever deployment is classified as Production, even when targeting Preview. An existing dedicated project with a deployment record can proceed to step 4 after the same settings review. [Project CLI](https://vercel.com/docs/cli/project) · [First deployment policy](https://vercel.com/docs/deployments/environments#first-deployment).
3. **Bootstrap only a new project with no deployment record.** If the owner authorizes the bootstrap, use a disposable directory with harmless content and a forced failing build. These commands are a later owner action. They create a deployment record, and the expected result is a failed build with no portfolio artifact and no domain assigned. Confirm the dashboard shows the failed/canceled record before continuing. A request rejected before record creation does not count. Keep the record in place.

   ```sh
   vercel project update "$VERCEL_PROJECT_NAME" --build-command 'exit 1'
   bootstrap_dir="$(mktemp -d)"
   printf '%s\n' '{"name":"preview-bootstrap","private":true}' > "$bootstrap_dir/package.json"
   printf '%s\n' 'Preview setup placeholder' > "$bootstrap_dir/index.html"
   vercel deploy "$bootstrap_dir" --project "$VERCEL_PROJECT_NAME" --prod --skip-domain
   ```

   Confirm the CLI's project/team selection before submitting. `--skip-domain` requires `--prod` and keeps automatic domain promotion off for the bootstrap. [Deploy flags](https://vercel.com/docs/cli/deploy#skip-domain).

4. **Configure the actual portfolio build.** Set the Next.js preset, Node 22.x, npm install/build commands from the configuration table, and automatic output detection. Restore the Build Command from the bootstrap to `npm run build`. Keep the Production branch as `main` and turn off **Auto-assign Custom Production Domains** during Preview work. Set an Ignored Build Step to permit only the candidate branch in Preview:

   ```sh
   if [ "$VERCEL_ENV" = preview ] && [ "$VERCEL_GIT_COMMIT_REF" = feature/professional-portfolio ]; then
     exit 1
   fi
   exit 0
   ```

   In this setting, exit 1 permits a build and exit 0 skips it. Review this guard when Phase 5B is over. [Ignored Build Step](https://vercel.com/kb/guide/how-do-i-use-the-ignored-build-step-field-on-vercel).

5. **Connect and trigger the reviewed SHA.** From the approved repository checkout, run the connection command and confirm the Production branch and protection settings in the dashboard. Leave `NEXT_PUBLIC_SITE_URL` unset in Preview. After the owner has approved the push, use the exact feature branch below. If the branch already exists remotely at the intended SHA, select that ref through the dashboard's deployment creation flow with Preview explicitly selected. Check the environment and source SHA in the deployment record before opening the URL. [Git CLI](https://vercel.com/docs/cli/git) · [GitHub integration](https://vercel.com/docs/git/vercel-for-github).

   ```sh
   vercel git connect https://github.com/cristianroche/portfolio.git --project "$VERCEL_PROJECT_NAME"
   git push -u origin feature/professional-portfolio
   ```

6. **Verify protection from a signed-out session.** Set `PREVIEW_URL` to the exact deployment URL shown in Vercel. Confirm plain requests receive an authentication gate instead of application content. Check the homepage, PDF and an image directly. Avoid following redirects when checking the unauthenticated response.

   ```sh
   for path in / /resume.pdf /images/profile.png; do
     curl -sS -D - -o /dev/null "${PREVIEW_URL%/}$path"
   done
   ```

7. **Smoke-test while signed in.** Open the same deployment in an authorized browser. Use DevTools Network and View Source to check the successful application responses directly. On HTML, confirm `noindex`, HTTPS canonical and Open Graph URLs on the generated deployment host, and no localhost. On the PDF and other static responses, verify protection and look for Vercel's `X-Robots-Tag: noindex`. Verify edge headers on the application response rather than the authentication page. Walk the following routes and actions:

   - `/`, `/about`, `/work`, `/work/patitas-seguras`, `/work/factoryfix`, `/work/k4connect`, `/resume`, `/insights`, `/contact` and a made-up path returning 404.
   - Desktop and mobile nav, Escape and focus return, skip link, and `/work/patitas-seguras#ai-assisted-engineering`.
   - `/resume.pdf` downloads as a PDF with the approved SHA-256. Chrome A4 Print Resume produces two readable pages. Confirm the console and image requests are clean.
   - `/og` and each `/og/work/<case-slug>` return images. Open `/robots.txt`, `/sitemap.xml` and `/insights/feed.xml` and verify their Preview behavior. The live article list is empty at this candidate stage. Verify a made-up article returns 404. Publishing and draft behavior are covered by the local populated fixtures.
   - Keep the Preview private and verify the recorded settings before any reviewer or hosted performance handoff. [Vercel Authentication](https://vercel.com/docs/deployment-protection/methods-to-protect-deployments/vercel-authentication) · [Response headers](https://vercel.com/docs/headers/response-headers).


## Remaining release risks

- **A-05 and A-12 remain open on the hosted target.** The local Preview simulation proves the app's metadata branch. It cannot establish Vercel classification, edge indexing headers, deployment protection for the direct PDF, or the eventual Production canonical host.
- **Review scope before a push.** Keep legacy personal data and unused copies out of the selected build tree, preserve owner archives, and publish only the sanitized Patitas captures. Tracing remains broad even after the allowlist excludes those files.
- **A-03 remains partially resolved.** The latest local mobile medians of 85–92 still miss the specified targets. Phase 5B should record hosted timings under documented conditions and distinguish lab runs from any available field data.
- **A-10 approvals are complete.** Screenshot privacy clearance is resolved for the derivatives.

## Final staging

### Screenshot privacy review

The owner confirmed the captures are authentic and show early users, including founding-team members. The files provide no reliable account-to-founder mapping, so the same protections were applied to all visible identities. Full-resolution derivatives were created with localized Gaussian blur after downsampling, opaque raster replacement of identifying text, and local removal of eight map pins. The export strips source metadata and contains only flattened pixels. Original files retain their hashes under the ignored local archive `resources/patitas-originals/`.

| Public derivative | Dimensions | Applied protections |
|---|---|---|
| `listing-mobile-sanitized.png` | 356 × 661 | Main property photograph and both occurrences of the profile name and picture. |
| `marketplace-desktop-sanitized.png` | 1322 × 867 | Four top-row profile strips, identifiable residential imagery, a lower promotional name and portrait. |
| `geospatial-search-sanitized.png` | 1322 × 867 | Four profile strips, residential imagery, lower promotional text and eight map pins. Nearby map lettering has minor localized gaps. |
| `marketplace-mobile-sanitized.png` | 356 × 661 | Property image partially visible at the bottom of the view. |

Broad locality, interface structure, prices, controls and branding were retained. No legible private contact details or credentials were observed. Visual review and raster-export checks cleared the derivatives for the release. Both application components that use the captures reference sanitized paths.

### Explicit file allowlist

The release tree contains the following 96 paths.

<details>
<summary>Exact release paths</summary>

```text
.editorconfig
.env.example
.gitignore
AGENTS.md
README.md
content/insights/_template.mdx
docs/pre-production-audit.md
docs/remediation/phase-01-build-security.md
docs/remediation/phase-02-accessibility-functional.md
docs/remediation/phase-03-performance.md
docs/remediation/phase-04-content-regression.md
docs/remediation/phase-05a-release-candidate.md
eslint.config.mjs
next.config.ts
package-lock.json
package.json
postcss.config.mjs
public/images/profile.png
public/images/projects/factoryfix/cover.png
public/images/projects/k4connect/cover.png
public/images/projects/patitas-seguras/geospatial-search-sanitized.png
public/images/projects/patitas-seguras/listing-mobile-sanitized.png
public/images/projects/patitas-seguras/marketplace-desktop-sanitized.png
public/images/projects/patitas-seguras/marketplace-mobile-sanitized.png
public/resume.pdf
src/app/about/page.tsx
src/app/apple-icon.png
src/app/contact/page.tsx
src/app/favicon.ico
src/app/fonts/inter/InterVariable.woff2
src/app/fonts/inter/OFL.txt
src/app/fonts/inter/PortfolioText.woff2
src/app/fonts/plus-jakarta-sans/OFL.txt
src/app/fonts/plus-jakarta-sans/PlusJakartaSans-latin.woff2
src/app/globals.css
src/app/icon.svg
src/app/insights/[slug]/page.tsx
src/app/insights/feed.xml/route.ts
src/app/insights/page.tsx
src/app/layout.tsx
src/app/not-found.tsx
src/app/og/insights/[slug]/route.ts
src/app/og/route.ts
src/app/og/work/[slug]/route.ts
src/app/page.tsx
src/app/resume/page.tsx
src/app/robots.ts
src/app/sitemap.ts
src/app/work/[slug]/page.tsx
src/app/work/page.tsx
src/components/home/ExpertiseGrid.tsx
src/components/home/HomePage.tsx
src/components/layout/DesktopNavigation.tsx
src/components/layout/Footer.tsx
src/components/layout/Header.tsx
src/components/layout/MobileMenu.tsx
src/components/layout/navigation.ts
src/components/pages/AboutPage.tsx
src/components/pages/CaseStudyPage.tsx
src/components/pages/ContactPage.tsx
src/components/pages/InsightCatalog.tsx
src/components/pages/InsightsPage.tsx
src/components/pages/PatitasSegurasCaseStudy.tsx
src/components/pages/PatitasVisuals.tsx
src/components/pages/ResumePage.tsx
src/components/pages/WorkPage.tsx
src/components/resume/PrintButton.tsx
src/components/seo/JsonLd.tsx
src/components/seo/SocialImage.tsx
src/components/ui/CareerProgression.tsx
src/components/ui/CaseCard.tsx
src/components/ui/FactoryFixArchitecture.tsx
src/components/ui/FactoryFixDataIntegration.tsx
src/components/ui/K4LeadershipProgression.tsx
src/components/ui/K4ProductEcosystem.tsx
src/components/ui/PageIntro.tsx
src/components/ui/ProfessionalDevelopment.tsx
src/components/ui/SectionLabel.tsx
src/components/ui/TechnicalStack.tsx
src/components/ui/Timeline.tsx
src/data/insight-categories.ts
src/data/insights.ts
src/data/metadata.ts
src/data/patitas-seguras.ts
src/data/portfolio.ts
src/data/professional-development.ts
src/data/site.ts
src/mdx-components.tsx
tests/e2e/navigation.test.mjs
tests/e2e/resume.test.mjs
tests/e2e/routes.test.mjs
tests/e2e/run.mjs
tests/e2e/seo.test.mjs
tests/e2e/support.mjs
tests/e2e/tools.mjs
tsconfig.json
```

</details>

The 38 removals cover the legacy Angular application, personal data, unused photos and editor settings. Nine tracked files still present locally are removed through the index only. Earlier Git history retains its original contents.

<details>
<summary>Exact tracked paths to remove from the release tree</summary>

```text
.vscode/extensions.json
.vscode/launch.json
.vscode/tasks.json
angular.json
src/app/app-routing.module.ts
src/app/app.component.html
src/app/app.component.scss
src/app/app.component.spec.ts
src/app/app.component.ts
src/app/app.module.ts
src/app/components/footer/footer.component.html
src/app/components/footer/footer.component.scss
src/app/components/footer/footer.component.spec.ts
src/app/components/footer/footer.component.ts
src/app/components/header/header.component.html
src/app/components/header/header.component.scss
src/app/components/header/header.component.spec.ts
src/app/components/header/header.component.ts
src/app/components/html-to-pdf/html-to-pdf.component.html
src/app/components/html-to-pdf/html-to-pdf.component.scss
src/app/components/html-to-pdf/html-to-pdf.component.spec.ts
src/app/components/html-to-pdf/html-to-pdf.component.ts
src/app/components/main-cv/main-cv.component.html
src/app/components/main-cv/main-cv.component.scss
src/app/components/main-cv/main-cv.component.spec.ts
src/app/components/main-cv/main-cv.component.ts
src/assets/data/education.json
src/assets/data/experience.json
src/assets/data/extras.json
src/assets/data/personal_data.json
src/assets/images/Cristian_Roche.webp
src/assets/images/trabajoRemoto.jpeg
src/favicon.ico
src/index.html
src/main.ts
src/styles.scss
tsconfig.app.json
tsconfig.spec.json
```

</details>

Exclude the untracked `resources/`, `internal/`, `public/images/Cristian_Roche.webp`, and `public/images/trabajoRemoto.jpeg`. Exclude generated `next-env.d.ts` and generate it with `npm exec -- next typegen` before local typecheck and e2e after a clean install. Keep generated builds, test PDFs, browser traces, local dotenv files, `.vercel/` state, credentials and other temporary artifacts outside the commit. The incomplete `.gitignore` policy does not change the explicit staging allowlist.

### Final validation

The prior isolated candidate passed `npm ci --no-audit`, the production audit with zero vulnerabilities, and all 11 production regression tests in 107.6 seconds. This pass reused that installation after verifying that the lockfile was identical. [Prior validation log](/tmp/portfolio-final-staging/validation.log).

| Check | Result |
|---|---|
| Type generation, lint, typecheck and default production build | Passed on Node 22.21.1 with Next.js 16.5.0 Turbopack. Prior Insights tracing warnings persist. |
| Chromium production rendering | Home, Work and Patitas case study passed at 390 px and 1440 px. Sanitized images decoded, with no overflow or unexpected console errors or failed resource requests. |
| Direct production asset checks | Four sanitized PNGs returned HTTP 200 with matching bytes. Four original URLs returned 404, and old Next Image optimizer URLs were unavailable. |
| Content and PDF | Approved New Relic and registered PetLovers text remains present. The served PDF SHA-256 is still `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. |

The index contains exactly the 96 release paths. The cached diff contains 90 additions, 5 modifications and 38 removals. The index export matched the tested snapshot byte-for-byte across all 95 other files. All four original image hashes were absent from the index, all local originals passed checksum verification, and the nine locally retained legacy files remain on disk. The indexed PDF matches the served PDF checksum. `git diff --cached --check` reports three pre-existing whitespace issues in the release inputs: trailing whitespace in the Plus Jakarta Sans `OFL.txt` and extra blank lines at the ends of `Footer.tsx` and `CaseStudyPage.tsx`. These lines were preserved within the screenshot staging scope.

Targeted logs and gallery captures are in `/tmp/portfolio-screenshot-release/`. The full regression suite and Lighthouse were not rerun during this image-only pass.

### Proposed consolidated commit

```text
feat: migrate professional portfolio to Next.js

Replace the Angular resume app with a Next.js professional portfolio and
engineering case studies. Add an accessible online resume with A4 print
support and retain the approved downloadable PDF.

Add draft-aware MDX publishing, responsive and keyboard-accessible
navigation, and a smaller local font payload. Generate canonical metadata,
social cards, structured data, sitemap, robots and RSS endpoints.

Add production regression tests for routes, navigation, accessibility,
resume download and print, and article publishing.
```

### Exact next steps

1. Review the staged release and approve creation of the proposed consolidated commit.
2. After separate push and deployment authorization, follow the protected Vercel Preview runbook above. Verify deployment protection, indexing headers and direct PDF access on the hosted Preview.
3. Run Phase 5B hosted checks. Configure the owner-selected canonical origin before any Production promotion.
