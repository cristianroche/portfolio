# Phase 6A — Production release preparation

- **Prepared:** 2026-12-08
- **Release branch:** `feature/professional-portfolio`
- **Candidate:** `03a104fb4ca980cb41dfb537ee3d1e5705e72e1e`
- **Production branch configured in repository guidance:** `main`

## Recommendation

**GO for production with accepted mobile performance debt, conditional on the owner completing the manual checks below.** The owner accepts the single-run Preview Lighthouse values of 2.9 s LCP and 500 ms TBT as non-blocking for initial release. Those values remain above the stated targets. They are lab data, not real-user Core Web Vitals. No known security, privacy or functional blocker is established by the supplied evidence. Hosted artifact contents, pull request state, and Production-domain indexing are not verified from this workspace and must be checked before release.

No application source, dependency, screenshot or resume file was changed in this phase. The Phase 5B report has been updated with the owner's latest Lighthouse evidence and procedure.

## Repository and integrity review

The checked-out branch is `feature/professional-portfolio` at `03a104f`, tracking `origin/feature/professional-portfolio`. `main` and `origin/main` are at `5661345`. The branch contains the Next.js migration and targeted homepage portrait priority commit. `git diff main...feature/professional-portfolio --check` reports existing whitespace in the Inter license file and extra blank lines at the ends of `Footer.tsx` and `CaseStudyPage.tsx`. These are within the already-reviewed release history and are unrelated to Phase 6A.

The local working tree has a modified Phase 5B report and untracked `.vscode/`, `internal/`, `next-env.d.ts`, duplicate public photos, and `src/assets/`. Preserve these local files. Do not stage them for a PR or release. The legacy `src/assets/data/personal_data.json` is not in the branch commit tree. The `src/assets/` copy on disk is an untracked local archive. Earlier reports identify the internal editorial roadmap under `internal/` as private. Keep both outside the PR and deployment source.

The approved PDF and four sanitized Patitas image checksums were previously verified against the release commit and are listed in Phase 5B. No new file hashes were computed in this review. The owner reports that the pushed Preview is operational and has been manually validated.

## Production configuration derived from the implementation

- **Framework/build:** Vercel Next.js preset, repository root, Node.js 22.x per the reviewed Phase 5A deployment configuration, npm lockfile, `npm ci`, `npm run build`, automatic output detection. `next.config.ts` uses standalone output for the application. Keep Vercel's native Next.js output handling. The project default build uses Turbopack. The owner's `--webpack` invocation was validation-only.
- **Required public environment variable:** `NEXT_PUBLIC_SITE_URL`. Source in `src/data/site.ts` reads it as the explicit canonical origin. Set it in Vercel's **Production** environment to the owner-selected HTTPS origin with hostname only and no path, query, or fragment. The production implementation rejects localhost. The final public domain has not been supplied, so it is intentionally unspecified here.
- **Vercel system variables:** Keep automatic exposure of system environment variables enabled. The code uses `VERCEL_ENV` and `VERCEL_URL` to detect Preview and select its generated host. In non-Preview production, it checks `VERCEL_PROJECT_PRODUCTION_URL`, then `VERCEL_URL`, unless the explicit `NEXT_PUBLIC_SITE_URL` is set. Set the explicit Production origin to avoid canonical URLs depending on a deployment hostname. No other application runtime environment variable is declared as required by the inspected source.
- **Preview:** Leave custom `NEXT_PUBLIC_SITE_URL` unset. Keep Vercel Authentication deployment protection. `site.ts` detects `VERCEL_ENV === 'preview'`, derives Preview metadata from `VERCEL_URL`, and sets `noIndex`. `layout.tsx` emits noindex robots metadata. `robots.ts` permits crawling so the noindex directive can be seen. Do not disable protection or Preview noindex.
- **Production indexing:** With a valid Production URL and `VERCEL_ENV !== 'preview'`, `site.ts` sets `noIndex` false. `layout.tsx` emits index/follow metadata, `sitemap.ts` builds canonical URLs from the configured origin, and `robots.ts` allows crawling and references the sitemap. Confirm actual Production HTML and response headers, including that no edge `X-Robots-Tag: noindex` remains.
- **Canonical/Open Graph:** `layout.tsx` uses `publicCanonical('/')` for the root canonical and Open Graph URL and `absoluteUrl('/og')` for the social image. Page metadata utilities derive route canonical URLs from the same site URL. Verify all emitted production URLs use the chosen HTTPS domain and contain no Preview or localhost hostname.

