"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
// Mobile browsers resize the viewport as the address bar shows/hides; don't
// recompute every trigger (and jank) for that.
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Site-wide motion system (GSAP + ScrollTrigger), driven by data attributes so
 * pages stay Server Components and content stays in the server HTML.
 *
 *   data-hero                 container for the entrance timeline
 *   data-hero-item            element revealed in DOM order (stagger)
 *   data-hero-split           heading split into words with a masked rise
 *   data-hero-visual          hero backdrop: scale settle 1.08 → 1 only (never hidden)
 *   data-reveal[="left"|"scale"] element revealed when scrolled into view
 *   data-reveal-stagger       container whose children reveal in sequence
 *   data-parallax="0.12"      decorative layer drifting with scroll (desktop)
 *   data-clip-reveal          section whose rounded inset opens on entry
 *   data-progress             bar scaled with page scroll progress
 *
 * Mounted from app/template.tsx, i.e. inside each route's own boundary: the
 * effect runs only after that route's HTML has hydrated (mutating DOM earlier,
 * e.g. SplitText, would cause hydration mismatches), and it is cleaned up when
 * the route unmounts or is hidden by React <Activity>. Elements are marked
 * `data-motion-done` after revealing so revisited routes are not re-animated.
 */
export function MotionController() {
  const marker = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  useGSAP(
    () => {
      const root = document.documentElement;
      // Scope: the template wrapper that contains this route's content.
      const main = marker.current?.parentElement ?? null;
      // React <Activity> keeps previously visited routes in the DOM with
      // display:none; only animate elements that are currently rendered.
      const visible = (el: Element) => el.getClientRects().length > 0;
      const all = (sel: string) => (main ? Array.from(main.querySelectorAll<HTMLElement>(sel)).filter(visible) : []);
      const mm = gsap.matchMedia();
      // Per-mount state. The landing timeline and counters replay on every
      // mount (first load, client navigation, or a route React <Activity>
      // re-shows), but NOT when matchMedia re-runs inside the same mount
      // (e.g. resizing across a breakpoint).
      let heroPlayed = false;
      const counted = new WeakSet<Element>();

      const setup = () => mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
          desktop: "(min-width: 768px)",
          fine: "(pointer: fine)",
        },
        (ctx) => {
          const { motion, desktop, fine } = ctx.conditions as { motion: boolean; reduce: boolean; desktop: boolean; fine: boolean };
          const fresh = (sel: string) => all(sel).filter((el) => !el.hasAttribute("data-motion-done"));
          const done = (el: Element) => el.setAttribute("data-motion-done", "");

          root.classList.add("motion-ready");
          if (!motion) {
            // Reduced motion: everything visible immediately, no movement.
            fresh("[data-hero-item],[data-hero-visual],[data-reveal],[data-reveal-stagger]").forEach(done);
            return;
          }

          // ── Hero entrance ─────────────────────────────────────────────
          if (!heroPlayed) all("[data-hero]").forEach((hero) => {
            heroPlayed = true;
            // Created paused (from-states render immediately), then started two
            // frames later: setup (SplitText, building every ScrollTrigger) can
            // block the main thread for a few hundred ms, and a running timeline
            // would otherwise be mid-ease on its first painted frame and lurch.
            const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out", duration: 1.1 } });
            let r1 = 0;
            let r2 = 0;
            r1 = requestAnimationFrame(() => {
              r2 = requestAnimationFrame(() => tl.play(0));
            });
            ctx.add(() => () => {
              cancelAnimationFrame(r1);
              cancelAnimationFrame(r2);
            });
            const split = hero.querySelector<HTMLElement>("[data-hero-split]");
            if (split) {
              const s = SplitText.create(split, { type: "words", mask: "words", wordsClass: "split-word", aria: "auto" });
              tl.fromTo(s.words, { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: 1.2 }, 0);
              gsap.set(split, { opacity: 1 });
            }
            const items = Array.from(hero.querySelectorAll<HTMLElement>("[data-hero-item]")).filter((el) => el !== split);
            tl.fromTo(items, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.09 }, 0.15);
            // Backdrop photograph: gentle scale settle only — never hidden via opacity.
            hero.querySelectorAll<HTMLElement>("[data-hero-visual]").forEach((v) => {
              tl.fromTo(v, { scale: 1.08 }, { scale: 1, duration: 2.6, ease: "power2.out" }, 0);
            });
            hero.querySelectorAll("[data-hero-item]").forEach(done);
          });

          // ── Scroll reveals ────────────────────────────────────────────
          // Images: clip-path wipe + scale settle. Opacity is untouched, so a
          // trigger that never fires leaves the image visible (only inset).
          fresh('[data-reveal="image"]').forEach((el) => {
            done(el);
            gsap.fromTo(
              el,
              { clipPath: "inset(6% 6% 6% 6% round 24px)", scale: 0.98 },
              {
                clipPath: "inset(0% 0% 0% 0% round 24px)",
                scale: 1,
                duration: 1.3,
                ease: "expo.out",
                clearProps: "clipPath,transform",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              },
            );
          });

          // Blocks that contain photographs move but never fade, so a stalled
          // trigger can't leave an image hidden (matches the CSS pre-hide rule).
          const hasMedia = (el: Element) => !!el.querySelector("[data-media-slot]");

          fresh('[data-reveal]:not([data-reveal="image"])').forEach((el) => {
            const mode = el.dataset.reveal;
            const fade = hasMedia(el) ? {} : { opacity: 0 };
            const from =
              mode === "left" ? { ...fade, x: -32 } : mode === "scale" ? { ...fade, scale: 0.96, y: 16 } : { ...fade, y: 36 };
            gsap.fromTo(el, from, {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 1.1,
              ease: "expo.out",
              clearProps: "transform",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
              onComplete: () => done(el),
            });
          });

          fresh("[data-reveal-stagger]").forEach((group) => {
            const kids = Array.from(group.children) as HTMLElement[];
            if (kids.length > 8) {
              // Large grids: reveal in viewport-sized batches, not one long stagger.
              done(group);
              gsap.set(kids, { opacity: 0, y: 28 });
              ScrollTrigger.batch(kids, {
                start: "top 92%",
                once: true,
                onEnter: (batch) =>
                  gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.06, clearProps: "transform" }),
              });
              return;
            }
            const isSequence = group.dataset.revealStagger === "sequence";
            gsap.fromTo(
              kids,
              {
                opacity: (_i: number, k: Element) => (hasMedia(k) ? 1 : 0),
                x: isSequence ? 24 : 0,
                y: isSequence ? 16 : 28,
              },
              {
                opacity: 1,
                x: 0,
                y: 0,
                duration: isSequence ? 0.75 : 0.9,
                ease: "expo.out",
                stagger: { each: isSequence ? 0.16 : 0.07, from: "start" },
                clearProps: "transform",
                scrollTrigger: { trigger: group, start: "top 86%", once: true },
                onComplete: () => done(group),
              },
            );
          });

          // ── Section clip reveal ───────────────────────────────────────
          fresh("[data-clip-reveal]").forEach((el) => {
            done(el);
            gsap.fromTo(
              el,
              { clipPath: "inset(4% 3% 4% 3% round 28px)" },
              { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 } },
            );
          });

          // ── Parallax (desktop only, decorative layers) ────────────────
          // Layers inside a hero/header are on screen at load, so their range
          // starts at the current scroll position ("top top") with yPercent 0:
          // the first rendered frame equals the resting position — no snap
          // while the backdrop's scale settle plays. Other layers use the
          // classic centred range; they are off screen when created.
          // A light scrub (0.4s) smooths wheel steps without visible lag.
          if (desktop) {
            all("[data-parallax]").forEach((el) => {
              const depth = parseFloat(el.dataset.parallax || "0.1");
              const trigger = el.parentElement ?? el;
              if (el.closest("[data-hero]")) {
                gsap.fromTo(
                  el,
                  { yPercent: 0 },
                  { yPercent: depth * 100, ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: 0.4 } },
                );
              } else {
                gsap.fromTo(
                  el,
                  { yPercent: -depth * 50 },
                  { yPercent: depth * 50, ease: "none", scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: 0.4 } },
                );
              }
            });
          }

          // ── Reading progress ──────────────────────────────────────────
          all("[data-progress]").forEach((bar) => {
            gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", transformOrigin: "left", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
          });

          // ── Count-up numbers ──────────────────────────────────────────
          // The final value is server-rendered (and duplicated in sr-only
          // text), so crawlers, no-JS and screen readers get the real number.
          all("[data-count]").forEach((el) => {
            if (counted.has(el)) return;
            counted.add(el);
            const target = parseInt(el.dataset.count || el.textContent || "0", 10);
            if (!Number.isFinite(target) || target <= 0) return;
            const state = { v: 0 };
            el.textContent = "0";
            const inHero = Boolean(el.closest("[data-hero]"));
            // Created outside the revertable context: when matchMedia re-runs
            // (e.g. crossing a breakpoint) a reverted counter would rewind to 0.
            ctx.ignore(() => gsap.to(state, {
              v: target,
              duration: 1.6,
              // Hero counters follow the entrance timeline; others wait for view.
              delay: inHero ? 0.8 : 0,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = String(Math.round(state.v));
              },
              onComplete: () => {
                el.textContent = String(target);
              },
              ...(inHero ? {} : { scrollTrigger: { trigger: el, start: "top 95%", once: true } }),
            }));
          });

          // ── Magnetic buttons (fine pointers only) ─────────────────────
          if (fine) {
            all("[data-magnetic]").forEach((el) => {
              const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
              const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
              const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                xTo(Math.max(-10, Math.min(10, (e.clientX - (r.left + r.width / 2)) * 0.25)));
                yTo(Math.max(-8, Math.min(8, (e.clientY - (r.top + r.height / 2)) * 0.35)));
              };
              const leave = () => {
                xTo(0);
                yTo(0);
              };
              el.addEventListener("pointermove", move);
              el.addEventListener("pointerleave", leave);
              ctx.add(() => () => {
                el.removeEventListener("pointermove", move);
                el.removeEventListener("pointerleave", leave);
              });
            });
          }
        },
      );

      // Hydration gate. GSAP must not touch server-rendered DOM before React
      // has hydrated it (attribute/text mismatches, React #418). In production
      // the whole route usually hydrates in one pass; in development client
      // chunks load lazily and parts hydrate later. React marks hydrated host
      // nodes with an internal "__reactFiber$" key — used here only as a
      // readiness signal, with a 2.5s cap. The CSS pre-hide plus the 4s
      // `motion-failed` fallback keep content safe while waiting.
      const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
      const targets = () => all("[data-hero],[data-reveal],[data-reveal-stagger],[data-parallax],[data-clip-reveal],[data-count],[data-magnetic]");
      const started = performance.now();
      let raf = 0;
      let cancelled = false;
      // Debounced refresh: many lazy images can finish loading in a burst.
      let refreshTimer = 0;
      const scheduleRefresh = () => {
        if (cancelled) return;
        window.clearTimeout(refreshTimer);
        refreshTimer = window.setTimeout(() => !cancelled && ScrollTrigger.refresh(), 150);
      };
      const onAssetLoad = (e: Event) => {
        if (e.target instanceof HTMLImageElement) scheduleRefresh();
      };
      const boot = () => {
        if (cancelled) return;
        if (targets().every(isHydrated) || performance.now() - started > 2500) {
          setup();
          // Triggers are created after window load, so measure them now, then
          // re-measure once fonts, the window and any lazy images settle.
          ScrollTrigger.refresh();
          document.fonts?.ready.then(() => !cancelled && scheduleRefresh()).catch(() => {});
          if (document.readyState !== "complete") window.addEventListener("load", scheduleRefresh, { once: true });
          main?.addEventListener("load", onAssetLoad, true); // capture: img load events don't bubble
          return;
        }
        raf = requestAnimationFrame(boot);
      };
      boot();

      return () => {
        cancelled = true;
        cancelAnimationFrame(raf);
        window.clearTimeout(refreshTimer);
        window.removeEventListener("load", scheduleRefresh);
        main?.removeEventListener("load", onAssetLoad, true);
        mm.revert();
      };
    },
    { revertOnUpdate: true },
  );

  return <span ref={marker} hidden />;
}
