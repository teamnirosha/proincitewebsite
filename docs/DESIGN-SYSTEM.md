# Design system — "The Register", cinematic edition

## Art direction
Retains the original identity — archival paper, deep ink, Fraunces display serif, hairline rules, clause numbering, one vermilion signal — and adds a cinematic **night frame**: header, page heroes, approach band, insight cards and footer sit on a deep-ink surface lit by soft vermilion and verdigris light with fine grain. Content bodies stay on warm paper for long-form readability.

## Palette (tokens in `src/app/globals.css`)
| Role | Token | Hex |
|---|---|---|
| Primary (text, dark UI) | `ink` / `ink-2` / `ink-3` | #0c1a2b / #2a3647 / #4f5a68 |
| Frame surfaces | `night` / `night-2` / `night-3` | #07111d / #0d1a2a / #15263b |
| Ivory system | `paper` (canvas) / `paper-2` (recessed, `.bg-dots`) / `paper-3` / white cards + `line` border | #faf8f4 / #f2ede3 / #e6dfd1 / #ffffff + #e5dfd3 |
| Accent (restrained) | `signal` / `signal-deep` / `signal-on-ink` | #b0361b / #8c2812 / #f08a63 |
| Secondary | `verdigris` / `teal-on-ink` | #1e5e57 / #7cc8ba |
| Text on night | `mist` / `mist-2` | #c4cdd8 / #8f9bab |
| Decorative only | `brass` | #b08a45 |

Computed WCAG contrast (all ≥ 4.5:1 for text use): ink/paper 15.9 · ink-3/paper 6.4 · ink-3/paper-2 5.8 · signal/paper 5.6 · paper/signal 5.6 · mist/night 11.8 · mist-2/night 6.7 · signal-on-ink/night 7.7 · teal-on-ink/night 9.8 · ink on signal-on-ink (hover buttons) 7.1. Focus rings: signal on paper, signal-on-ink on night, paper on vermilion.

## Homepage features (v3)
- **Glass header:** translucent night layer with backdrop blur on an inner element (never on `<header>`, which would trap the fixed mobile menu); hairline + shadow on scroll; site-wide scroll-progress rule (`HeaderScrollState`, transform only).
- **Hero:** ~92svh, scope pill with decorative pulse dot, SplitText headline, magnetic primary CTA with sliding arrow, glass telemetry strip with count-up numbers (final values server-rendered and duplicated in `sr-only` text).
- **Hero backdrop** (replaced the former interactive dial, 2026-11-28): full-bleed `MediaSlot` (`heroBackdrop`) behind layered scrims — horizontal navy gradient (1.0 → 0.95 at 40% → 0.84 at 62% → 0.15), radial vignette, bottom fade; heavier vertical scrim below `lg`. Hero pill and telemetry use `bg-night/55` glass. Worst-case computed contrast with a lit window directly behind text (desktop at 62% width / mobile): mist 9.3 / 8.2:1, mist-2 5.3 / 4.7:1 (mist-2 is only used inside the glass panels: 5.9:1), signal-on-ink 6.0 / 5.4:1, paper ≥ 12:1. Approach band worst case (vanishing-point glow behind step text): mist 9.2:1, signal-on-ink 5.3:1.
- **Photography** (2026-11-28; supersedes the SVG stand-ins and the contrast figures in the previous bullet): openly licensed Commons photos — see `docs/ASSETS.md` and /credits. `MediaSlot` renders `next/image` (`fill`, `object-cover`, per-slot `object-position`; the hero uses `priority`, `fetchPriority="high"`, `sizes="100vw"`, `object-right`), always decorative (`alt=""`, `aria-hidden`).
  - Hero: directional scrim `from-night/90 via-night/55 (60%) to-night/15` plus a soft text-protection radial behind the copy column only, so the right side of the photo stays clear. Below `lg` a vertical scrim is used instead.
  - Page headers on /services, /services/[slug], /standards (+ entries), /insights (+ articles), /about, /contact: the same directional scrim and text protection. /privacy and 404 keep the watermark glyph.
  - Approach band: balanced scrim (.88 → .70 → .60); step text sits on dark glass panels. CTA band: navy → teal scrim with a coral glow.
  - Pillar cards carry photo headers with hover zoom; framed editorial photos appear in the homepage context section, Services, About and every service page.
  - Contrast was measured on the real photos in the browser (method in `docs/ASSETS.md`): all hero, header, approach and CTA text passes WCAG AA at desktop and mobile.
- **Two-tone headings:** every major `h1`/`h2` pairs a primary colour with an italic `<em>` phrase. On light surfaces it is ink with vermilion `#b0361b`; on dark (`.on-ink`) surfaces, off-white `#faf8f4` with coral `#f08a63`. The global rules live in `globals.css`. Data-driven titles use `twoTone()` (`src/lib/two-tone.tsx`), which marks up the closing phrase without changing the words. Eyebrows follow the same pairing (vermilion/coral, with § numbering).
- **Motion reliability (2026-11-28 audit):**
  - The landing timeline is created paused and starts two frames after setup, so a setup stall never makes it start mid-ease.
  - The hero backdrop is pre-painted at `scale(1.08)` by the CSS gate, so GSAP takes over with no snap.
  - Hero/header parallax uses a `top top` range starting at `yPercent: 0`, so there is no initial jump. Other parallax layers use a 0.4s scrub.
  - Landing and counters replay on every route mount, including routes React `<Activity>` re-shows, but not on breakpoint re-runs.
  - `ScrollTrigger.refresh()` runs after setup, `document.fonts.ready`, window `load` and lazy image loads (debounced 150ms); `ignoreMobileResize` is on.
  - The header reaches its floating-capsule state with opacity/transform only (zero CLS). The mobile menu panel is portalled to `<body>` because the header's content row is transformed when scrolled.
  - Measured in headless Edge: 1.0px largest idle frame-to-frame backdrop move, CLS 0, p95 scroll frame 18.7ms.
