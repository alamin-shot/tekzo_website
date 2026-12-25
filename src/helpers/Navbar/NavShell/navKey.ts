import { NAV_SECTIONS } from "@/data/Navbar/NavShell/navSections";

const sections = Object.entries(NAV_SECTIONS)
  .flatMap(([key, paths]) => paths.map((path) => ({ key, path })))
  .sort((a, b) => b.path.length - a.path.length);

/** The nav item a page belongs to, or null when the nav has none for it. */
export function navKey(pathname: string): string | null {
  if (pathname === "/") return "home";
  return sections.find(({ path }) => pathname === path || pathname.startsWith(`${path}/`))?.key ?? null;
}
