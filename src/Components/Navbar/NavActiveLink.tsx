"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import PreFetchLink from "../ReuseableComponent/CustomUIComponent/PreFetchLink";

type NavActiveLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
  /** Paths that make this link current; defaults to its own href. */
  activePaths?: string[];
  /** Paths under an active path that belong to another link (e.g. /shop/offer). */
  excludePaths?: string[];
  style?: CSSProperties;
};

const isUnder = (pathname: string, path: string): boolean =>
  path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);

/**
 * A navbar link that marks itself `aria-current="page"` on its section, so
 * the bar can show where the visitor is (styled in globals.css).
 */
export default function NavActiveLink({ href, className, children, activePaths = [href], excludePaths = [], style }: NavActiveLinkProps) {
  const pathname = usePathname() ?? "";
  const isActive = activePaths.some((path) => isUnder(pathname, path)) && !excludePaths.some((path) => isUnder(pathname, path));

  return (
    <PreFetchLink prefetch={false} href={href} className={className} style={style} aria-current={isActive ? "page" : undefined}>
      {children}
    </PreFetchLink>
  );
}
