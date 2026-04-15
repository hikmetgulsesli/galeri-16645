// Screen: Slayt Gösterisi — enhanced with dynamic props
// Layout and CSS preserved from Stitch design.

import { useState, useEffect, useCallback } from "react";
import type { Photo } from "../lib/types";

interface SlaytGosterisiProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export function SlaytGosterisi({ photos, initialIndex, onClose }: SlaytGosterisiProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isPaused, setIsPaused] = useState(false);

  const currentPhoto = photos[currentIndex];
  const totalPhotos = photos.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    if (isPaused || photos.length <= 1) return;
    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, goNext, photos.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") onClose();
      else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, onClose]);

  if (!currentPhoto) return null;

  return (
    <>
      <main className="relative h-screen w-screen bg-[#000000] flex items-center justify-center overflow-hidden">
        {/* Header Overlay */}
        <div className="fixed top-0 left-0 w-full p-8 flex justify-between items-start z-50 pointer-events-none">
          <div className="flex flex-col gap-1 pointer-events-auto">
            <h1 className="font-headline font-extrabold text-2xl tracking-tighter text-white">Küratör</h1>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500">Dijital Sergi Deneyimi</p>
          </div>
          <div className="flex items-center gap-6 pointer-events-auto">
            <div className="flex flex-col items-end gap-2">
              <button
                className="font-label text-[10px] uppercase tracking-widest text-primary/60 cursor-pointer hover:text-primary transition-colors"
                onClick={() => setIsPaused((p) => !p)}
              >
                {isPaused ? "Devam Et" : "Duraklat"}
              </button>
              <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-primary shadow-[0_0_8px_rgba(173,198,255,0.6)] transition-all duration-300" style={{ width: `${((currentIndex + 1) / totalPhotos) * 100}%` }}></div>
              </div>
            </div>
            <button
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group cursor-pointer"
              onClick={onClose}
              aria-label="Slayt gösterisini kapat"
            >
              <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">close</span>
            </button>
          </div>
        </div>

        {/* Main Photo */}
        <div className="relative w-full h-full max-w-7xl max-h-[870px] px-12 flex items-center justify-center">
          <div className="relative group cursor-zoom-in">
            <div className="absolute -inset-10 bg-primary/5 blur-[100px] opacity-50 rounded-full"></div>
            {currentPhoto.imageUrl ? (
              <img
                alt={currentPhoto.title}
                className="max-w-full max-h-[819px] object-contain shadow-2xl transition-transform duration-700 scale-100 group-hover:scale-[1.02]"
                src={currentPhoto.imageUrl}
              />
            ) : (
              <div className="w-[600px] h-[400px] flex items-center justify-center text-slate-500">
                <span className="material-symbols-outlined text-6xl">image</span>
              </div>
            )}
            <div className="absolute -bottom-16 left-0 w-full flex flex-col items-center gap-1">
              <h2 className="font-headline font-bold text-xl text-white tracking-tight">{currentPhoto.title}</h2>
              <p className="font-label text-sm text-slate-400">{currentPhoto.category} • {currentIndex + 1} / {totalPhotos}</p>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <button
          className="fixed left-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40 cursor-pointer"
          onClick={goPrev}
          aria-label="Önceki fotoğraf"
        >
          <span className="material-symbols-outlined text-3xl group-active:-translate-x-2 transition-transform">chevron_left</span>
        </button>
        <button
          className="fixed right-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40 cursor-pointer"
          onClick={goNext}
          aria-label="Sonraki fotoğraf"
        >
          <span className="material-symbols-outlined text-3xl group-active:translate-x-2 transition-transform">chevron_right</span>
        </button>

        {/* Thumbnails */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl rounded-full border border-white/5 items-center z-40">
          {photos.map((_, i) => (
            <button
              key={i}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                i === currentIndex
                  ? "w-3 h-3 bg-primary shadow-[0_0_10px_rgba(173,198,255,0.4)]"
                  : "w-2 h-2 bg-white/20 hover:scale-125"
              }`}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Fotoğraf ${i + 1}`}
            />
          ))}
        </div>

        <div className="sr-only">
          Sergi Navigasyonu: Fotoğraf {currentIndex + 1} / {totalPhotos}
        </div>
      </main>
    </>
  );
}
