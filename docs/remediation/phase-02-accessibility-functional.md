# Phase 2 — Accessibility and functional quality

- **Date:** December 7, 2026
- **Branch:** `feature/professional-portfolio`
- **Scope:** A-04, A-06, A-07, A-08, A-09 and A-13 from the [pre-production audit](../pre-production-audit.md), preserving the [Phase 1 lockfile and build](phase-01-build-security.md).

## Baseline and changes by finding

Chrome reproduced all six findings on the retained Phase 1 Turbopack standalone build. Both environments used the same reserved canonical-origin fixture. The baseline checks sampled the affected routes at 390 and 1440 CSS px. The original audit supplies the complete earlier axe matrix.

| Finding | Reproduced baseline | Change and verification | Status |
|---|---|---|---|
| A-04 — Contrast | Patitas evolution had one failing label. FactoryFix architecture and ingestion had three. About had five flagged desktop indices. | Darkened secondary labels in the affected diagrams. About's decorative indices remain redundant to the chronological content and now meet text contrast independently. Computed ratios and axe results are below. | **Resolved** |
| A-06 — Resume semantics and readability | Resume went from H1 directly to experience H3s. Four generic timeline spans had unsupported `aria-label` attributes. Mobile accomplishment text was 11.5 px. | Added semantic H2s for the five resume sections, with H3s for roles, expertise and education/development entries. Marked dots decorative. Employment dates, including “Present,” still communicate status. Mobile accomplishment text is 14 px at 1.65 line height. Text-sized controls stayed accessible at 200%. The desktop timeline grid remains in place. | **Resolved** |
| A-07 — Brand names | Both shared links displayed “CR.” and had accessible name “Cristian Roche home.” | Both expose one name per link, “CR. — Cristian Roche home.” Axe cleared label-in-name. The Chrome accessibility tree and clicks confirmed the names and home destinations. | **Resolved** |
| A-08 — Navigation and fragments | Work was unselected on case studies. Escape left the mobile drawer open. The Patitas heading began at 52.5 px under a 68 px mobile header and 62.5 px under a 76 px desktop header. | Shared the path matcher, separated selected-section styling from exact page semantics, and used the actual header-height token plus 12 px of scroll padding. The disclosure closes on Escape and selection. Escape restores focus to its button. The skip link now focuses main. | **Resolved** |
| A-09 — Print pagination | Chrome produced three A4 pages at both viewport sizes, with a sparse third page. | Separated print styles from mobile screen typography, tightened print spacing, set competencies in two columns, and controlled heading and bullet fragmentation. Both browser PDFs now print to two readable A4 pages. | **Resolved** |
| A-13 — Short-page footer | At 390 × 900 and 1440 × 900, the 404 footer ended around 453 and 467 px, respectively. | A flexible shell with a dynamic viewport minimum gives main the spare space on short pages. The 404 footer reaches the viewport bottom at all eight tested widths and on both additional short mobile viewports. Long pages keep the footer in normal document flow. | **Resolved** |

### Computed contrast

Ratios use the rendered foreground and nearest opaque background in Chrome, checked at 1440 px. Axe retested both 390 and 1440 px. `#475569` is scoped to diagram sublabels through a token, leaving the shared slate color intact. Informative text clears 4.5:1 on every listed surface. The About indices retain their existing presentation role and satisfy 4.5:1 as well. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

| Rendered text / surface | Before | After |
|---|---|---|
| Patitas evolution, light blue `#e8eff8` | `#64748b` · 4.11:1 | `#475569` · 6.54:1 |
| Patitas evolution, white `#ffffff` | `#64748b` · 4.76:1 | `#475569` · 7.58:1 |
| FactoryFix architecture and ingestion, light blue `#e8eff8` | `#64748b` · 4.11:1 | `#475569` · 6.54:1 |
| FactoryFix equivalent sublabels, `#f8fafc` | `#64748b` · 4.55:1 | `#475569` · 7.24:1 |
| About progression indices, white `#ffffff` | `#9aaabe` · 2.37:1 | `#64748b` · 4.76:1 |

## Accessibility, navigation and responsiveness

