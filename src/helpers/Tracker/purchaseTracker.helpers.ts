// Format a number as a fixed 2-decimal string, e.g. "875.00"
export const money = (val: unknown): string => (Number(val) || 0).toFixed(2);
