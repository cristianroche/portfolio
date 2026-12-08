# Phase 3 — Performance engineering

- **Date:** December 7, 2026
- **Branch:** `feature/professional-portfolio`
- **Scope:** A-03 in the [pre-production audit](../pre-production-audit.md). The [Phase 1 dependency and build gate](phase-01-build-security.md) and [Phase 2 accessibility and functional checks](phase-02-accessibility-functional.md) define the regression requirements.

## Executive summary

**A-03 is partially resolved.** Serving a licensed Latin-first Inter subset reduced the initial font transfer by 249 KiB (67%) without changing the full Inter face, Plus Jakarta Sans, or the portrait. Mobile Lighthouse Performance medians reached 85–92 from 73–80. Mobile LCP improved by 0.95–1.09 seconds across the five routes. Desktop medians reached 100. Mobile LCP, TBT and Performance still miss the release targets.

## Benchmark setup

The baseline is the current Phase 2 source rebuilt with the default Turbopack production command and served from standalone output. This replaces the previous audit's Webpack numbers for comparisons within this phase. Both builds used the same locked dependencies, Node 20.19.6, npm 10.8.2, Next 16.5.0, and the reserved canonical origin `https://portfolio.example.invalid`. The isolated build workspace reused the validated Phase 1 install. The harness launched the packaged `server.js` with local public and static assets. No development server or hosted infrastructure was involved.

Lighthouse 12.8.2 controlled Headless Chrome 158.0.8127.88 on the same Linux x86-64 workspace host (Intel Core i7-1065G7, eight logical CPUs available). Both profiles used simulated throttling. Mobile used 412 × 823 CSS px, device scale 1.75, 150 ms RTT, 1,638.4 Kbps throughput and 4× CPU slowdown. Desktop used 1350 × 940, scale 1, 40 ms RTT, 10,240 Kbps and 1× CPU. Lighthouse reset browser storage per run. Each build began with a fresh standalone image cache, then reused its cache for the subsequent measurements. Runs were sequential within each benchmark. Local system load and the cold server-side image transform still introduce variability. [Lighthouse throttling methodology](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md).

## Baseline and root cause

| Mobile route | LCP element | Representative observed trace breakdown in ms (TTFB / discovery / load / render) |
|---|---|---|
| Home | `img.hero-portrait` | 105 / 34 / 567 / 53, first cold run. On warm run two, 14 / 89 / 27 / 157. |
| Patitas Seguras | Case-study H1 | 26 / — / — / 230 |
| Resume | Profile summary paragraph | 31 / — / — / 378 |
| Insights | Page H1 | 18 / — / — / 216 |
| Contact | Page H1 | 9 / — / — / 161 |

These phases are observed in the recorded Chrome traces. The headline FCP, LCP and TBT metrics below are Lighthouse's simulated results. Text has no separately fetched LCP image, so its render delay covers several dependencies, including styles, fonts and main-thread availability.

- **Network waterfall:** The document was followed by two font preloads, the common CSS and async shared scripts. On Home the portrait was discoverable from initial HTML and eager via an image preload. The mobile WebP transfer was 18.3 KiB at a 750w request for a rendered box about 366 × 321 CSS px at the emulated viewport. The authored sizing rule requests roughly 371 CSS px at that width. The desktop WebP was 14.1 KiB at a 485 × 470 CSS px box. Initial Patitas mobile Lighthouse loads did not request below-the-fold screenshots. No third-party requests appeared.
- **Fonts:** Inter transferred 352,542 bytes per cold browser navigation, and Plus Jakarta Sans 27,648. Both were needed on typical screens. Inter supported two variable axes, optical size 14–32 and weight 100–900, with 2,852 mapped code points including Greek, Cyrillic and private-use characters. Current professional text uses Latin and a limited set of symbols. The CSS uses weights 400–750, including 650 and 750. Both variable axes and the full supported weight range were retained. Plus Jakarta Sans was already a Latin variable subset. There were no duplicate font transfers. Both used `swap` with Next-generated metric-adjusted Arial fallbacks.
- **Script and rendering:** Mobile script transfer was about 147–154 KiB. The approximately 71 KiB shared chunk contains React/Next startup code and dominated the boot-up table. In Home run one it accounted for about 741 ms of attributed script evaluation and 62 ms of parse/compile, out of 1,058 ms total Lighthouse boot-up cost. One long task attributed to the shared chunk was 466 ms. Main-thread work was about 1,988 ms on that run, including 338 ms style/layout and 76 ms rendering. Lighthouse does not isolate hydration from framework startup in those totals.
- **Application boundaries:** The two menu components use current pathname and the mobile disclosure has state and focus handling. Print binds a browser action. The client-side Insights catalog is conditional on having published content, and the registry remains empty. Static route content is already server-rendered. The shared chunks include framework Link/Image runtime. No app-wide client provider or animation library was identified. The measured traces do not justify making the header request-dependent or replacing Next's navigation.
- **CSS:** Shared CSS was about 15 KiB transferred and flagged as render-blocking. A Home sample flagged about 10 KiB of potential unused CSS and 30 KiB of shared JavaScript during the initial viewport. The stylesheet also contains below-the-fold, responsive and print rules. Paint and FCP were smaller concerns than LCP and long JavaScript tasks.