- **axe-core 4.14.1:** Zero violations in all 20 scans across the nine public routes and custom 404 at 390 and 1440 px, using available WCAG 2.0, 2.1 and 2.2 A/AA rules. The original label-in-name, prohibited ARIA and contrast failures were absent in the new scans. Axe left manual-review items under `color-contrast` and `aria-prohibited-attr` on some existing non-resume elements. This is automated coverage, with separate manual checks below.
- **Keyboard:** Initial Tab revealed the skip link with a solid outline. Enter focused `main`, and the next Tab entered content. On mobile, Enter opened the disclosure, its accessible name and expanded state updated, and Tab moved to About. Escape closed it, returned visible focus to the button and set expanded to false. Selecting About closed the disclosure. The closed menu is hidden and its control has a stable target ID.
- **Navigation semantics:** Both menus styled Work as selected on all three case studies without `aria-current`. Work, About, Resume, Insights and Contact had exact-page `aria-current="page"` on their corresponding routes. The two brand links route home at mobile and desktop widths.
- **Fragments:** Direct URLs and client navigation from About to the Patitas AI section landed the target about 12 px below the sticky header at 390 and 1440 px. The heading started at about 132 and 151 px, respectively. Checked `#main` via the skip link and About's `#professional-development-heading` via direct URL. At both widths Back returned to About and Forward restored the Patitas fragment URL after client history settled. Chromium computed smooth scrolling by default and auto under reduced motion.
- **Resume text resize:** Doubled computed text sizes at 320, 390 and 720 px. Accomplishment text changed from 14 to 28 px. No horizontal overflow occurred, long text wrapped, and both resume controls stayed inside the viewport. The name can wrap within a word at 320 px under this stress test. At 320 px and doubled text, keyboard traversal reached LinkedIn, Download PDF and Print Resume, each with visible focus. Chrome's accessibility tree exposed the name H1, five section H2s and subordinate H3s. This was a text-only stress test.
- **Responsive matrix:** Rendered `/`, `/about`, `/work`, all three case studies, `/resume`, `/insights`, `/contact` and a custom 404 at **320, 375, 390, 430, 768, 1024, 1440 and 1920 px**, for 80 visits at 900 px height. All nine public routes returned HTTP 200 and the custom page returned 404. No document horizontal overflow, failed image decodes, or unexpected console, page or network errors were observed. Mobile header appeared through 768 px and desktop from 1024 px in the matrix. At 320 × 568 and 390 × 844 the 404 footer also reached the viewport bottom. Patitas retained its long-page height and footer at document end.

Evidence from the local test run: [mobile comparison](/tmp/portfolio-phase02/evidence/mobile-comparison.png), [Patitas diagram before](/tmp/portfolio-phase02/evidence/before-patitas-seguras-detail.png) and [after](/tmp/portfolio-phase02/evidence/after-patitas-seguras-detail.png), [FactoryFix diagram before](/tmp/portfolio-phase02/evidence/before-factoryfix-detail.png) and [after](/tmp/portfolio-phase02/evidence/after-factoryfix-detail.png), [browser and axe results](/tmp/portfolio-phase02/results.json).

## Lighthouse

Lighthouse 12.8.2 used its mobile and desktop profiles with Chrome 158 against both standalone production builds. Every requested after score was **100 for Accessibility**. Resume mobile Best Practices improved from 96 to 100. The table shows paired Accessibility and Performance scores plus after-build lab metrics. Timing columns are seconds, except TBT in milliseconds.

| Route | Profile | Accessibility | Performance | FCP | LCP | Speed Index | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `/` | Mobile | 100 → 100 | 78 → 71 | 0.94 | 4.09 | 1.03 | 616 | 0.000 |
| `/` | Desktop | 100 → 100 | 99 → 99 | 0.26 | 0.84 | 0.40 | 22 | 0.000 |
| `/work/patitas-seguras` | Mobile | 96 → 100 | 77 → 80 | 0.92 | 3.92 | 0.92 | 348 | 0.000 |
| `/work/patitas-seguras` | Desktop | 96 → 100 | 99 → 99 | 0.26 | 0.83 | 0.28 | 17 | 0.000 |
| `/work/factoryfix` | Mobile | 96 → 100 | 81 → 80 | 0.92 | 3.85 | 0.92 | 358 | 0.000 |
| `/work/factoryfix` | Desktop | 96 → 100 | 100 → 100 | 0.26 | 0.78 | 0.32 | 51 | 0.000 |
| `/resume` | Mobile | 94 → 100 | 82 → 82 | 0.93 | 3.78 | 0.93 | 329 | 0.000 |
| `/resume` | Desktop | 94 → 100 | 99 → 100 | 0.26 | 0.77 | 0.26 | 39 | 0.000 |
| `/about` | Mobile | 100 → 100 | 79 → 70 | 0.93 | 3.93 | 1.12 | 761 | 0.000 |
| `/about` | Desktop | 96 → 100 | 100 → 100 | 0.26 | 0.78 | 0.35 | 35 | 0.000 |
| `/contact` | Mobile | 100 → 100 | 82 → 83 | 0.91 | 3.76 | 0.91 | 299 | 0.000 |
| `/contact` | Desktop | 100 → 100 | 100 → 100 | 0.26 | 0.77 | 0.26 | 50 | 0.000 |