No custom secret is required for the reviewed portfolio application. Do not expose any Vercel token or system variable in client configuration beyond the application's existing public URL variable.

## Security, privacy and artifact review

**Verified from source/repository evidence:** the release tree lacks the legacy `src/assets/data/personal_data.json`, unredacted Patitas screenshot names, `resources/`, and `internal/`. The only Patitas public screenshots are the four sanitized derivatives. The approved PDF is tracked as `public/resume.pdf`. Historical remediation records local security audit and regression results.

**Owner-provided:** the current Preview is operational, manual functional, visual, responsive, privacy and indexing checks are complete, and `npm audit --omit=dev` returned zero vulnerabilities. The latest mobile Lighthouse run reports Accessibility and Best Practices 100.

**Pending dashboard verification:** the two Turbopack filesystem tracing warnings at `src/data/insights.ts` lines 78 and 84 can broaden traced files and deployment size. The path validation limits the read to registered MDX files under `content/insights/`, but this does not prove the resulting Vercel function artifact excludes unrelated files. Inspect Vercel build output or function file inventory and size. Confirm it excludes local `src/assets/`, private contact data, original screenshots, local `resources/`, unpublished article drafts and internal documents. Confirm preview and production protection/index headers. Do not suppress the warnings or refactor Insights as part of this preparation.

## Release checklist

### Pull request readiness

- [ ] Confirm a PR from `feature/professional-portfolio` to `main` exists.
- [ ] Confirm the PR includes only the intended release commits and no local untracked material.
- [ ] Verify the PR diff, required reviews, CI and branch protection checks.
- [ ] Obtain owner approval before merging. PR status and approvals were not accessible in this review.

### Vercel and Production variables

- [ ] Confirm Production branch is `main`, framework preset is Next.js, Node is 22.x, npm uses the committed lockfile, install is `npm ci`, build is `npm run build`, and output directory is automatic.
- [ ] Choose the public canonical HTTPS origin.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to that exact origin for Production only. Keep it unset for Preview.
- [ ] Enable automatic Vercel system variables.
- [ ] Preserve Vercel Authentication protection and noindex behavior on Preview.
- [ ] Do not attach the Production domain to Preview.

### Artifact and functional validation

- [ ] Inspect Vercel's generated server/function file list and sizes. Check the Insights trace warnings for unintended files and drafts.
- [ ] Confirm the runtime audit is current for the merged lockfile and remains zero production vulnerabilities. The zero finding currently cited is owner-provided.
- [ ] Run signed-in production smoke checks for `/`, `/about`, `/work`, all case studies, `/resume`, `/insights`, `/contact`, unknown routes, navigation, print, PDF download, OG endpoints, sitemap, robots and RSS.
- [ ] Verify published articles appear and draft/unknown articles do not become public routes.
- [ ] Check browser console, resource failures and image loading.
- [ ] Confirm PDF SHA-256 `38dfa386c54c91ecc836ab3239240e85da63bedf40c94ce8695e8082b78e0bb4` and the four screenshot hashes in Phase 5B.

### Merge, deployment, SEO and rollback

- [ ] After required review and owner approval, merge the PR to `main` using repository branch protections.
- [ ] Let Vercel build the merge commit in Production with the Production-only canonical origin. Record SHA, deployment ID, completion status and build log.
- [ ] On the actual Production host, verify page title, description, canonical, Open Graph and JSON-LD URLs use the chosen origin and contain no localhost/Preview URL.
- [ ] Verify HTML is indexable and response headers do not send `X-Robots-Tag: noindex`. Verify `robots.txt` allows crawling and points to the correct sitemap. Verify sitemap and RSS use only the canonical Production origin.
- [ ] Keep the previous Production deployment available. For a regression, use Vercel Instant Rollback when eligible, verify routes and indexing after rollback, retain logs, and stop further rollout. If unavailable, redeploy the last approved commit through the normal Production build.

## Remaining owner actions

1. Select and provide the intended Production canonical domain.
2. Review the Phase 5B and Phase 6A reports, and complete Vercel artifact, environment, protection, and indexing checks.
3. Confirm PR existence and required review/CI status, then approve merge.
4. After merge, verify the Production deployment and smoke checklist before announcing the site.

No merge or Production deployment is authorized by this report. Keep the mobile LCP/TBT deviation recorded as accepted debt. The current single-run Preview scores are Performance 83, Accessibility 100, Best Practices 100, SEO 69, FCP 1.2 s, LCP 2.9 s, TBT 500 ms, CLS 0, Speed Index 1.2 s. These are lab results only. No real-user INP or Core Web Vitals data is available.
