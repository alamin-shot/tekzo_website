import type { JobTextBlock } from "@/types/props/content";

export function parsePlain(text: string): JobTextBlock[] {
  const blocks: JobTextBlock[] = [];
  let current: JobTextBlock = { heading: null, items: [] };
  // "Label:Next" (no space after colon) marks a subheading boundary;
  // "word.Next" (lowercase/closing char, period, capital, no space) a sentence boundary.
  const parts = text
    .split(/(?<=[a-z0-9)\]]:)(?=[A-Z])|(?<=[a-z0-9)\]]\.)(?=[A-Z\[])/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const part of parts) {
    if (/:$/.test(part)) {
      if (current.heading || current.items.length) blocks.push(current);
      current = { heading: part.slice(0, -1), items: [] };
    } else {
      current.items.push(part);
    }
  }
  if (current.heading || current.items.length) blocks.push(current);
  return blocks;
}