The initial mobile Home and About decreases did not repeat in two additional paired runs. Three-run performance medians were 74 → 76 for Home and 79 → 80 for About. These are local lab samples. Mobile performance remains below 95, and optimization remains outside Phase 2. [Original pairs](/tmp/portfolio-phase02/lighthouse.ndjson), [repeat pairs](/tmp/portfolio-phase02/lighthouse-mobile-repeats.ndjson).

## Browser print and downloadable PDF

| Chromium viewport | Before A4 pages | After A4 pages |
|---|---:|---:|
| 390 × 900 | 3 | 2 |
| 1440 × 900 | 3 | 2 |

Visually inspected all baseline and final pages generated by Chrome with the CSS A4 page size. The final pages have 10 pt main text, visible accomplishment bullets, and no observed clipping or orphaned section/job headings. Page one ends after the GlobalLogic accomplishments. Page two begins with the Belatrix dates, job heading and first bullet, and ends with the existing resume note. The print CSS hides navigation, footer and actions and uses normal document flow. A before/after DOM comparison confirmed all 58 sampled print content entries were text-identical, including job accomplishments, professional development, and the closing note. The Print Resume button invoked `window.print()` in the browser action check.

Chrome downloaded `Cristian_Roche_Executive_Resume.pdf`. The saved bytes and HTTP response matched `public/resume.pdf`. The repository PDF's before and after SHA-256 matched `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4`. [Mobile print comparison](/tmp/portfolio-phase02/evidence/print-comparison-390.png), [desktop print comparison](/tmp/portfolio-phase02/evidence/print-comparison-1440.png).

## Build and security regression

| Check | Result |
|---|---|
| `npm run lint` | Exit 0. |
| `npm run typecheck` | Exit 0. |
| `npm run build` | Exit 0 with default Turbopack on Node 20.19.6 and npm 10.8.2. Generated 20 framework-reported static pages. The two existing Insights dynamic-filesystem tracing warnings remain. |
| `npm audit --omit=dev` | Exit 0. Zero production findings. |
| Integrity | `package.json`, `package-lock.json` and `public/resume.pdf` all matched their baseline SHA-256 values. |

Validation used an isolated copy of the active source with the Phase 1 installation, an audit-only canonical origin and the generated standalone `server.js`. Static and public assets were copied into the temporary standalone package. No dependencies were added or upgraded.

## Modified files

- `src/app/globals.css`, `src/app/layout.tsx` — Scoped color and typography, print rules, shell layout, fragment offsets and skip focus.
- `src/components/layout/Header.tsx`, `Footer.tsx`, `DesktopNavigation.tsx`, `MobileMenu.tsx`, `navigation.ts` — Shared names, exact page and section state, and disclosure keyboard behavior.
- `src/components/pages/ResumePage.tsx`, `src/components/ui/Timeline.tsx`, `src/components/ui/ProfessionalDevelopment.tsx` — Resume headings and decorative timeline dots.
- `docs/remediation/phase-02-accessibility-functional.md` — Remediation record and evidence.

## Limitations

The accessibility pass combines automation, computed colors, Chrome's accessibility tree and focused interaction checks. Full assistive-technology and cross-browser WCAG testing remain outside the verified coverage. Print validation covers Chromium-generated A4 output at the specified screen widths. Physical printer margins and other browser print engines may paginate differently. The application was tested locally and no Vercel release was attempted.

No professional claims, downloadable PDF, or dependency files changed. Nothing was committed, pushed or deployed.
