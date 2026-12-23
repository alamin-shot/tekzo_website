import { toDateInput } from "@/lib/json";

// `new Date(x)` for a raw value; `a - b` on Dates subtracts their times.
export const timeOf = (value: unknown): number => new Date(toDateInput(value)).getTime();
