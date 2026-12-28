interface ShowcaseHeadingProps {
  title: string;
  note: string;
}

export default function ShowcaseHeading({ title, note }: ShowcaseHeadingProps) {
  return (
    <div>
      <h2 className="text-[34px] font-semibold leading-tight tracking-tight text-ink max-lg:text-[28px] max-sm:text-2xl">{title}</h2>
      {note ? <p className="mt-1 text-base text-ink-soft max-sm:text-sm">{note}</p> : null}
    </div>
  );
}
