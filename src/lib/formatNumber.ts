let formatter: Intl.NumberFormat | undefined;

/**
 * A number with thousands separators, "1,234.5": exactly what
 * `toLocaleString("en-US")` gives. Use this instead of `toLocaleString()`:
 * - that one follows the phone's language. On a phone set to Bangla the server
 *   wrote "60,000" and the phone "৬০,০০০", so React threw the page away and
 *   built it again while the visitor was already tapping;
 * - its first call takes 20 ms or more, inside whatever tap is waiting.
 */
export function formatNumber(value: number): string {
  if (Number.isSafeInteger(value) && !Object.is(value, -0)) {
    return String(value).replace(/\B(?=(\d{3})+$)/g, ",");
  }
  formatter ??= new Intl.NumberFormat("en-US");
  return formatter.format(value);
}
