import { useState, useCallback } from "react";
import type { Photo } from "../lib/types";
import { loadPhotos, savePhotos } from "../lib/storage";

export function usePhotos() {
  const [photos, setPhotos] = useState<Photo[]>(() => loadPhotos());

  const addPhoto = useCallback((photo: Omit<Photo, "id" | "uploadedAt">) => {
    const newPhoto: Photo = {
      ...photo,
      id: Date.now().toString(),
      uploadedAt: new Date(),
    };
    setPhotos((prev) => {
      const next = [...prev, newPhoto];
      savePhotos(next);
      return next;
    });
    return newPhoto;
  }, []);

  const removePhoto = useCallback((photoId: string) => {
    setPhotos((prev) => {
      const next = prev.filter((p) => p.id !== photoId);
      savePhotos(next);
      return next;
    });
  }, []);

  const getPhoto = useCallback(
    (photoId: string) => photos.find((p) => p.id === photoId) ?? null,
    [photos]
  );

  const getPhotoIndex = useCallback(
    (photoId: string) => photos.findIndex((p) => p.id === photoId),
    [photos]
  );

  return { photos, addPhoto, removePhoto, getPhoto, getPhotoIndex };
}
