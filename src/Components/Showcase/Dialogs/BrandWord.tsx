import css from "@/app/styles/showcase/dialog.module.css";

/** The brand in huge white letters. An SVG, so a long name gets smaller instead of being cut. */
export default function BrandWord({ brand }: { brand: string }) {
  if (!brand) return null;
  // Capitals are wider than small letters; an estimate is enough, the browser fits the drawing to the panel
  const width = Math.max(220, [...brand].reduce((sum, letter) => sum + (/[A-Z0-9]/.test(letter) ? 70 : 55), 10));
  return (
    <svg aria-hidden viewBox={`0 0 ${width} 100`} className={css.brand}>
      <text x="50%" y="80" textAnchor="middle" fontSize="100" letterSpacing="-3" fill="currentColor">{brand}</text>
    </svg>
  );
}
