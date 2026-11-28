# Proincite Consulting — proincite.com

Marketing site and knowledge hub. Next.js 16 (App Router) · TypeScript · Tailwind CSS 4.

## Run locally
```bash
npm install
cp .env.example .env.local   # optional; defaults work
npm run dev                  # http://localhost:3000
```

## Checks
```bash
npm run typecheck   # next typegen + tsc
npm run lint
npm test            # vitest: content integrity + form validation
npm run build
npm run check       # all of the above
```

## Deploy (Vercel — not yet done)
1. Import the repo in Vercel (framework auto-detected).
2. Set `NEXT_PUBLIC_SITE_URL=https://proincite.com`.
3. Set `ALLOW_INDEXING=true` **only** on the Production environment once launch is approved. Preview deployments stay `noindex`.

## Docs
- `docs/ARCHITECTURE.md` — structure, SEO, Supabase CMS and n8n integration paths
- `docs/DESIGN-SYSTEM.md` — palette, contrast, components, GSAP motion system
- `docs/ASSETS.md` — image slots, generation status (pending), sources and licences
- `docs/CONTENT-STATUS.md` — what is functional vs placeholder vs awaiting confirmation
- `docs/SOURCES.md` — official sources and review dates

## Next milestones
1. Confirm business facts (delivery model, authorizations, contact details) → publish.
2. Supabase CMS: apply reviewed schema, repository layer, editor UI with Auth, tag revalidation.
3. Source-verified service and catalogue pages (move entries from `starter` to `reviewed`).
4. Connect enquiries (server action + Supabase) after final privacy notice; optional n8n notification.
5. n8n draft ingestion endpoint (HMAC, drafts only, human approval).
