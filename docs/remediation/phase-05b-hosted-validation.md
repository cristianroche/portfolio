# Phase 5B — Final hosted environment validation

- **Target commit:** `c02d78cfa6faf27a14f76ae2fc07ca5e2eaaa864`
- **Target branch:** `feature/professional-portfolio`
- **Reported deployment:** Vercel Preview, Ready, Next.js 16.5.0, 22-second build
- **Review date:** 2026-12-08

## Executive summary

**Verdict: NOT READY FOR PRODUCTION.** The owner reports a successful protected Preview deployment and completed manual functional, visual, responsive, privacy and indexing checks. This session could not resolve the Vercel hostname or npm registry because network DNS was unavailable. The hosted deployment identity, artifact contents, hosted Lighthouse results and current dependency advisories therefore remain unverified here. Existing local Phase 3 measurements show desktop targets met, while mobile performance, LCP and TBT targets remain open.

No application files, dependencies, deployment settings or credentials were changed. No deployment was promoted.

## Deployment identity and evidence limits

The local checkout is at the specified full SHA and branch. The locked manifest is the commit's `package-lock.json` (lockfile v3). The deployment URL, status, framework and duration above are owner-provided details. There is no Vercel connector available in this session. A direct HTTPS HEAD request failed before connection with `Could not resolve host`. Do not interpret the owner-reported Ready status as independently verified evidence.

The actual Vercel artifact and deployment protection could not be inspected. Preview protection was not bypassed. A local build could not be reproduced from the commit because this checkout has no `node_modules`, and the restricted network prevented fetching packages. The previous Phase 5A report's allowlisted local build and smoke test is evidence for that earlier snapshot, not proof of the hosted artifact.

## Turbopack tracing warnings and artifact risk

The two warnings point to `src/data/insights.ts` lines 78 and 84. The first resolves a validated local MDX `contentPath` and checks it exists. The second reads the same registered MDX file to calculate reading time. The code constrains content paths to `content/insights/` and requires `.mdx`. The warnings describe dynamic filesystem reads that inhibit precise output tracing and can broaden traced server files. They do not by themselves prove public exposure.

The committed public tree contains only the article template at `content/insights/_template.mdx`, the four sanitized Patitas images, and the approved site assets. It contains no `src/assets/data/personal_data.json`, no original Patitas screenshot filenames, and no `resources/` or `internal/` paths. This is a source-tree review, not a scan of Vercel's serverless function artifact or deployment file listing. In particular, this cannot establish whether the article template or other non-public repository files were copied into a hosted function. Private legacy contact data and unredacted screenshot originals are absent from this commit's tree.

The warning's practical risk is excess server bundle size and possible inclusion of other files matched by tracing. No observed evidence establishes that the files are publicly addressable. Confirm the uploaded function file list and sizes in Vercel build output or download the authorized deployment artifact. Check specifically for `src/assets/`, `personal_data.json`, `resources/`, original image names, drafts, and internal editorial files. Verify that only published article routes are generated and that no draft route is served.

## Hosted Lighthouse

No hosted Lighthouse measurements were produced. DNS failure prevented reaching any route, so the Preview response was not substituted with an authentication or error page. Three mobile and three desktop runs for each requested route remain pending for `/`, `/about`, `/work/patitas-seguras`, `/resume`, and `/insights`.

| Route/profile | Performance | LCP | FCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|---:|
| All five routes, mobile | Not measured | Not measured | Not measured | Not measured | Not measured | Not measured |
| All five routes, desktop | Not measured | Not measured | Not measured | Not measured | Not measured | Not measured |

Use Lighthouse 12.8.2 or record the actual current version, the Phase 3 mobile and desktop simulated throttling settings, a consistent browser version, and three runs per route/profile. Confirm each run's final URL is the requested application route. Report medians. These are lab measurements. Do not infer field LCP, CLS, or INP without valid real-user data.

Phase 3's local baseline used Lighthouse 12.8.2 and Chrome 158 on the documented Linux host. Its three-run final medians are available in [Phase 3](phase-03-performance.md). Mobile Performance was 85–92, LCP 2.68–3.27 seconds and TBT 226–340 milliseconds across routes. Mobile FCP was 0.91–0.92 seconds and CLS 0. Desktop Performance was 100. Those local measurements are not comparable to a hosted Preview until the hosted test configuration is matched. The mobile Performance, LCP and TBT acceptance targets remain unmet by the existing local results.

