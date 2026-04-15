// AUTO-GENERATED from Stitch — enhanced with dynamic props and state
// Screen: Galeri Ekranı
//
// Layout and CSS preserved from Stitch design.
// Added: useState for search/category filter, onClick handlers, dynamic photo grid.

import { useState, useMemo } from "react";
import type { Photo } from "../lib/types";

interface GaleriEkraniProps {
  photos: Photo[];
  onPhotoSelect: (photoId: string) => void;
  onUploadClick: () => void;
  onDeleteClick: (photoId: string) => void;
}

export function GaleriEkrani({
  photos,
  onPhotoSelect,
  onUploadClick,
  onDeleteClick,
}: GaleriEkraniProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tümü");
  const [menuOpenPhotoId, setMenuOpenPhotoId] = useState<string | null>(null);

  // Category counts
  const categories = useMemo(() => {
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

  // Filtered photos based on search + category
  const filteredPhotos = useMemo(() => {
    let result = photos;
    if (activeCategory !== "Tümü") {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const lower = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower) ||
          p.tags.some((t) => t.toLowerCase().includes(lower)) ||
          (p.location && p.location.toLowerCase().includes(lower))
      );
    }
    return result;
  }, [photos, activeCategory, searchQuery]);

  const formatDate = (date: Date) => {
    const d = new Date(date);
    const months = [
      "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
      "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
    ];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const handleMenuToggle = (photoId: string) => {
    setMenuOpenPhotoId((prev) => (prev === photoId ? null : photoId));
  };

  // Card layout variants matching Stitch design
  const cardOffsets = ["", "translate-y-12", "", "-translate-y-4", "translate-y-8", ""];
  const aspectRatios = [
    "aspect-[4/5]",
    "aspect-[3/4]",
    "aspect-[4/5]",
    "aspect-square",
    "aspect-[4/5]",
    "aspect-[3/4]",
  ];

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-12">
            <span className="text-2xl font-bold tracking-tighter text-blue-500 dark:text-blue-400 font-headline">
              Küratör
            </span>
            <div className="hidden md:flex gap-8">
              <a
                className="font-manrope text-sm font-bold tracking-tight text-blue-500 border-b-2 border-blue-500 pb-1 cursor-pointer"
                onClick={() => setActiveCategory("Tümü")}
              >
                Koleksiyonlar
              </a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300 cursor-pointer">
                Yaz Serisi
              </a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300 cursor-pointer">
                Hakkımızda
              </a>
            </div>
          </div>
          <div className="flex-1 max-w-xl px-12">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">
                search
              </span>
              <input
                className="w-full bg-surface-container-high border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500 transition-all"
                placeholder="Fotoğraf ara..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Fotoğraf ara"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button
              className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-manrope text-sm font-bold hover:bg-blue-500/10 transition-colors duration-300 active:scale-90 cursor-pointer"
              onClick={onUploadClick}
              aria-label="Fotoğraf yükle"
            >
              Yükle
            </button>
            <div className="flex gap-4 text-slate-400">
              <span className="material-symbols-outlined cursor-pointer hover:text-blue-400 transition-colors" role="button" aria-label="Bildirimler">
                notifications
              </span>
              <span className="material-symbols-outlined cursor-pointer hover:text-blue-400 transition-colors" role="button" aria-label="Profil">
                person
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Side Navigation */}
      <aside className="hidden lg:flex flex-col h-full w-64 fixed left-0 top-0 pt-24 pb-8 px-4 bg-[#131B2E] z-40">
        <div className="mb-8 px-4">
          <p className="font-manrope uppercase tracking-widest text-[10px] text-slate-500 mb-1">
            DİJİTAL KÜRATÖR
          </p>
          <h2 className="font-manrope font-black text-xl text-white">
            Sanat Galerisi
          </h2>
        </div>
        <div className="space-y-1 flex-1">
          <a
            className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 text-blue-400 border-r-4 border-blue-500 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform cursor-pointer"
            onClick={() => setActiveCategory("Tümü")}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              explore
            </span>
            <span>Keşfet</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform cursor-pointer">
            <span className="material-symbols-outlined">photo_library</span>
            <span>Kütüphane</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform cursor-pointer">
            <span className="material-symbols-outlined">favorite</span>
            <span>Favoriler</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-800/50 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform cursor-pointer">
            <span className="material-symbols-outlined">settings</span>
            <span>Ayarlar</span>
          </a>
        </div>
        <div className="mt-auto px-4">
          <button
            className="w-full bg-blue-500/10 text-blue-400 border border-blue-500/20 py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all cursor-pointer"
            onClick={onUploadClick}
          >
            Yeni Sergi
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pt-32 lg:pl-72 pr-8 pb-12 min-h-screen">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <h1 className="font-headline text-5xl font-extrabold tracking-tighter mb-2">
              Fotoğraf Galerisi
            </h1>
            <p className="text-slate-400 font-body max-w-md">
              Küratörlü görsel arşiviniz. Her anın bir hikayesi, her karesi bir sanat eseri.
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <span className="text-3xl font-light text-blue-400">
              {totalCount.toLocaleString("tr-TR")}
            </span>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-manrope">
              Toplam Görsel
            </p>
          </div>
        </header>

        {/* Category Filter Chips */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          <button
            className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer ${
              activeCategory === "Tümü"
                ? "bg-primary text-on-primary"
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest transition-colors"
            }`}
            onClick={() => setActiveCategory("Tümü")}
          >
            Tümü <span className="ml-2 opacity-60">{totalCount}</span>
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-pointer ${
                activeCategory === cat.name
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest transition-colors"
              }`}
              onClick={() => setActiveCategory(cat.name)}
            >
              {cat.name}{" "}
              <span className="ml-2 opacity-40">{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className={`group cursor-pointer ${cardOffsets[index % cardOffsets.length]}`}
              onClick={() => onPhotoSelect(photo.id)}
            >
              <div
                className={`relative ${aspectRatios[index % aspectRatios.length]} overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow`}
              >
                {photo.imageUrl ? (
                  <img
                    alt={photo.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={photo.imageUrl}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500">
                    <span className="material-symbols-outlined text-5xl">image</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <p className="text-xs uppercase tracking-widest text-primary mb-1">
                    {photo.category}
                  </p>
                  <h3 className="text-xl font-bold font-headline">
                    {photo.title}
                  </h3>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-semibold">{photo.title}</h4>
                  <p className="text-xs text-slate-500">
                    {formatDate(photo.uploadedAt)}
                    {photo.location ? ` • ${photo.location}` : ""}
                  </p>
                </div>
                <button
                  className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors cursor-pointer relative"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMenuToggle(photo.id);
                  }}
                  aria-label={`${photo.title} menüsü`}
                >
                  more_vert
                  {menuOpenPhotoId === photo.id && (
                    <div className="absolute right-0 top-8 bg-surface-container-high rounded-lg shadow-xl py-2 min-w-[140px] z-10 border border-outline-variant/10">
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-on-surface hover:bg-surface-container-highest transition-colors cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuOpenPhotoId(null);
                          onPhotoSelect(photo.id);
                        }}
                      >
                        Detayları Gör
                      </button>
                      <button
                        className="w-full text-left px-4 py-2 text-sm text-error hover:bg-surface-container-highest transition-colors cursor-pointer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setMenuOpenPhotoId(null);
                          onDeleteClick(photo.id);
                        }}
                      >
                        Sil
                      </button>
                    </div>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="material-symbols-outlined text-6xl text-slate-500 mb-4">
              photo_library
            </span>
            <h3 className="text-xl font-headline font-bold mb-2">
              {searchQuery ? "Sonuç Bulunamadı" : "Bu Kategoride Fotoğraf Yok"}
            </h3>
            <p className="text-slate-400 font-body max-w-md">
              {searchQuery
                ? `"${searchQuery}" araması için eşleşen fotoğraf bulunamadı.`
                : "Bu kategoride henüz fotoğraf bulunmuyor. İlk fotoğrafınızı yükleyin!"}
            </p>
            {!searchQuery && (
              <button
                className="mt-6 bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-manrope text-sm font-bold hover:bg-blue-500/10 transition-colors cursor-pointer"
                onClick={onUploadClick}
              >
                Fotoğraf Yükle
              </button>
            )}
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface-container/90 backdrop-blur-lg px-6 py-4 flex justify-around items-center z-50 border-t border-white/5">
        <span className="material-symbols-outlined text-blue-400 cursor-pointer" style={{ fontVariationSettings: "'FILL' 1" }} role="button" aria-label="Keşfet">
          explore
        </span>
        <span className="material-symbols-outlined text-slate-500 cursor-pointer" role="button" aria-label="Kütüphane">
          photo_library
        </span>
        <span className="material-symbols-outlined text-slate-500 cursor-pointer" role="button" aria-label="Favoriler">
          favorite
        </span>
        <span className="material-symbols-outlined text-slate-500 cursor-pointer" role="button" aria-label="Profil">
          person
        </span>
      </div>
    </>
  );
}
