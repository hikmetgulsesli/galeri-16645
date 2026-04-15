// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Fotoğraf Detayı
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";
import type { Photo } from "../App";

interface FotografDetayiProps {
  photo: Photo;
  onBack: () => void;
  onSlayt: () => void;
  onDelete: () => void;
}

export function FotografDetayi({ photo, onBack, onSlayt, onDelete }: FotografDetayiProps) {
  const [title, setTitle] = useState(photo.title);
  const [description, setDescription] = useState(photo.description);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSave = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <>
      {/*  Top Navigation (Contextual suppression for Focus Mode)  */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-6">
            <button
              className="flex items-center gap-2 group transition-all duration-300"
              onClick={onBack}
            >
              <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">arrow_back</span>
              <span className="font-headline font-bold tracking-tighter text-blue-500 dark:text-blue-400 text-2xl">Küratör</span>
            </button>
            <div className="hidden md:flex gap-6 items-center border-l border-slate-800/50 pl-6">
              <button
                className="text-slate-400 font-label text-sm hover:text-white transition-colors"
                onClick={onBack}
              >
                Galeriye Dön
              </button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors"
              onClick={onSlayt}
              title="Slayt gösterisi başlat"
            >
              <span className="material-symbols-outlined">slideshow</span>
            </button>
            <button
              className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors"
              title="Bilgi"
            >
              <span className="material-symbols-outlined">info</span>
            </button>
          </div>
        </div>
      </nav>
      {/*  Main Content Canvas  */}
      <main className="min-h-screen pt-24 pb-12 px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1920px] mx-auto">
        {/*  Large Photo Display Section  */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div
            className={`relative group w-full overflow-hidden rounded-xl bg-surface-container-low flex items-center justify-center ${isFullscreen ? "fixed inset-0 z-[100] aspect-auto" : "aspect-[4/3]"}`}
          >
            <img
              alt={photo.title}
              className="w-full h-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105"
              src={`https://picsum.photos/seed/${photo.id}/1200/800`}
            />
            {/*  Image Overlay Controls  */}
            <div className="absolute bottom-6 left-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                className="glass-panel px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium border border-white/10 hover:bg-white/10 transition-colors"
                onClick={() => setIsFullscreen(!isFullscreen)}
              >
                <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                Tam Ekran
              </button>
            </div>
            {isFullscreen && (
              <button
                className="absolute top-6 right-6 p-2 rounded-full bg-black/50 hover:bg-black/70 transition-colors"
                onClick={() => setIsFullscreen(false)}
              >
                <span className="material-symbols-outlined text-white">close</span>
              </button>
            )}
          </div>
          {/*  Metadata/Exif Details (Subtle)  */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Dosya Adı</span>
              <span className="text-on-surface text-sm font-medium truncate">{photo.filename}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Boyut</span>
              <span className="text-on-surface text-sm font-medium">{formatBytes(photo.size)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Kategori</span>
              <span className="text-on-surface text-sm font-medium">{photo.category}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Etiketler</span>
              <span className="text-on-surface text-sm font-medium">{photo.tags.join(", ")}</span>
            </div>
          </div>
        </section>
        {/*  Editing Sidebar  */}
        <aside className="lg:col-span-4">
          <div className="bg-surface-container-low rounded-xl p-8 sticky top-28 flex flex-col gap-8 shadow-2xl shadow-black/20">
            <div className="space-y-1">
              <h2 className="text-2xl font-headline font-bold text-on-surface tracking-tight">Detayları Düzenle</h2>
              <p className="text-sm text-on-surface-variant">Bu fotoğrafın küratör bilgilerini güncelleyin.</p>
            </div>
            <div className="space-y-6">
              {/*  Title Input  */}
              <div className="space-y-2">
                <label className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1" htmlFor="title">Başlık</label>
                <input
                  className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-600"
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              {/*  Description Input  */}
              <div className="space-y-2">
                <label className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1" htmlFor="desc">Açıklama</label>
                <textarea
                  className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-slate-600"
                  id="desc"
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              {/*  Tags  */}
              <div className="space-y-3">
                <span className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1">Etiketler</span>
                <div className="flex flex-wrap gap-2">
                  {photo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium border border-outline-variant/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {/*  Actions  */}
            <div className="pt-6 border-t border-slate-800/50 flex flex-col gap-3">
              <button
                className="w-full bg-primary-container text-on-primary-container py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.98]"
                onClick={handleSave}
              >
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                Kaydet
              </button>
              <button
                className="w-full bg-transparent text-error hover:bg-error/10 py-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                onClick={onDelete}
              >
                <span className="material-symbols-outlined text-[20px]">delete_forever</span>
                Sil
              </button>
            </div>
          </div>
        </aside>
      </main>
      {/*  Success Toast Notification  */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60]">
          <div className="bg-surface-container-highest border border-outline-variant/30 text-on-surface px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-primary/20 p-2 rounded-full">
              <span className="material-symbols-outlined text-primary text-[20px]">check</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm">Değişiklikler Kaydedildi</span>
              <p className="text-xs text-on-surface-variant">Fotoğraf bilgileri güncellendi</p>
            </div>
            <button
              className="ml-4 p-1 hover:bg-white/10 rounded-full"
              onClick={() => setShowToast(false)}
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
        </div>
      )}
      {/*  Background Decoration  */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-tertiary/10 blur-[120px] rounded-full"></div>
      </div>
    </>
  );
}