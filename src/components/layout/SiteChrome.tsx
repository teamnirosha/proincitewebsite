"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { WhatsAppBubble } from "./WhatsAppBubble";

export function SiteChrome({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");

  if (isAdmin) {
    return <main id="main" tabIndex={-1} className="min-h-dvh flex-1 focus:outline-none">{children}</main>;
  }

  return (
    <>
      {header}
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      {footer}
      <WhatsAppBubble />
    </>
  );
}
