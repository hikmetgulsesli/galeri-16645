// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Slayt Gösterisi
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState, useEffect, useCallback } from "react";
import type { Photo } from "../App";

interface SlaytGosterisiProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export function SlaytGosterisi({ photos, initialIndex, onClose }: SlaytGosterisiProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const [isAutoPlay] = useState(true);
  const AUTO_PLAY_INTERVAL = 5000;

  const currentPhoto = photos[currentIndex];

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setProgress(0);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setProgress(0);
  }, [photos.length]);

  const goToPhoto = (index: number) => {
    setCurrentIndex(index);
    setProgress(0);
  };

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          goNext();
          return 0;
        }
        return prev + (100 / (AUTO_PLAY_INTERVAL / 100));
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isAutoPlay, goNext]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, onClose]);

  return (
    <>
      {/*  Pitch-Black Full Screen Slideshow Container  */}
      <main className="relative h-screen w-screen bg-[#000000] flex items-center justify-center overflow-hidden">
        {/*  Header Overlay  */}
        <div className="fixed top-0 left-0 w-full p-8 flex justify-between items-start z-50 pointer-events-none">
          <div className="flex flex-col gap-1 pointer-events-auto">
            <h1 className="font-headline font-extrabold text-2xl tracking-tighter text-white">Küratör</h1>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-slate-500">Dijital Sergi Deneyimi</p>
          </div>
          <div className="flex items-center gap-6 pointer-events-auto">
            {/*  Auto-transition Indicator  */}
            <div className="flex flex-col items-end gap-2">
              <span className="font-label text-[10px] uppercase tracking-widest text-primary/60">Otomatik Geçiş</span>
              <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary shadow-[0_0_8px_rgba(173,198,255,0.6)] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
            <button
              className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group"
              onClick={onClose}
            >
              <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">close</span>
            </button>
          </div>
        </div>
        {/*  Main Photo Canvas  */}
        <div className="relative w-full h-full max-w-7xl max-h-[870px] px-12 flex items-center justify-center">
          <div className="relative group cursor-zoom-in">
            {/*  Ambient Glow Layer  */}
            <div className="absolute -inset-10 bg-primary/5 blur-[100px] opacity-50 rounded-full"></div>
            <img
              alt={currentPhoto.title}
              className="max-w-full max-h-[819px] object-contain shadow-2xl transition-transform duration-700 scale-100 group-hover:scale-[1.02]"
              src={`https://picsum.photos/seed/${currentPhoto.id}/1200/800`}
            />
            {/*  Bottom Metadata Overlay  */}
            <div className="absolute -bottom-16 left-0 w-full flex flex-col items-center gap-1">
              <h2 className="font-headline font-bold text-xl text-white tracking-tight">{currentPhoto.title}</h2>
              <p className="font-label text-sm text-slate-400">{currentPhoto.category} • {currentPhoto.tags.join(", ")}</p>
            </div>
          </div>
        </div>
        {/*  Navigation Controls  */}
        {/*  Left Arrow  */}
        <button
          className="fixed left-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40"
          onClick={goPrev}
        >
          <span className="material-symbols-outlined text-3xl group-active:-translate-x-2 transition-transform">chevron_left</span>
        </button>
        {/*  Right Arrow  */}
        <button
          className="fixed right-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40"
          onClick={goNext}
        >
          <span className="material-symbols-outlined text-3xl group-active:translate-x-2 transition-transform">chevron_right</span>
        </button>
        {/*  Thumbnails Strip (Minimalist)  */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl rounded-full border border-white/5 items-center z-40">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              className={`rounded-full transition-all duration-300 cursor-pointer ${
                index === currentIndex
                  ? "w-3 h-3 bg-primary shadow-[0_0_10px_rgba(173,198,255,0.4)]"
                  : "w-2 h-2 bg-white/20 hover:scale-125"
              }`}
              onClick={() => goToPhoto(index)}
            ></div>
          ))}
        </div>
        {/*  Hidden Interactive Elements for Accessibility/Layout  */}
        <div className="sr-only" aria-live="polite">
          Sergi Navigasyonu: Fotoğraf {currentIndex + 1} / {photos.length}
        </div>
      </main>
    </>
  );
}