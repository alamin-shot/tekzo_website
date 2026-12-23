export function Divider() {
  return (
    // Uses self-center instead of self-end to keep symmetry during fluid scaling
    <span className="text-gray-300 text-lg sm:text-2xl font-light self-center pb-4 sm:pb-5 select-none">
      |
    </span>
  );
}
