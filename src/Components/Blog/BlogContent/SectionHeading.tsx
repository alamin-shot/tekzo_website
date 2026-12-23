import type { BlogSectionHeadingProps } from "@/types/props/content";

export function SectionHeading({ id, eyebrow, children }: BlogSectionHeadingProps) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div className="w-1.5 h-7 bg-secondary rounded-full shrink-0" />
      <div>
        {eyebrow && (
          <span className="block text-[11px] font-bold uppercase tracking-widest text-secondary mb-0.5">
            {eyebrow}
          </span>
        )}
        <h2 id={id} className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
          {children}
        </h2>
      </div>
    </div>
  );
}
