import { fieldsOf } from "@/lib/json";

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const FLAGSHIP_COUNT = 5;

export type Brand = ReturnType<typeof fieldsOf>;
