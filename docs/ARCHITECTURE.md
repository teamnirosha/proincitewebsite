# Architecture

## Stack
- Next.js 16.4 App Router, React 19.3, TypeScript, Tailwind CSS 4.3 (CSS-first tokens in `src/app/globals.css`).
- `cacheComponents` + `partialPrefetching` enabled (Next 16 defaults from `create-next-app`). Consequences:
  - Dynamic routes use `generateStaticParams` (must return ≥1 param) and call `notFound()` for unknown slugs. `dynamicParams` is not allowed.
  - Avoid `new Date()` / request APIs in server render paths outside `use cache`/Suspense.
- All public pages are prerendered static HTML (90 routes at last build).

## Layout
```
src/
  app/                    routes (home, services, standards, insights, about, contact, privacy)
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx
  components/
    layout/               SiteHeader, MobileNav (client), NavLink (client), SiteFooter, PageShell
    ui/                   primitives (Container, ButtonLink, KindBadge, Notice, JsonLd), Faq
    home/                 TrustBand, ControlMatrix, CtaBand
    art/                  MediaSlot + original SVG art (TwilightSkyline, GlassCorridor, ArchitecturalStudy)
    hub/                  CatalogueExplorer (client search/filter, SSR'd full list)
    contact/              EnquiryForm (client, NON-SUBMITTING preview)
  content/                typed seed content — the CMS contract
    types.ts taxonomy.ts catalogue.ts pillars.ts insights.ts faq.ts sources.ts
  lib/                    site config, SEO helpers, enquiry validation
supabase/migrations/      DRAFT schema (not applied)
tests/                    vitest: content integrity + validation
```

## Content model
`src/content/types.ts` is the contract. `EntryKind` distinguishes certifiable standards, guidance, regulations, frameworks, attestations, appraisal schemes, programs, individual credentials and service areas. Tests in `tests/content.test.ts` guard known classifications (e.g. ISO 26000 = guidance) and block copy claiming certificate-issuing authority.

`status: "reviewed"` requires dated official sources (`src/content/sources.ts`); everything else is a clearly labelled starter entry.

## SEO
- `pageMetadata()` (`src/lib/seo.ts`) → title, description, canonical, Open Graph, Twitter per page.
- JSON-LD: Organization + WebSite (root layout), BreadcrumbList (every inner page via `Breadcrumbs`), Article (insight). Only visible, confirmed facts — no address, contact, ratings or `sameAs`. No FAQPage schema.
- Indexing guard: `ALLOW_INDEXING=true` is required for `robots.txt` to allow crawling and for pages to drop `noindex`. Default is blocked.

## Supabase CMS path (next milestone)
1. Review/apply `supabase/migrations/0001_cms_schema.sql` (RLS: public reads only `starter`/`reviewed`).
2. Add a `ContentRepository` in `src/lib/content/` with two implementations: seed (current arrays) and Supabase (`@supabase/ssr` server client). Pages call the repository inside `'use cache'` functions with `cacheTag('catalogue')`.
3. Seed the DB from `src/content/*.ts` via a one-off script; keep the TS seed for tests/offline builds.
4. Editor UI at `/admin` behind Supabase Auth (role claim), with `revalidateTag` on publish.

## n8n integration path (deferred)
- Route handler `POST /api/ingest` verifying an HMAC header (`INGEST_WEBHOOK_SECRET`), validating payload shape, inserting into `ingestion_drafts` with `status='pending'`. **Never** publishes; an editor accepts/rejects in the CMS.
- Contact form → server action re-running `validateEnquiry()` → insert into `enquiries` → optional n8n webhook for notification. Requires final privacy notice first.
