// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Galeri Ekranı
//
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";
import type { Photo } from "../App";

interface GaleriEkraniProps {
  photos: Photo[];
  onPhotoSelect: (photoId: string) => void;
  onUploadClick: () => void;
  onDeleteClick: (photoId: string) => void;
}

const KATEGORILER = ["Tümü", "Genel", "Aile", "İş", "Doğa", "Seyahat", "Yemek"];

export function GaleriEkrani(props: GaleriEkraniProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tümü");

  const filteredPhotos = props.photos.filter((photo) => {
    const matchesSearch =
      photo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      photo.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Tümü" || photo.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-12">
            <span className="text-2xl font-bold tracking-tighter text-blue-500 dark:text-blue-400 font-headline">Küratör</span>
            <div className="hidden md:flex gap-8">
              <a className="font-manrope text-sm font-bold tracking-tight text-blue-500 border-b-2 border-blue-500 pb-1" href="#">Koleksiyonlar</a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300" href="#">Yaz Serisi</a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300" href="#">Hakkımızda</a>
            </div>
          </div>
          <div className="flex-1 max-w-xl px-12">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
              <input
                className="w-full bg-surface-container-high border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500 transition-all"
                placeholder="Fotoğraf ara..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button
              className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-manrope text-sm font-bold hover:bg-blue-500/10 transition-colors duration-300 scale-95 duration-200 active:scale-90"
              onClick={props.onUploadClick}
            >
              Yükle
            </button>
            <div className="flex gap-4 text-slate-400">
              <span className="material-symbols-outlined cursor-pointer hover:text-blue-400 transition-colors">notifications</span>
              <span className="material-symbols-outlined cursor-pointer hover:text-blue-400 transition-colors">person</span>
            </div>
          </div>
        </div>
      </nav>
      <aside className="hidden lg:flex flex-col h-full w-64 fixed left-0 top-0 pt-24 pb-8 px-4 bg-[#131B2E] z-40">
        <div className="mb-8 px-4">
          <p className="font-manrope uppercase tracking-widest text-[10px] text-slate-500 mb-1">DİJİTAL KÜRATÖR</p>
          <h2 className="font-manrope font-black text-xl text-white">Sanat Galerisi</h2>
        </div>
        <nav className="space-y-1 flex-1">
          <a className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 text-blue-400 border-r-4 border-blue-500 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform" href="#">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
            <span>Keşfet</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform" href="#">
            <span className="material-symbols-outlined">photo_library</span>
            <span>Kütüphane</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform" href="#">
            <span className="material-symbols-outlined">favorite</span>
            <span>Favoriler</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span>Ayarlar</span>
          </a>
        </nav>
        <div className="mt-auto px-4">
          <button className="w-full bg-blue-500/10 text-blue-400 border border-blue-500/20 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all">
            Yeni Sergi
          </button>
        </div>
      </aside>
      <main className="pt-32 lg:pl-72 pr-8 pb-12 min-h-screen">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-5xl font-extrabold tracking-tighter mb-2">Fotoğraf Galerisi</h1>
            <p className="text-slate-400 font-body max-w-md">Küratörlü görsel arşiviniz. Her anın bir hikayesi, her karesi bir sanat eseri.</p>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-3xl font-light text-blue-400">{props.photos.length}</span>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-manrope">Toplam Görsel</p>
          </div>
        </header>
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          {KATEGORILER.map((kat) => (
            <button
              key={kat}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === kat
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
              }`}
              onClick={() => setSelectedCategory(kat)}
            >
              {kat} <span className="ml-2 opacity-60">{kat === "Tümü" ? props.photos.length : props.photos.filter(p => p.category === kat).length}</span>
            </button>
          ))}
        </div>
        {filteredPhotos.length === 0 ? (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-600 mb-4">photo_library</span>
            <p className="text-slate-400 font-body">Henüz fotoğraf eklenmemiş. Yükle butonuna tıklayarak ilk fotoğrafınızı ekleyin.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPhotos.map((photo) => (
              <div key={photo.id} className="group cursor-pointer" onClick={() => props.onPhotoSelect(photo.id)}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
                  <img
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={`https://picsum.photos/seed/${photo.id}/400/500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="text-xs uppercase tracking-widest text-primary mb-1">{photo.category}</p>
                    <h3 className="text-xl font-bold font-headline">{photo.title}</h3>
                  </div>
                </div>
                <div className="mt-4 flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-semibold">{photo.title}</h4>
                    <p className="text-xs text-slate-500">{formatDate(photo.uploadedAt)} • {photo.category}</p>
                  </div>
                  <button
                    className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      props.onDeleteClick(photo.id);
                    }}
                  >
                    delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface-container/90 backdrop-blur-lg px-6 py-4 flex justify-around items-center z-50 border-t border-white/5">
        <span className="material-symbols-outlined text-blue-400" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
        <span className="material-symbols-outlined text-slate-500">photo_library</span>
        <span className="material-symbols-outlined text-slate-500">favorite</span>
        <span className="material-symbols-outlined text-slate-500">person</span>
      </div>
    </>
  );
}