import { useState, useMemo } from "react";
import type { Photo } from "../../lib/types";

export function useSearch(photos: Photo[]) {
  const [query, setQuery] = useState("");

  const filteredPhotos = useMemo(() => {
    if (!query.trim()) return photos;
    const lower = query.toLowerCase();
    return photos.filter(
      (p) =>
        p.title.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower) ||
        p.category.toLowerCase().includes(lower) ||
        p.tags.some((t) => t.toLowerCase().includes(lower)) ||
        (p.location && p.location.toLowerCase().includes(lower))
    );
  }, [photos, query]);

  return { query, setQuery, filteredPhotos };
}
