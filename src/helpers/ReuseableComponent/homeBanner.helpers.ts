import { fieldsOf } from "@/lib/json";

// (`src || ""` then .test: RegExp.test stringifies its argument, as String() does.)
export const isVideo = (src: unknown): boolean => /\.(webm|mp4|ogg)$/i.test(String(src || ""));

// `key={hero.id}`: throws for a null slide (as before); a missing id stays an
// undefined key rather than the string "undefined".
export const keyOf = (hero: unknown): string | undefined => {
  const id = fieldsOf(hero).id;
  return id === undefined || id === null ? undefined : String(id);
};
