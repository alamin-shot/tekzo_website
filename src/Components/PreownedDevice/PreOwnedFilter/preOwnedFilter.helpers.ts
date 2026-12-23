// Filter values stay raw (pages may pass any search-param value); inputs and
// URLSearchParams stringify them exactly as React / `.set` did.
export const text = (value: unknown): string => String(value);
