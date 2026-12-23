import type { FieldErrorProps } from "@/types/props/dashboard";
import { rec, isList } from "@/lib/json";
import { nodeOf } from "@/lib/render";

export const FieldError = ({ errors, field }: FieldErrorProps) => {
  const value = rec(errors)?.[field];
  if (!value) return null;
  const msg = isList(value) ? value[0] : value;
  return <p className="text-xs text-rose-500 font-medium mt-1 ml-1">{nodeOf(msg)}</p>;
};
