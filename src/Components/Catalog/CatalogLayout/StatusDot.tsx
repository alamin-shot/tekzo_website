export function StatusDot({ pending }: { pending: boolean }) {
  if (!pending) return null;
  return (
    <span className="self-center relative flex w-2 h-2" aria-label="Updating results">
      <span className="absolute inset-0 rounded-full bg-[#E06D53] animate-ping opacity-75" />
      <span className="relative w-2 h-2 rounded-full bg-[#E06D53]" />
    </span>
  );
}