**Manual instructions if authentication blocks Lighthouse:** Open the exact Preview URL in an authenticated browser session through the normal Vercel login. Keep deployment protection enabled. Run Lighthouse from Chrome DevTools against each requested route with the matching mobile and desktop profiles. Never record a run whose final page is Vercel's login or protection interstitial. Export reports locally and calculate medians. If protected automated Lighthouse is required, have the owner use their authorized Vercel session and local browser tooling. Do not share bypass tokens or credentials.

## Production dependency security

A current `npm audit --omit=dev` could not complete. npm attempted `https://registry.npmjs.org/-/npm/v1/security/audits/quick` and failed DNS resolution (`EAI_AGAIN`). No audit fix or update was run. The exact lockfile is identified by the target commit, but an audit result for this commit is unavailable in this environment.

Phase 1 documented zero production vulnerabilities after its lockfile remediation. It also documented four remaining full-tree findings outside that phase: high severity in `browserslist` and `flatted`, moderate in `micromatch`, and low in `@babel/core`. They were classified as development-tree issues at that time. Phase 1's production artifact inspection found none of the audited `braces`, standalone `picomatch` 2.x or `immutable` package directories in its Turbopack standalone output. This is historical lockfile evidence, not a fresh registry advisory check for this release. Vercel's report of four vulnerabilities is consistent with the previously documented full-tree set, but package paths, current severities, and presence in the exact deployment have not been independently confirmed.

After DNS/network access is available, run `npm ci` and `npm audit --omit=dev` at the exact SHA without updating the lockfile. To classify the Vercel build findings, capture their package names, advisory IDs and paths, then inspect `npm explain <package>` and the lockfile. Do not treat development classification as proof of runtime exploitability. Verify whether a package is traced into a production function and whether application code exposes a path to the vulnerable API.

## Remaining risks and blockers

- Hosted deployment SHA, protection state, headers, and environment classification have not been independently verified.
- Hosted artifact sizes and traced-file contents remain uninspected. The source commit excludes the specific private legacy data and original screenshots.
- Hosted Lighthouse evidence is unavailable. Existing local mobile performance, LCP and TBT targets are unmet.
- Production-only npm audit could not reach the registry.
- The approved Production canonical origin has not been selected, as recorded in Phase 5A. Do not promote until it is configured and canonical, sitemap, robots, RSS, Open Graph and PDF behavior are checked on that origin.
- The two filesystem tracing warnings remain as technical debt. Do not suppress them during this validation. Review actual Vercel function size and contents before Production.

## Recommended production release procedure

1. Confirm Vercel identifies the deployed commit as the exact approved SHA and marks it Preview with expected deployment protection.
2. Inspect function artifact size and file manifests. Confirm private legacy data, original screenshots, drafts and internal files are absent. Exercise unknown article paths and confirm draft exclusion.
3. Complete three-run mobile and desktop Lighthouse measurements for all five routes. Review route correctness and preserve report files. Evaluate unmet mobile targets with the owner before promotion.
4. With network available, perform a clean `npm ci` and `npm audit --omit=dev` at the exact SHA. Record full-audit findings separately and assess runtime reachability.
5. Select the public canonical origin, configure it only for Production, and validate metadata, sitemap, robots, RSS and asset behavior on the actual Production candidate.
6. Promote only after owners review this evidence and approve. Retain the previous deployment identifier and rollback path.

## Rollback strategy

If a Production promotion causes errors, use Vercel Instant Rollback to restore the last known-good deployment when eligible. Confirm the rollback response and assets, preserve deployment logs, and pause further promotion. If Instant Rollback is unavailable, redeploy the last approved commit through the normal release process. Keep the Preview and its evidence available for diagnosis, with protection enabled.

## Final assessment

**NOT READY FOR PRODUCTION.** This verdict reflects unverified hosted artifact, current dependency audit, hosted performance, and the outstanding Production origin. It does not dispute the owner's reported Preview state or manual checks. No production promotion should occur until the listed evidence and decisions are complete.

## Follow-up: portrait priority change

The owner supplied a protected Preview Lighthouse result of Performance 82, Accessibility 100, Best Practices 100, SEO 69, FCP 1.1 s, LCP 2.9 s, TBT 520 ms, CLS 0 and Speed Index 1.8 s. Lighthouse named `img.hero-portrait` as LCP and reported its preload lacked `fetchpriority="high"`. The owner also reported `npm audit --omit=dev` returned zero vulnerabilities. These are owner-provided hosted results and were not independently reproduced because Preview DNS access remains unavailable in this session. Preview robots restrictions remain intentional and must stay enabled.

