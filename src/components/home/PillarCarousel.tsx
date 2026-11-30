"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cx } from "@/components/ui/primitives";

/** Time to pause on each card before advancing to the next (ms). */
const HOLD_MS = 3200;

interface PillarCarouselProps {
  items: ReactNode[];
  desktopClassName?: string;
  cardClassName?: string;
  ariaLabel?: string;
}

export function PillarCarousel({
  items,
  desktopClassName = "mt-10 hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4",
  cardClassName = "w-[82vw] max-w-[335px]",
  ariaLabel = "Carousel",
}: PillarCarouselProps) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isInteracting = useRef(false);
  const autoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sufficient repetitions so seamless circular wrapping always has buffers on both sides
  const repeatCount = Math.max(3, Math.ceil(8 / Math.max(count, 1)));
  const midSetIndex = Math.floor(repeatCount / 2) * count;

  const loopedItems = useMemo(() => {
    const res: ReactNode[] = [];
    for (let i = 0; i < repeatCount; i++) {
      res.push(...items);
    }
    return res;
  }, [items, repeatCount]);

  // Helper to get card width + gap
  const getCardMetrics = () => {
    const el = scrollerRef.current;
    if (!el) return { itemWidth: 0, gap: 16 };
    const first = el.querySelector<HTMLElement>("[data-carousel-item='0']");
    const second = el.querySelector<HTMLElement>("[data-carousel-item='1']");
    if (!first) return { itemWidth: 0, gap: 16 };
    const gap = second ? second.offsetLeft - (first.offsetLeft + first.offsetWidth) : 16;
    return { itemWidth: first.offsetWidth + gap, gap };
  };

  // Scroll to a specific card index
  const scrollToIndex = (index: number, behavior: ScrollBehavior = "smooth") => {
    const el = scrollerRef.current;
    if (!el || count === 0) return;
    const { itemWidth } = getCardMetrics();
    if (itemWidth === 0) return;
    const targetScroll = (midSetIndex + index) * itemWidth;
    el.scrollTo({ left: targetScroll, behavior });
  };

  // Initialize position to the middle buffer set
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const initPos = () => {
      const { itemWidth } = getCardMetrics();
      if (itemWidth > 0) {
        el.scrollTo({ left: midSetIndex * itemWidth, behavior: "instant" });
      }
    };

    const timer = setTimeout(initPos, 50);
    window.addEventListener("resize", initPos);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", initPos);
    };
  }, [midSetIndex]);

  // Handle circular wrap when scrolling near boundaries
  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;

    const { itemWidth } = getCardMetrics();
    if (itemWidth === 0) return;

    const currentScroll = el.scrollLeft;
    const currentIndex = Math.round(currentScroll / itemWidth);
    const normalizedActive = ((currentIndex % count) + count) % count;
    setActive(normalizedActive);

    // If scrolled past the middle set, silently jump back
    if (currentScroll < (midSetIndex - 1) * itemWidth) {
      el.scrollTo({ left: currentScroll + count * itemWidth, behavior: "instant" });
    } else if (currentScroll >= (midSetIndex + count) * itemWidth) {
      el.scrollTo({ left: currentScroll - count * itemWidth, behavior: "instant" });
    }
  };

  // Auto-scroll loop with pause/wait time on each card
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || count <= 1) return;

    let onScreen = true;
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
    });
    io.observe(el);

    const scheduleNext = () => {
      if (autoTimer.current) clearTimeout(autoTimer.current);
      autoTimer.current = setTimeout(() => {
        if (!isInteracting.current && onScreen) {
          const { itemWidth } = getCardMetrics();
          if (itemWidth > 0) {
            const nextScroll = el.scrollLeft + itemWidth;
            el.scrollTo({ left: nextScroll, behavior: "smooth" });
          }
        }
        scheduleNext();
      }, HOLD_MS);
    };

    scheduleNext();

    return () => {
      if (autoTimer.current) clearTimeout(autoTimer.current);
      io.disconnect();
    };
  }, [count]);

  const onPointerDown = () => {
    isInteracting.current = true;
  };

  const onPointerUp = () => {
    setTimeout(() => {
      isInteracting.current = false;
    }, 1500);
  };

  return (
    <>
      {/* Desktop / tablet grid */}
      <div
        data-reveal-stagger
        aria-label={ariaLabel}
        className={desktopClassName}
      >
        {items}
      </div>

      {/* Mobile circular carousel with peek-ahead and pause */}
      <div
        className="relative mt-8 md:hidden"
        onPointerEnter={onPointerDown}
        onPointerLeave={onPointerUp}
      >
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onTouchStart={onPointerDown}
          onTouchEnd={onPointerUp}
          onTouchCancel={onPointerUp}
          className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] overflow-x-auto scroll-smooth overscroll-x-contain px-4 pb-6 pt-2 sm:-mx-6 sm:w-[calc(100%+3rem)] sm:px-6"
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          <div className="flex gap-4">
            {loopedItems.map((item, idx) => {
              const realIndex = idx % count;
              return (
                <div
                  key={idx}
                  data-carousel-item={realIndex}
                  className={cx(cardClassName, "shrink-0 snap-center select-none")}
                  style={{ scrollSnapAlign: "center" }}
                >
                  <div className="contents">{item}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Indicator dots matching reference */}
        <div className="mt-2 flex items-center justify-center gap-1.5 py-2">
          {items.map((_, i) => {
            const isCurrent = i === active;
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  scrollToIndex(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={cx(
                  "h-1.5 rounded-full transition-all duration-300",
                  isCurrent ? "w-6 bg-signal" : "w-1.5 bg-ink/20 hover:bg-ink/40",
                )}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
