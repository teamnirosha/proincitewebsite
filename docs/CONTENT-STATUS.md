# Content status — what is real vs placeholder

## Functional
- All routes render as static HTML; navigation, mobile menu (focus trap, Escape, scroll lock), skip link, focus styles, reduced motion.
- Knowledge hub: 69 typed entries, search + type/domain/jurisdiction filters, shareable URL state, entry pages with cross-links.
- SEO: per-page metadata, canonicals, OG image, sitemap, robots (blocked by default), JSON-LD.
- Enquiry form validation (client) and reusable validator.

## Placeholder / not connected
- **Contact form does not submit.** It says so on the page and after "Check enquiry".
- No email address, phone, office address, team, clients, testimonials, statistics or accreditations are published.
- Logo/mark is a provisional original design.
- CMS: schema draft only; no Supabase client, credentials or admin UI.
- Privacy notice is a status page, not a final notice.
- 64 of 69 catalogue entries are "starter" (classification/orientation only).

## Indicative content pending source review
- **Control overlap matrix** (`src/content/control-themes.ts`): theme-level coverage for ISO/IEC 27001, SOC 2, DPDP Act and ISO/IEC 42001 is Proincite's indicative view, labelled on the page as not a clause crosswalk. Verify each cell against current editions (AICPA Trust Services Criteria, DPDP Act and Rules, ISO/IEC 42001 Annex A) before relying on it commercially.

## Service depth & mindmaps (added 2026-11-28) — needs expert review
- `src/content/service-depth.ts`: each pillar's theoretical foundation, five-phase lifecycle, artifacts, handoff criteria and linked standards. These also feed the interactive maps (`ServiceMindmap`, built by `src/content/mindmaps.ts`).
- `src/content/entry-details.ts`: 16 subjects now carry first-principles depth (foundation, structure, engagement approach, outcomes). The 8 newly added are CMMI, ISO 9001, ISO 22301, ISO/IEC 20000-1, PCI DSS, GDPR, NIST AI RMF and ISO 31000.
- **How it was written:**
  - Original prose. cunixinfotech.com was used only as a structural benchmark (definition → process → benefits → variants); no text was copied.
  - No metrics, durations, prices or authorizations.
  - Edition-sensitive points tell the reader to confirm the current edition: ISO/IEC 27701, ISO 9001, PCI DSS, the HIPAA Security Rule and the DPDP Rules commencement.
- **Review needed:** a practitioner should review the wording before launch. Entries keep their `starter` status until checked against dated official sources (`docs/SOURCES.md`).

## Content & SEO audit (2026-11-28)
- Every catalogue entry now has subject-specific context, applicability and scope (`src/content/entry-briefs.ts` for the 53 entries without full detail). Edition- or circular-sensitive points tell readers to confirm the current version. Entries stay `starter` until source-reviewed.
- Search titles (30–60 chars incl. " | Proincite") and descriptions (140–160 chars) are unique on every route; dynamic-route rules are enforced by `tests/seo-content.test.ts`.
- Intentional repetition: the accreditation disclaimer and the kind definition/outcome under "Classification" on each standards page, plus navigation cards (related entries, other services).
- `ServiceMindmap` and `src/content/mindmaps.ts` are no longer rendered by any page (removed from the service pages after 2026-11-28 16:07); kept, not deleted.

## Insights blog & admin (added 2026-11-28)
- Posts live in the Supabase `blogs` table and are managed at `/admin`. Only `published` rows reach /insights, the homepage strip and the sitemap (query filter + RLS); drafts stay in /admin.
- `supabase/migrations/0004_seed_blogs.sql` seeds seven original articles (ISO/IEC 27001 certification and surveillance, SOC 2, DPDP vs GDPR, ISO/IEC 42001, CMMI appraisals, ISO 22301). Topic list only was benchmarked against cunixinfotech.com/blogs; no text was copied. They need practitioner review like the rest of the content; date-sensitive points (DPDP Rules commencement, CMMI rating validity) tell readers to confirm.
- `supabase/migrations/0005_admin_policies.sql` limits admin RLS to `public.is_admin()` and enables enquiry deletion.

## Needs business confirmation before publishing
- Engagement response times / SLAs (the CTA band deliberately states next steps without time commitments).
- Direct vs partner delivery model per service; any scheme authorizations (e.g. CMMI partner status, auditor empanelment for Indian regulators, certification-body relationships).
- Contact channels, registered entity, office locations.
- Leadership bios and verifiable credentials.

## Editorial rules
- Original wording only; never reproduce standards text.
- Do not label guidance, laws, attestations or credentials as certifications.
- Mark an entry `reviewed` only with dated official sources; log reviews in `docs/SOURCES.md`.
