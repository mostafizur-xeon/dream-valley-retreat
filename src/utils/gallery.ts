import type { GalleryItem } from "@/types/types";

export function pickPerCategory(items: GalleryItem[], perCategory: number) {
  const counts = new Map<string, number>();

  return items.filter((item) => {
    const count = counts.get(item.label) || 0;
    if (count >= perCategory) return false;

    counts.set(item.label, count + 1);
    return true;
  });
}
