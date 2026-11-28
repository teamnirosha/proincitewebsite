"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isActivePath } from "@/lib/site";

/** Link that sets aria-current="page" for its own section ("/" = homepage only). */
export function NavLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  return <Link href={href} aria-current={isActivePath(pathname, href) ? "page" : undefined} {...props} />;
}