- **Responsive audit (2026-11-28):**
  - Audited 16 representative routes at 320, 375, 390, 844×390 (landscape), 768, 1024, 1280, 1440 and 1920 CSS px. No page-wide horizontal overflow, clipped text, broken or stretched images.
  - Service-page entry rows wrap the kind badge under long names (previously overflowed at 320px).
  - The mobile menu keeps the toggle ("Close menu") inside its focus cycle. It is compact on short (landscape) screens, respects safe-area insets and uses `overscroll-contain`.
  - Hit areas: breadcrumbs ≥24px; standalone text links ("View all", "All services", matrix guide link) ≥44px; form checkboxes 18px inside 48px labels and no longer shrink.
  - The pillar-card focus ring is drawn inset, so `overflow-hidden` no longer clips it.
  - Reflow verified at 200% and 400% zoom equivalents (640 / 320 CSS px).
- **Motion and images:** photos are never hidden with opacity. Hero and header backdrops use a scale-settle only. Framed images use a clip-path wipe (`data-reveal="image"`). Any reveal block or stagger child that contains a photo moves but does not fade, and the CSS pre-hide skips such blocks via `:has([data-media-slot])`. SplitText word masks are padded so italic glyphs are not clipped.
- **Navigation:** Home link first (active only on `/` via `isActivePath`), in desktop and mobile menus.
- **Trust band:** text-only framework names, marquee pauses on hover/focus and is static under reduced motion; duplicate copy is `aria-hidden`; explicit no-affiliation statement.
- **Context bento:** sticky left rail + staggered white cards with original icons, Roman numerals, hover lift (−4px) and animated top rule.
- **Control overlap matrix** (`ControlMatrix`, data in `src/content/control-themes.ts`): ARIA tabs + data table, overlap summary panel. Indicative, theme-level only — labelled as not a clause crosswalk.
- **Dark CTA band** with next steps (no response-time commitments until confirmed); footer carries scope facts instead of a duplicate CTA.

## Components
- `PageHeader` — night hero for every inner page (breadcrumbs, eyebrow, split headline, lede, watermark glyph, parallax).
- `ButtonLink` variants: `primary`, `secondary`, `light`, `ghost-night`; depth shadows, press scale.
- `.card-lift` — interactive card: lift, deeper shadow, signal rule drawn across the top on hover/focus-within.
- `.surface-night`, `.grain`, `.glass-night`, `.bg-register(-night)` — surfaces.
- `Faq` — native `<details>` cards; `CtaBand` — shared closing CTA; `PillarGlyph` — original pillar icons.

## Motion (GSAP 3.15.1 + ScrollTrigger + SplitText, `@gsap/react` 2.1.2)
Controller: `src/components/motion/MotionController.tsx`, mounted per route from `src/app/template.tsx` (inside the route's hydration boundary — avoids SplitText/hydration races and gives automatic cleanup on route change / Activity hide).

Data attributes: `data-hero`, `data-hero-item`, `data-hero-split`, `data-hero-visual` (+ `data-draw`, `data-node` in SVG), `data-reveal` (`left` | `scale`), `data-reveal-stagger` (>8 children → `ScrollTrigger.batch`), `data-clip-reveal`, `data-parallax` (desktop only), `data-progress`, `data-count` (count-up; created via `ctx.ignore` so breakpoint re-runs never rewind it), `data-magnetic` (fine pointers only, applied to a wrapper span). FAQ answers animate with CSS (opacity/transform only) when a `<details>` opens.

Safety:
- Inline gate script in `<head>` adds `motion-ok` only when JS runs and reduced motion is off; pre-hide CSS applies only until `motion-ready`; `motion-failed` (4s timeout) reveals everything. No-JS and crawlers always see content.
- Reveals use `opacity`/`transform` only (not `visibility`), so unrevealed elements stay keyboard-focusable; focusing scrolls them into view and triggers the reveal.
- `gsap.matchMedia` → reduced motion: no tweens, no split, CSS orbit disabled.
- No scroll-jacking or pinning; parallax limited to decorative layers ≥768px.
- The hub list animates locally on filter changes (not with scroll reveals) to avoid conflicts with React re-rendering.

## Imagery & assets
No photographs or third-party images are used. All visuals are original SVG/CSS created for this project (assurance dial, pillar glyphs, logo mark, grain via inline SVG `feTurbulence`). No licences or attributions required. Fonts: Fraunces, Geist, Geist Mono via `next/font/google` (SIL Open Font License), self-hosted at build.