The single source change is in `src/components/home/HomePage.tsx`. It replaces deprecated `priority` with `loading="eager"` and `fetchPriority="high"`, retaining the same `src`, `fill`, responsive `sizes`, alt text and CSS. The installed Next.js 16.5.0 image guide says `fetchPriority` must not be combined with `preload`, and recommends eager loading when fetch priority is set. This avoids asking Next to preload the same image separately.

### Follow-up validation

| Check | Result |
|---|---|
| `npm run lint` | Passed. |
| `npm run typecheck` | Passed. |
| `npm run build` | Blocked. The default build failed twice while Turbopack attempted to bind a worker port (`Operation not permitted`), including one retry with the available escalated execution. It did not produce a fresh build for markup inspection. |
| Generated portrait markup, request count, responsive selection and CLS | Blocked pending a successful build. Source retains the responsive `sizes` expression and eager behavior. No claim is made about emitted `fetchpriority`, network request count, or measured CLS. |
| `npm run test:e2e` | Blocked before tests ran because the runner requires pre-provisioned `puppeteer-core` under `E2E_TOOLS_DIR`. No dependencies were installed. |
| Resume PDF | Passed checksum comparison with committed HEAD: `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. |
| Four sanitized Patitas images | Passed comparison with committed HEAD blobs. SHA-256 values: geospatial `c5b493a5b66678fd2d99b1e8586a60f0cde6d615ae98a9aec5ff146584456336`; listing `3ecd992bd1eb9e49e960544ce715d982609255488317ffe419fc8c5243bbd9ea`; desktop marketplace `9559758e2407c86a06fa10f6964fabdde4295b0c791ddca019c1415e29330a69`; mobile marketplace `433c0c9d5f60d947f9868be2e40125a4bb2f1d2e399e8eae1bb224efd33efe7e`. |
| Professional content | No changes to professional data or case study copy in the final diff. |

### Remaining performance findings

The owner-reported Lighthouse diagnostics include JavaScript execution time 1.4 s, main-thread work 2.8 s, estimated unused JavaScript 60 KiB, estimated minification savings 5 KiB, and seven long main-thread tasks. They remain candidates for a separately scoped performance phase. No broad refactoring or dependency change was made. The observed 2.9 s mobile LCP remains above the 2.5 s target. Re-run the hosted Lighthouse comparison after this change when authorized access is available.

### Updated readiness

The Preview has owner-reported functional, visual, responsive, privacy and indexing validation, and the owner-reported production-only audit has zero vulnerabilities. The targeted LCP source change is ready for review, but this workspace could not produce a fresh production build or regression run. Confirm emitted markup and one portrait request per navigation, responsive image choice and CLS with the documented Chromium tools before merging or promoting. Do not commit, push or deploy this change without owner approval.

## Owner-run build update and optimization commit

The owner ran `npm run build -- --webpack` outside the restricted Codex environment on Next.js 16.5.0. The owner reports that compilation, TypeScript validation, all 20 static generation entries, trace collection, final page optimization and expected route generation completed successfully. This is owner-provided validation evidence. It confirms a successful Webpack production build for the current source, while the project's default Turbopack build remains configured and unchanged. It does not independently verify Turbopack in this environment.

The final application source diff contains only the homepage portrait loading change described above. The approved PDF remains byte-identical to the release commit at SHA-256 `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. The four sanitized screenshot SHA-256 values match the previous report and committed assets. No dependency, design, content or default build configuration changes were made.

Lint and typecheck passed in this environment. The regression suite remains pending because the pre-provisioned `puppeteer-core` package was unavailable. Generated production HTML, actual portrait request count, responsive image selection and CLS also remain pending a successful local build/browser check. The owner-provided hosted Lighthouse baseline remains as recorded above. A new Preview deployment should be checked for `fetchpriority="high"` on the hero portrait, one responsive portrait request per navigation, unchanged CLS and any LCP change. Preserve Preview protection and noindex behavior. Do not promote to Production based only on the owner-run Webpack build.

The approved commit is `perf: prioritize homepage LCP image`. Push to `origin/feature/professional-portfolio` triggers a Preview build. The push itself and subsequent deployment state must be confirmed separately from the local commit.

## Final owner assessment and Phase 6 procedure

The owner reports commit `03a104f` was pushed and the updated protected Vercel Preview is operational. The owner performed one new mobile Lighthouse lab run. These single-run values are not medians and do not represent real-user Core Web Vitals. No field LCP, INP or CrUX data was supplied.

| Metric | Previous Preview run | Current Preview run |
|---|---:|---:|
| Performance | 82 | 83 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 69 | 69 |
| FCP | 1.1 s | 1.2 s |
| LCP | 2.9 s | 2.9 s |
| TBT | 520 ms | 500 ms |
| CLS | 0 | 0 |
| Speed Index | 1.8 s | 1.2 s |

