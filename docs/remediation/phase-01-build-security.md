# Phase 1 — Build and dependency security

- **Date:** December 7, 2026
- **Branch:** `feature/professional-portfolio`
- **Scope:** A-01 and A-02 in [the pre-production audit](../pre-production-audit.md)

## Baseline

The worktree contained 64 status entries from the portfolio migration, including existing changes to both npm files and the untracked audit report. The isolated workspace started from copies of the active application, build configuration and npm files, including untracked Next.js source. The active install and existing build outputs were left in place.

Node 20.19.6 and npm 10.8.2 were used with npm lockfile v3. The locked Next.js version was 16.5.0, whose Node requirement is ≥20.9.0. `package.json` provided `next build`, `next start`, `eslint .` and `tsc --noEmit`. There were no existing overrides. Next uses App Router, the MDX plugin, and `output: 'standalone'`. The previous default build stopped in Turbopack during `src/app/globals.css` processing. The panic logs at `/tmp/next-panic-19d8c9b254830907616b4458eb919fce.log` and `/tmp/next-panic-506775fc2d7bb7b83f29301401c1686f.log` both attribute the failure to worker setup with a port bind permission error.

Fresh baseline `npm audit --json` and `npm audit --omit=dev --json` returned the same counts as the audit report. The three `npm explain` commands established the following ancestry on the installed baseline tree.

## Advisory details and dependency ancestry

The patched versions below refer to the affected installed major branch.