## Ranked opportunities

| Rank | Opportunity | Evidence and trade-off |
|---:|---|---|
| 1 | Deliver a smaller Inter font for common glyphs | Largest shared transfer, early in the waterfall, with trace and iteration evidence. Low functional risk if original shapes, axes and fallback remain available. |
| 2 | Tune the Home LCP request hint | Priority varied across baseline runs and the asset dominated the cold Home trace. Low code cost. Cold optimizer work and paint scheduling cannot be removed by a priority hint alone. |
| 3 | Defer persistent-navigation route prefetch | Lighthouse observed around 9–18 KiB mobile and 40 KiB desktop in background Flight fetches. Navigation still works without prefetch, while some first-click routes may wait for the request. |
| 4 | Reduce shared startup or render-blocking CSS | Cost is real, but most measured script is framework-owned and shared CSS already compresses well. Alternative architectures, inline CSS, and aggressive client-boundary changes carry higher regression and maintenance risk. |

## Controlled optimization iterations

### Latin-first Inter delivery — retained

**Hypothesis.** Reducing the common Inter transfer should shorten the contested font and image loading window and text LCP delays without changing typography. The vendor's full web face shipped all scripts on every route. The official Google Fonts Latin and Latin Extended candidates examined were 72,920 and 133,336 bytes. Both match the original's version and axes, but their combined character maps omit the right arrow used in the diagrams. The official Inter web stylesheet exposed the full variable face. [Upstream Inter](https://github.com/rsms/inter), [official subset stylesheet](https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap).

**Change.** Generated `src/app/fonts/inter/PortfolioText.woff2` (97,132 bytes) directly from the existing Inter WOFF2 using FontTools 4.65.0 and Brotli. The subset retains Latin-1, Latin Extended-A, combining marks, common punctuation and selected symbols, including the diagram arrow and Spanish accents, inverted punctuation, and ñ. It retains the original weight and optical-size axes, typographic metrics, and default shaping features. The internal subset name is distinct from the original font name. The existing SIL OFL license and copyright metadata accompany it. No repository dependency on the generation tools was introduced. The full original face remains present. [Subset generation script](/tmp/portfolio-phase03/subset.py).

**Delivery.** `src/app/layout.tsx` preloads the compact face and allows the full Inter face to load on demand. `src/app/globals.css` puts the compact face first in the same Inter body font stack. Both faces use `swap`. The full face still contributes the original metric-adjusted fallback, and Plus Jakarta Sans keeps its existing subset, preload and fallback. There are no runtime or build-time external requests. The offline build consumes the checked-in WOFF2.

**Iteration outcome.** Two mobile runs each on Home, Resume and Patitas showed a drop from 380,190 to 125,081 total font bytes per cold browser load. Rounded score medians moved from 73 to 86 on Home, 79 to 94 on Resume, and 77 to 88 on Patitas. All three improved median LCP. Main-thread changes varied, so the direct causal evidence is strongest for resource transfer and speed improvement after reducing that transfer. The main visual risk was glyph fallback or changed wrapping. The regression checks below cover that risk.

### Persistent navigation prefetch — rejected

**Hypothesis.** Disabling automatic viewport prefetch for shared header/nav/footer links should reduce background Flight traffic and route chunk downloads on initial visits. In an isolated copy only, trial changes set `prefetch={false}` in `DesktopNavigation.tsx`, `MobileMenu.tsx`, `Header.tsx` and `Footer.tsx`, leaving client routing and page-specific links enabled.

**Result.** Two matched mobile runs versus the font-only candidate reduced background fetch transfer from 17.0 to 8.0 KiB on Home, 8.9 KiB to zero on Resume, and 13.8 to 4.9 KiB on Patitas. Score medians were 88, 89 and 88, versus 86, 94 and 88 for font-only. Resume TBT increased from 220 to 319 ms in the small sample. The trial showed bandwidth savings and mixed timing outcomes. Preserving existing route warming avoids adding a first-click fetch trade-off to a change without a consistent score benefit. The trial changes were left in the temporary artifact only.

### Homepage portrait request priority — rejected

**Hypothesis.** An explicit high-priority eager image could stabilize the LCP waterfall. The portrait was High priority in the first baseline mobile load, but Low in the second recorded waterfall. Trial code in `HomePage.tsx` used eager loading with `fetchPriority="high"` while retaining the same optimized image, dimensions and quality. React still emitted a responsive preload.

**Result.** Two mobile runs on the prefetch trial build registered scores of 80 and 91 versus 86 and 89 without the hint. Median LCP improved from 3.46 s to 3.21 s, but median TBT increased from 214 to 326 ms and the cold run did not improve. The small sample did not establish a consistent page-level benefit. The existing optimized portrait request was retained, including its responsive sizing and cached variant. No portrait or screenshot was regenerated or replaced.

**Other rejected changes.** No alteration to CSS delivery or visual effects was justified by the FCP and paint traces. Global hydration changes would trade away established routing behavior or move cost into per-request rendering. The measured route-specific client code did not justify new dynamic boundaries, dependency changes, or delayed controls.

## Final benchmark

Three runs per route/profile and build, 60 runs total across the baseline and final benchmark. Each before → after value is a median. Timing columns are seconds except TBT and CPU work in milliseconds. All results are local lab measurements. There are no real-user CWV or INP measurements.

| Route | Profile | Performance | Accessibility | FCP s | LCP s | TBT ms | Speed Index s | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Home | Mobile | 73 → 85 | 100 → 100 | 0.92 → 0.92 | 4.22 → 3.27 | 496 → 278 | 0.96 → 0.99 | 0.000 → 0.000 |
| Home | Desktop | 99 → 100 | 100 → 100 | 0.27 → 0.27 | 0.86 → 0.76 | 30 → 23 | 0.42 → 0.34 | 0.000 → 0.000 |
| Patitas Seguras | Mobile | 77 → 87 | 100 → 100 | 0.92 → 0.92 | 3.92 → 2.90 | 444 → 340 | 0.92 → 0.93 | 0.000 → 0.000 |
| Patitas Seguras | Desktop | 99 → 100 | 100 → 100 | 0.27 → 0.27 | 0.84 → 0.71 | 24 → 24 | 0.32 → 0.33 | 0.000 → 0.000 |
| Resume | Mobile | 79 → 90 | 100 → 100 | 0.92 → 0.92 | 3.77 → 2.68 | 397 → 274 | 0.92 → 0.92 | 0.000 → 0.000 |
| Resume | Desktop | 99 → 100 | 100 → 100 | 0.27 → 0.26 | 0.78 → 0.64 | 74 → 46 | 0.28 → 0.26 | 0.000 → 0.000 |
| Insights | Mobile | 79 → 91 | 100 → 100 | 0.92 → 0.91 | 3.77 → 2.70 | 406 → 257 | 0.92 → 0.91 | 0.000 → 0.000 |
| Insights | Desktop | 100 → 100 | 100 → 100 | 0.26 → 0.26 | 0.78 → 0.63 | 59 → 21 | 0.26 → 0.26 | 0.000 → 0.000 |
| Contact | Mobile | 80 → 92 | 100 → 100 | 0.92 → 0.91 | 3.77 → 2.70 | 372 → 226 | 0.92 → 0.91 | 0.000 → 0.000 |
| Contact | Desktop | 100 → 100 | 100 → 100 | 0.26 → 0.26 | 0.77 → 0.64 | 62 → 41 | 0.27 → 0.26 | 0.000 → 0.000 |

### Resource transfer and CPU work

Sizes are KiB transferred. Script bytes are network script responses. Next Flight requests are included in total bytes. JS evaluation and parsing are the corresponding Lighthouse main-thread categories. Total main thread also includes layout, paint and other work.

| Route | Profile | Fonts KiB | JS KiB | Total KiB | JS eval ms | JS parse ms | Main thread ms |
|---|---|---:|---:|---:|---:|---:|---:|
| Home | Mobile | 371.3 → 122.1 | 146.6 → 146.6 | 631.1 → 381.8 | 821 → 833 | 159 → 145 | 1933 → 1864 |
| Home | Desktop | 371.3 → 122.1 | 159.7 → 159.7 | 696.8 → 447.2 | 275 → 249 | 52 → 49 | 582 → 531 |
| Patitas Seguras | Mobile | 371.3 → 122.1 | 146.6 → 146.6 | 564.5 → 315.3 | 802 → 844 | 150 → 136 | 1575 → 1739 |
| Patitas Seguras | Desktop | 371.3 → 122.1 | 159.7 → 159.7 | 700.8 → 451.2 | 240 → 262 | 42 → 37 | 504 → 565 |
| Resume | Mobile | 371.3 → 122.1 | 152.8 → 152.8 | 559.4 → 310.3 | 876 → 694 | 173 → 139 | 1806 → 1468 |
| Resume | Desktop | 371.3 → 122.1 | 159.7 → 159.7 | 597.2 → 347.6 | 244 → 230 | 46 → 37 | 493 → 425 |
| Insights | Mobile | 371.3 → 122.1 | 153.6 → 153.6 | 556.6 → 307.4 | 789 → 666 | 149 → 127 | 1680 → 1527 |
| Insights | Desktop | 371.3 → 122.1 | 159.7 → 159.7 | 593.5 → 343.9 | 252 → 197 | 41 → 42 | 501 → 415 |
| Contact | Mobile | 371.3 → 122.1 | 146.6 → 146.6 | 549.3 → 300.1 | 771 → 646 | 142 → 111 | 1627 → 1195 |
| Contact | Desktop | 371.3 → 122.1 | 159.7 → 159.7 | 593.1 → 343.6 | 248 → 216 | 44 → 36 | 471 → 414 |

- Fonts saved 255,109 bytes (249.1 KiB, 67.1%) on every measured route. The shared font change left JavaScript transfer effectively unchanged. Mobile total transfer fell 40–45% across routes.
- Mobile Performance moved from 73–80 to 85–92. LCP improved by 0.95–1.09 s (22–29%). Mobile TBT changed by Home -218 ms, Patitas Seguras -104 ms, Resume -123 ms, Insights -149 ms, Contact -146 ms.
- Every mobile route meets the FCP and CLS targets. Each still misses Performance ≥95, LCP ≤2.5 s, and TBT ≤200 ms. Every desktop route meets the Performance target.

The request waterfall still contains the shared stylesheet and Next/React startup scripts in the same order. Initial loads use two font files and the existing image variants. Script transfer is flat, and JavaScript evaluation moved in both directions across routes, consistent with shared startup remaining and run-to-run CPU variability. A Patitas mobile run reached 633 ms TBT, while its other two runs were 340 and 266 ms. The median comparison limits that outlier's influence.

## Regression validation

| Check | Result |
|---|---|
| `npm run lint` and `npm run typecheck` | Passed in the isolated production build workspace. |
| `npm run build` | Passed with Turbopack, generated 20 framework-reported static pages. Only the two existing Insights dynamic filesystem tracing warnings appeared. |
| `npm audit --omit=dev` | Passed with zero vulnerabilities. The Phase 1 lockfile and package manifest hashes matched the baseline. |
| Public routes and custom 404 | All nine public pages returned HTTP 200 with cache disabled, and the custom 404 returned 404 and rendered its expected heading. The responsive matrix exercised all ten routes at 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS px. No horizontal overflow, failed image decodes, or unexpected browser console or network errors were observed. |
| Accessibility and interaction | Axe reported zero violations in 20 scans of the nine public routes and 404 at 390 and 1440 px. The skip link focused main. Mobile Escape closed the disclosure and restored focus. Selecting a link closed it. Work retained selected-section styling and exact-page semantics. The Patitas target landed below the sticky header. At 200% text size the resume reflowed and both actions remained reachable. |
| Font fidelity | Home, Resume and Patitas had unchanged sampled text block heights at 390 and 1440 px. Canvas widths matched for Spanish text and punctuation at weights 400, 500, 600, 650, 700 and 750. Chrome confirmed the compact face was used. A Cyrillic test glyph fetched the original full face on demand. |
| Browser print | Print Resume invoked the print action. Browser-generated PDFs at 390 and 1440 px were both two A4 pages. All four pages were visually inspected, with visible bullets and no clipping or orphaned heading. Extracted print text matched the Phase 2 PDFs. |
| Downloadable resume | Chrome saved `Cristian_Roche_Executive_Resume.pdf` with bytes matching `public/resume.pdf`. The source SHA-256 remained `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. |
| Open Graph and crawler endpoints | Main and case-study OG images returned 1200 × 630 PNGs. Sitemap returned all nine public URLs, robots linked the sitemap, and RSS returned the expected empty channel, all using the configured fixture origin. |

Lighthouse Accessibility was 100 in all 30 final benchmark runs. Four additional checks on About and FactoryFix also scored 100 at both profiles. [Supplemental Lighthouse evidence](/tmp/portfolio-phase03/accessibility.ndjson).

These checks are limited to the local Chrome production artifact. Automated axe and Lighthouse results do not establish full WCAG conformance. A4 checks cover Chromium print output.

Evidence from the regression run includes [browser matrix and axe results](/tmp/portfolio-phase03/results.json), [keyboard and download checks](/tmp/portfolio-phase03/extra.json), [font fidelity](/tmp/portfolio-phase03/font-verify-4400.json), [print page renderings](/tmp/portfolio-phase03/evidence/print-overview.png), [standalone smoke output](/tmp/portfolio-phase03/smoke.log).

## Remaining bottlenecks and production monitoring

- **Mobile release targets remain open.** Home's portrait is still the LCP, with 3.27 s median. The text LCP routes now land between 2.68 and 2.90 s. Shared runtime work remains the main TBT contributor. Font transfer savings alone cannot remove framework boot and hydration associated with existing interactive navigation.
- **Separate image optimization latency from browser scheduling on the hosted build.** Compare cold and warm optimized portrait requests on Vercel, including cache behavior and selected variant. Re-run the production mobile benchmark under controlled CPU conditions before considering a hosted image strategy change.
- **Use repeatable monitoring without new integrations.** Run the same five-route Lighthouse profiles against the production artifact and record medians plus trace details. Track mobile LCP and TBT along with transfer sizes. Use field CWV from CrUX when the origin has sufficient public data. These local tests do not establish production INP, cache behavior, or real-user CWV.
- **Future language content.** A page with characters outside the new range can request both the subset and the full original. Revisit subset partitioning only if the portfolio's language mix or measured font waterfall changes.

**A-03 status: partially resolved.** Every tested mobile route improved in the three-run median and desktop Performance reached 100. The mobile median scores, LCP and TBT still miss the stated targets. There was no hosted deployment.

## Evidence and modified files

- `src/app/layout.tsx` and `src/app/globals.css` — locally preloaded subset with full Inter fallback.
- `src/app/fonts/inter/PortfolioText.woff2` — used production asset generated from the existing licensed source. The original WOFF2 files, licenses and portrait remain byte-for-byte intact.
- `docs/remediation/phase-03-performance.md` — this report.
- `/tmp/portfolio-phase03/` — [benchmark harness](/tmp/portfolio-phase03/bench.mjs), [baseline measurements and waterfalls](/tmp/portfolio-phase03/baseline.ndjson), [final measurements and waterfalls](/tmp/portfolio-phase03/final.ndjson), [font-only iteration](/tmp/portfolio-phase03/font.ndjson), [prefetch iteration](/tmp/portfolio-phase03/prefetch.ndjson), [portrait iteration](/tmp/portfolio-phase03/portrait.ndjson). Representative `*.trace.json.gz` files are in the same temporary directory.

No professional content, dependency manifest, lockfile, or downloadable resume was edited. Nothing was committed, pushed or deployed.
