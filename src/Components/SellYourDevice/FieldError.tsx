import type { SellErrorProps } from "@/types/props/product";
import { PRIMARY } from "@/Components/SellYourDevice/sellYourDevice.data";
import { nodeOf } from "@/lib/render";

// (N22 fixed: was named `Error`, which shadowed the global Error.)
export const FieldError = ({ msg }: SellErrorProps) =>
  msg ? (
    <p className="text-xs mt-1" style={{ color: PRIMARY }}>
      {nodeOf(msg)}
    </p>
  ) : null;
