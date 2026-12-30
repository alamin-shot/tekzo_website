export type SectionPreviewItem = { href: string; name: string; details: string };

export interface SectionPreviewProps {
  items: SectionPreviewItem[];
  /** Keep the height of what replaces the list. */
  className?: string;
}
