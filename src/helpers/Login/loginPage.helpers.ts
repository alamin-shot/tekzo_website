import { rec, firstOf } from "@/lib/json";

// `state?.errors?.<field> && state.errors.<field>[0]` — the backend's
// validation bag, read as before.
export const fieldError = (errors: unknown, field: string): unknown => {
  const value = rec(errors)?.[field];
  return value && firstOf(value);
};
