import { useMemo } from "react";
import type { Photo } from "../lib/types";

interface CategoryCount {
  name: string;
  count: number;
}

export function useCategories(photos: Photo[]) {
  const categories = useMemo<CategoryCount[]>(() => {
    const map = new Map<string, number>();
    for (const photo of photos) {
      const cat = photo.category || "Genel";
      map.set(cat, (map.get(cat) || 0) + 1);
    }
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [photos]);

  const totalCount = photos.length;

  return { categories, totalCount };
}
