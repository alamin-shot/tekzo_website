/** The numbers to show around the current page; null stands for "…". "1 2 … 32" on page 1. */
export function pageNumbers(page: number, last: number): (number | null)[] {
  const near = [1, page - 1, page, page + 1, last].filter((n) => n >= 1 && n <= last);
  const shown = [...new Set(near)].sort((a, b) => a - b);
  // A gap of one page is that page, not dots
  return shown.flatMap((n, i) => {
    const gap = i ? n - shown[i - 1] : 1;
    return gap === 2 ? [n - 1, n] : gap > 2 ? [null, n] : [n];
  });
}
