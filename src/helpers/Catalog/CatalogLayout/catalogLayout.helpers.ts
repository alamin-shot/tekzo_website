import { isList, rec } from "@/lib/json";

export const listOf = (res: unknown): unknown => (isList(res) ? res : rec(res)?.data) || [];