| Locked package | Registry advisory | Impact | Affected range | First patched |
|---|---|---|---|---|
| `braces@3.0.2` | [GHSA-grv7-fg5c-xmjg](https://github.com/advisories/GHSA-grv7-fg5c-xmjg) | High. Unbounded memory consumption during brace parsing | `<3.0.3` | 3.0.3 |
| `immutable@4.3.4` | [GHSA-wf6x-7x77-mvgw](https://github.com/advisories/GHSA-wf6x-7x77-mvgw) | High. Prototype pollution | `>=4.0.0-rc.1 <4.3.8` | 4.3.8 |
| `immutable@4.3.4` | [GHSA-xvcm-6775-5m9r](https://github.com/advisories/GHSA-xvcm-6775-5m9r) | High. Map/Set hash-collision denial of service | `>=4.0.0-beta.1 <4.3.9` | 4.3.9 |
| `immutable@4.3.4` | [GHSA-v56q-mh7h-f735](https://github.com/advisories/GHSA-v56q-mh7h-f735) | High. List trie overflow can prevent further progress | `>=4.0.0-rc.1 <4.3.9` | 4.3.9 |
| `picomatch@2.3.1` | [GHSA-3v7f-55p6-f55p](https://github.com/advisories/GHSA-3v7f-55p6-f55p) | Moderate. POSIX character-class handling can cause incorrect glob matches | `<2.3.2` | 2.3.2 |
| `picomatch@2.3.1` | [GHSA-c2c7-rcm5-vvqj](https://github.com/advisories/GHSA-c2c7-rcm5-vvqj) | High. Extglob processing can cause regex denial of service | `<2.3.2` | 2.3.2 |

- **braces:** Direct `next@16.5.0` → optional Sass peer `sass@1.58.1` → `chokidar@3.5.3` → `braces` (`~3.0.2`). A second path starts at direct dev dependency `eslint-config-next@16.5.0` → `@next/eslint-plugin-next@16.5.0` → `fast-glob@3.3.1` → `micromatch@4.0.5` → `braces` (`^3.0.2`).
- **immutable:** Direct `next@16.5.0` → optional Sass peer `sass@1.58.1` → `immutable` (`^4.0.0`).
- **picomatch:** Direct `next@16.5.0` → optional Sass peer `sass@1.58.1` → `chokidar@3.5.3` → `anymatch@3.1.3` (`^2.0.4`) and `readdirp@3.6.0` (`^2.2.1`) → `picomatch`. The ESLint path above reaches it through `micromatch@4.0.5` (`^2.3.1`). The separate dev copy `picomatch@4.0.7` under tinyglobby was unchanged.

GitHub marks the separate later [braces stack-exhaustion advisory](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm) and [picomatch repeated-extglob advisory](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) withdrawn. Neither appeared in the fresh npm results.

### Runtime exposure assessment

The resolved braces and picomatch 2.x packages support file watching and lint-time glob matching. The Immutable dependency supports the Sass toolchain. The current App Router uses CSS/PostCSS and local registered MDX. No first-party code path was identified that supplies request-controlled glob patterns or user-controlled data to these toolchain APIs. The RSS request handler resolves its own origin and publishes repository content. This assessment uses package ancestry, code review and artifact inspection.

In the earlier Webpack standalone output, Sass and Immutable had been copied, while neither braces nor the separately installed picomatch 2.x package directory was found. Being copied did not identify an active Sass invocation on a public route. The regenerated Turbopack standalone artifact contained none of those three npm package directories and no Sass directory. It included Next.js's separate bundled `next/dist/compiled/picomatch`, which is distinct from the audited lockfile package and is used by framework code including remote-image pattern validation. The portfolio configures local images and no remote image patterns. The lockfile remediation does not change that bundle. Actual Vercel output tracing was outside testing.

## Applied changes

Only `package-lock.json` changed among application files. In the isolated copy, `npm update braces immutable picomatch --package-lock-only --ignore-scripts --no-audit` resolved braces **3.0.3**, immutable **4.3.9**, and picomatch **2.3.2** within the existing parent ranges. Braces 3.0.3 requires `fill-range ^7.1.1`, so the lock moved it from 7.0.1 to 7.1.1. npm refreshed license metadata on two entries whose versions stayed fixed. There were no direct updates, overrides or accepted exceptions. Next, React, source, build scripts, and configuration were unchanged.

| npm audit scope | Before | After |
|---|---|---|
| Full | 7 package findings, 5 high, 1 moderate, 1 low | 4 package findings, 2 high, 1 moderate, 1 low |
| Production only | 3 high package findings | 0 findings |

The full audit still reports high findings in `browserslist` and `flatted`, a moderate finding in `micromatch`, and a low finding in `@babel/core`. They are outside A-01's production-only remediation. No audit filter or fix command was used.

## Clean install and build verification

| Check | Result |
|---|---|
| `npm ci --no-audit` | Exit 0, 543 packages installed in the temporary workspace. npm warned that ESLint 9.39.5 is unsupported. Audits ran separately. |
| `npm run lint` | Exit 0, no diagnostics. |
| `npm run typecheck` | Exit 0, no diagnostics. |
| `npm run build` under `strace -f -e trace=bind,socket` | Exit 0 with Turbopack 16.5.0 and no canonical origin configured. Compiled, checked TypeScript and generated 20 framework-reported static pages. |
| `NEXT_PUBLIC_SITE_URL=https://portfolio.example.invalid npm run build` | Exit 0 using the unchanged default Turbopack command without tracing. The reserved test origin was used solely for smoke coverage. |
| `npm audit --omit=dev` after installation | Exit 0, found 0 vulnerabilities. |

The ordinary sandbox denied IPv4 TCP socket creation with `EPERM`. In the escalated clean build, the traced worker's bind to an ephemeral `127.0.0.1` port succeeded. The default command completed with the same Node major and Next/config versions as the prior audit. This supports an environment permission failure rather than a CSS or Tailwind defect. It does not establish the exact restriction that remained on the earlier escalated retry. The clean install verifies the current lockfile and avoids relying on the owner's installed packages.

Both successful builds emitted two Turbopack warnings for dynamic filesystem access in `src/data/insights.ts:78` and `:84`, causing broad project tracing. The isolated standalone package contains application source and configuration beyond the minimal runtime bundle. Review packaging contents on the release platform before distributing standalone output. This phase leaves editorial code and tracing configuration unchanged.

## Production smoke tests

The smoke build used the existing standalone configuration. `public` and `.next/static` were copied into the generated standalone layout, following the installed Next.js guide. The test launched the generated `server.js` bound to loopback. It was repeated from a detached copy outside the clean install's project tree.

| Check | Observed result |
|---|---|
| Home, About, Work, Patitas Seguras, FactoryFix, K4Connect, Resume, Insights, Contact | HTTP 200 in Chrome. Each rendered its page heading. All observed page images decoded. |
| Unknown URL | HTTP 404 with custom “This page isn’t available.” content. |
| Browser diagnostics | No unexpected console warnings/errors, page exceptions, failed requests, or HTTP error responses. The deliberate 404 was expected. |
| `/resume.pdf` | HTTP 200, `application/pdf`, byte-for-byte match to the source PDF. |
| `/og` and OG endpoints for all three case studies | HTTP 200, `image/png`, 1200 × 630 each. |
| `/sitemap.xml` | HTTP 200 with all nine public URLs using the test origin. |
| `/robots.txt` | HTTP 200, crawl allowed and sitemap URL points to the test origin. |
| `/insights/feed.xml` | HTTP 200, RSS XML using the test origin, zero articles as expected. |

## Content consistency

Searches of current route code, typed professional data, MDX, publishable text files, extracted resume PDF text and the rendered public pages found no Mixpanel reference for Patitas Seguras. The only Mixpanel matches were two legacy FactoryFix tool lists in `src/assets/data/experience.json`. That JSON is outside `public` and no current route or component import was found. No professional content or tracking code was changed. There is no inconsistent Patitas reference to correct.

## Status, remaining risks and owner decisions

- **A-01 — Resolved.** A compatible lockfile update and fresh production-only audit removed the three reported package findings. Four dev-tree findings remain outside this phase.
- **A-02 — Resolved.** The clean isolated install produced a successful normal Turbopack build, repeated with an audit origin, and the detached standalone output passed the browser and HTTP smoke checks.
- **Production handoff.** No risk acceptance or version override requires approval for this phase. Actual Vercel build, artifact and production origin remain release checks. Use the project-selected Node major, then run `npm ci && npm run lint && npm run typecheck && npm run build && npm audit --omit=dev` in CI or a normal shell with worker loopback access. Review the tracing warnings and four out-of-scope advisories separately.

Only the lockfile and this report were changed. Nothing was committed, pushed or deployed.
