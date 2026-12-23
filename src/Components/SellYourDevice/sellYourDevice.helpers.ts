import type { FlatCategory } from "@/types/props/product";
import { isList, fieldsOf, lengthOpt, rec } from "@/lib/json";
import { CHUNK_SIZE } from "@/Components/SellYourDevice/sellYourDevice.data";
import clientFetchAPI from "@/utils/clientFetchAPI";

// 1MB per chunk

// ─── Helpers ───────────────────────────────────────────────────────────────

// Flattens the category tree into a single list for the <select>, indenting
// children so the hierarchy is still visible.
export function flattenCategories(categories: unknown, depth = 0): FlatCategory[] {
  if (!isList(categories)) throw new TypeError("categories.flatMap is not a function");
  return categories.flatMap((cat): FlatCategory[] => [
    { id: fieldsOf(cat).id, label: `${"— ".repeat(depth)}${String(fieldsOf(cat).name)}` },
    ...(lengthOpt(fieldsOf(cat).children)
      ? flattenCategories(fieldsOf(cat).children, depth + 1)
      : []),
  ]);
}

export function uploadImageInChunks(file: File, onProgress?: (progress: unknown) => void): Promise<unknown> {
  const identifier = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const totalChunks = Math.ceil(file.size / CHUNK_SIZE);

  return (async () => {
    let result: unknown = null;
    for (let i = 0; i < totalChunks; i++) {
      const chunk = file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      const formData = new FormData();
      formData.append("file", chunk, file.name);
      formData.append("identifier", identifier);
      formData.append("filename", file.name);
      formData.append("chunk_index", String(i));
      formData.append("total_chunks", String(totalChunks));

      result = await clientFetchAPI(
        "/customer/sell-device-requests/upload-image",
        "POST",
        formData,
      );

      onProgress?.(
        rec(rec(result)?.data)?.done ?? Math.round(((i + 1) / totalChunks) * 100),
      );
    }
    return rec(rec(result)?.data)?.path;
  })();
}

export const inputCls = (errors: Record<string, unknown>, field: string) =>
  `w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-800 dark:text-white bg-white dark:bg-white/[0.04] outline-none transition focus:ring-2 ${
    errors[field]
      ? "border-red-400 focus:ring-red-200"
      : "border-gray-200 dark:border-white/10 focus:ring-orange-100 dark:focus:ring-orange-500/20"
  }`;

export const selectCls = (errors: Record<string, unknown>, field: string) =>
  `w-full px-3.5 py-2.5 rounded-xl border text-sm text-gray-700 dark:text-slate-200 bg-white dark:bg-[#0f182c] outline-none appearance-none transition focus:ring-2 ${
    errors[field]
      ? "border-red-400 focus:ring-red-200"
      : "border-gray-200 dark:border-white/10 focus:ring-orange-100 dark:focus:ring-orange-500/20"
  }`;