The owner accepts LCP 2.9 s and TBT 500 ms as non-blocking mobile performance debt for initial release. These remain above the engineering targets of 2.5 s and 200 ms. No further performance optimization is proposed here. The SEO score of 69 is consistent with the intended Preview indexing restrictions. Preserve Preview `noindex` directives and deployment protection. In production, explicitly verify indexability on the chosen canonical domain.

The owner-reported Production `npm audit --omit=dev` result is zero vulnerabilities. Earlier independent local access to the npm audit endpoint failed DNS resolution. Vercel artifact file inventory and size, updated hosted response headers, and browser regression results are still not independently verified by this workspace. The source tree and image/PDF checksum review show no known included original screenshots or legacy contact data. No known functional, privacy or security blocker remains in the evidence provided, but production artifact inspection remains an unverified control. The final deployment must include that verification.

### Pull request readiness

The repository tracking state showed `origin/feature/professional-portfolio` at commit `03a104f`. No authenticated pull request integration was available, so PR existence, base branch, review approvals, merge queue and required checks are unverified. Confirm a PR targeting `main`, inspect the full diff, ensure required CI and reviews pass, and obtain explicit approval before merge. The current working tree has pre-existing local untracked files. Keep them out of the PR.

### Phase 6 production release checklist

1. Confirm the Preview source SHA is `03a104fb4ca980cb41dfb537ee3d1e5705e72e1e`, deployment environment is Preview, Vercel Authentication protection is active, and Preview remains `noindex`.
2. Inspect Vercel build output or function file inventory and sizes. Confirm it excludes `src/assets/data/personal_data.json`, the original Patitas captures, `resources/`, editorial drafts and internal files. Verify published-only article routing. Keep the two Insights tracing warnings documented until an independently scoped change is approved.
3. Complete any outstanding signed-in production regression smoke checks for all public routes, 404, navigation, article publication behavior, download and print, OG images, sitemap, robots, RSS, image loading and browser console. Record checks as owner-run where executed outside this workspace. Verify the PDF SHA-256 remains `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4` and anonymized image hashes remain as listed above.
4. Select the intended public HTTPS canonical origin. It has not been specified here. Set `NEXT_PUBLIC_SITE_URL` in Vercel's Production environment to that exact origin with no path, query or fragment. Leave it unset in Preview and keep Vercel system environment variables enabled. Do not invent or substitute the Preview URL as the production domain.
5. Retain the Next.js framework preset, Node.js 22.x, `npm ci`, `npm run build`, automatic output detection and the default Turbopack build configuration. The owner's Webpack invocation was validation-only.
6. Merge the approved PR to `main` only after required review and CI pass and the owner approves. Let Vercel perform the Production build with Production environment variables. Record the merge SHA and deployment ID. Do not promote an old Preview artifact if it bypasses the intended Production build/configuration.
7. On the production origin, verify canonical and Open Graph metadata use the chosen HTTPS host, no Preview or localhost URL is emitted, HTML has no `noindex`, and the production response has no `X-Robots-Tag: noindex`. Check robots, sitemap, RSS, all public routes, published and unknown article routes, OG endpoints, resume PDF and static image responses.
8. Keep mobile Lighthouse performance 83, LCP 2.9 s and TBT 500 ms recorded as accepted lab performance debt. Do not describe the original targets as met. Establish real-user monitoring only through an approved future process. There is no INP field measurement in this report.
9. Keep the prior Production deployment available. For a release regression, use Vercel Instant Rollback when eligible, verify the restored routes, canonical and indexing headers, RSS, PDF and images, preserve incident logs, and pause further promotion. If rollback is unavailable, redeploy the last known-good approved commit through the standard Production build.

### Final recommendation

**GO for production with accepted mobile performance debt, conditional on the Phase 6 checks above.** The owner explicitly accepts the remaining LCP and TBT gaps. No unresolved security, privacy or functional blocker is established by the available evidence. Vercel artifact contents, PR review state and production-domain indexing remain unverified and must be checked during the owner-authorized production release procedure. This report does not authorize merging or production promotion.

## Post-release cleanup build validation

On `chore/post-release-cleanup`, the owner ran `npm run build -- --webpack` in an unrestricted local terminal and reports a successful production build generating all 20 pages. This is owner-provided validation for the pending documentation, ignore rules, and resume-label copy changes. The default Turbopack build remains the configured build and was not independently verified here. Earlier local Turbopack failures were caused by workspace worker-port restrictions; the Webpack fallback was expressly used for validation only. No dependencies or build configuration were changed.
