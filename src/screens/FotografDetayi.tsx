// Screen: Fotoğraf Detayı — enhanced with dynamic props
// Layout and CSS preserved from Stitch design.

import type { Photo } from "../lib/types";

interface FotografDetayiProps {
  photo: Photo;
  onBack: () => void;
  onDelete: () => void;
  onSlaytStart: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function FotografDetayi({
  photo,
  onBack,
  onDelete,
  onSlaytStart,
  onPrev,
  onNext,
}: FotografDetayiProps) {
  const formatDate = (date: Date) => {
    const d = new Date(date);
    const months = [
      "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
      "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-6">
            <button
              className="flex items-center gap-2 group transition-all duration-300 cursor-pointer"
              onClick={onBack}
              aria-label="Galeriye dön"
            >
              <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">arrow_back</span>
              <span className="font-headline font-bold tracking-tighter text-blue-500 dark:text-blue-400 text-2xl">Küratör</span>
            </button>
            <div className="hidden md:flex gap-6 items-center border-l border-slate-800/50 pl-6">
              <span className="text-slate-400 font-label text-sm cursor-pointer" onClick={onBack}>Galeriye Dön</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors cursor-pointer"
              onClick={onSlaytStart}
              aria-label="Slayt gösterisi"
            >
              <span className="material-symbols-outlined">slideshow</span>
            </button>
            <button className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors cursor-pointer" aria-label="Bilgi">
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-screen pt-24 pb-12 px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1920px] mx-auto">
        {/* Large Photo Display */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div className="relative group aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container-low flex items-center justify-center">
            {photo.imageUrl ? (
              <img
                alt={photo.title}
                className="w-full h-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105"
                src={photo.imageUrl}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-500">
                <span className="material-symbols-outlined text-6xl">image</span>
              </div>
            )}
            {/* Navigation arrows */}
            {onPrev && (
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                onClick={(e) => { e.stopPropagation(); onPrev(); }}
                aria-label="Önceki fotoğraf"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
            )}
            {onNext && (
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer opacity-0 group-hover:opacity-100"
                onClick={(e) => { e.stopPropagation(); onNext(); }}
                aria-label="Sonraki fotoğraf"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            )}
          </div>
          {/* Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Kategori</span>
              <span className="text-on-surface text-sm font-medium">{photo.category}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Tarih</span>
              <span className="text-on-surface text-sm font-medium">{formatDate(photo.uploadedAt)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Boyut</span>
              <span className="text-on-surface text-sm font-medium">{(photo.size / 1024 / 1024).toFixed(1)} MB</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Konum</span>
              <span className="text-on-surface text-sm font-medium">{photo.location || "—"}</span>
            </div>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="lg:col-span-4">
          <div className="bg-surface-container-low rounded-xl p-8 sticky top-28 flex flex-col gap-8 shadow-2xl shadow-black/20">
            <div className="space-y-1">
              <h2 className="text-2xl font-headline font-bold text-on-surface tracking-tight">{photo.title}</h2>
              <p className="text-sm text-on-surface-variant">{photo.description}</p>
            </div>
            {/* Tags */}
            {photo.tags.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1">Etiketler</span>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map((tag) => (
                    <span key={tag} className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium border border-outline-variant/20">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {/* Actions */}
            <div className="pt-6 border-t border-slate-800/50 flex flex-col gap-3">
              <button
                className="w-full bg-primary-container text-on-primary-container py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer"
                onClick={onSlaytStart}
              >
                <span className="material-symbols-outlined text-[20px]">slideshow</span>
                Slayt Gösterisi
              </button>
              <button
                className="w-full bg-transparent text-error hover:bg-error/10 py-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
                onClick={onDelete}
              >
                <span className="material-symbols-outlined text-[20px]">delete_forever</span>
                Sil
              </button>
            </div>
          </div>
        </aside>
      </main>
    </>
  );
}
