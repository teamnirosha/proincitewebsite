"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT } from "@/lib/site";

/** Hero content the bubble must not sit on top of on phones (homepage "Control base coverage" card). */
const AVOID_SELECTOR = 'aside[aria-label="Control base coverage"]';

/** Speech-bubble glyph with a handset, drawn for this site (not a third-party logo file). */
function ChatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.25a8.75 8.75 0 0 0-7.53 13.2L3.4 20.6l4.27-1.05A8.75 8.75 0 1 0 12 3.25Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.2c.2-.45.42-.46.62-.47h.53c.17 0 .4.06.6.5l.72 1.74c.07.18.05.38-.06.54l-.47.62a.5.5 0 0 0-.03.56 6.1 6.1 0 0 0 2.75 2.47.5.5 0 0 0 .55-.08l.6-.62a.55.55 0 0 1 .6-.12l1.67.78c.24.11.4.24.4.45 0 .52-.25 1.25-.95 1.62-.6.32-1.45.45-3.18-.24a9.4 9.4 0 0 1-4.17-3.8c-.62-1.05-.8-1.97-.65-2.68.12-.56.4-.95.47-1.27Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Floating WhatsApp chat link (public pages only; SiteChrome excludes /admin).
 * Sits in the bottom-right safe area, below the header and mobile menu layers
 * (z-30 vs z-40/z-50), so it never covers navigation; the footer reserves room
 * for it on small screens. On phones it also tucks away while the homepage
 * hero's coverage card is on screen, and fades in once the visitor scrolls past.
 */
export function WhatsAppBubble() {
  const pathname = usePathname();
  const [tucked, setTucked] = useState(false);

  useEffect(() => {
    const target = document.querySelector(AVOID_SELECTOR);
    const mobile = window.matchMedia("(max-width: 767.98px)");
    if (!target) return;
    let inView = true;
    const update = () => setTucked(mobile.matches && inView);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    io.observe(target);
    mobile.addEventListener("change", update);
    return () => {
      io.disconnect();
      mobile.removeEventListener("change", update);
      setTucked(false); // leaving the page: show the bubble again
    };
  }, [pathname]);

  return (
    <a
      data-tucked={tucked}
      inert={tucked}
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Proincite on WhatsApp (opens in a new tab)"
      className="group fixed right-4 z-30 inline-flex items-center rounded-full border border-white/15 bg-night/90 p-1.5 text-paper shadow-[0_18px_40px_-18px_rgb(7_17_29/0.9)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-night focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal motion-reduce:transition-none motion-reduce:hover:translate-y-0 data-[tucked=true]:pointer-events-none data-[tucked=true]:translate-y-3 data-[tucked=true]:opacity-0 sm:right-6"
      style={{ bottom: "max(1rem, calc(env(safe-area-inset-bottom, 0px) + 0.75rem))" }}
    >
      <span className="relative inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-[#1fa855] text-white transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#1fa855]/40 animate-ping motion-reduce:animate-none"
        />
        <ChatIcon className="relative size-6 transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
      </span>
      <span className="hidden overflow-hidden whitespace-nowrap text-sm font-medium max-w-0 opacity-0 transition-all duration-300 ease-out group-hover:max-w-28 group-hover:pl-2.5 group-hover:pr-3 group-hover:opacity-100 group-focus-visible:max-w-28 group-focus-visible:pl-2.5 group-focus-visible:pr-3 group-focus-visible:opacity-100 motion-reduce:transition-none sm:inline-block">
        WhatsApp
      </span>
    </a>
  );
}
