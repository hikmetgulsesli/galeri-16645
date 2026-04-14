// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Fotoğraf Yükle
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface FotografYukleProps {}

export function FotografYukle(props: FotografYukleProps) {
  return (
    <>
      {/*  Top Navigation Bar  */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
      <div className="flex items-center gap-12">
      <span className="text-2xl font-bold tracking-tighter text-blue-500 dark:text-blue-400 font-headline">Küratör</span>
      <div className="hidden md:flex gap-8 items-center">
      <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300" href="#">Koleksiyonlar</a>
      <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300" href="#">Yaz Serisi</a>
      <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300" href="#">Hakkımızda</a>
      </div>
      </div>
      <div className="flex items-center gap-6">
      <button className="hidden md:flex items-center gap-2 px-6 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline font-bold text-sm hover:scale-95 duration-200 transition-all">
      <span className="material-symbols-outlined text-[18px]">upload</span>
                          Yükle
                      </button>
      <div className="flex gap-4">
      <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-blue-400 transition-colors">notifications</span>
      <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-blue-400 transition-colors">person</span>
      </div>
      </div>
      </div>
      </nav>
      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
      {/*  Header Section  */}
      <header className="mb-12 text-center">
      <h1 className="text-5xl font-headline font-extrabold tracking-tighter mb-4 text-primary">Yeni Sergi Öğesi Ekle</h1>
      <p className="text-on-surface-variant font-body text-lg max-w-2xl mx-auto">Sanatınızı galeriye taşıyın. Yüksek çözünürlüklü görseller ve anlamlı açıklamalar kürasyonumuzun temelidir.</p>
      </header>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/*  Upload Area (Left Column)  */}
      <div className="lg:col-span-7">
      <div className="relative group">
      <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low flex flex-col items-center justify-center p-8 transition-all duration-300 group-hover:bg-surface-container group-hover:border-primary/50">
      {/*  Decorative Background for empty state  */}
      <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden rounded-xl">
      <div className="w-full h-full bg-cover bg-center grayscale" data-alt="abstract blurred dark gallery background with soft studio lighting and empty wall space" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBd-c4K5zSQrVTlmyhiZbWFQ1oHMKfQasSGk0VXBYnsuvpAxFljynkOORGzDVxIMjwCtGwPYsbbYguWckZiprxbtWN52PgMsszFYaTJ1WB7TCnaf3COyxnYGaeD2A8ABJ_3N5HlcVF75_VQiZQsPlUOXEHdvkMXEqguezGNrxG7Qd2I782j30jqwmVZkYdYf7bYnmHFQ08R6OQing6k_D7rt02zkksexylZ-TxcavKx4P8ph0QzIPL7nQGOgYGA7CrwWELfw204THc4')"}}>
      </div>
      </div>
      <div className="relative z-10 flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <span className="material-symbols-outlined text-4xl text-primary" data-weight="fill">add_photo_alternate</span>
      </div>
      <h3 className="text-2xl font-headline font-bold mb-2">Dosya Seç</h3>
      <p className="text-on-surface-variant font-body mb-8">veya buraya sürükleyip bırakın</p>
      <div className="flex flex-wrap justify-center gap-4 text-xs font-label uppercase tracking-widest text-outline">
      <span>JPG</span>
      <span>•</span>
      <span>PNG</span>
      <span>•</span>
      <span>HEIC</span>
      <span>•</span>
      <span>MAX 25MB</span>
      </div>
      </div>
      {/*  Hidden Input  */}
      <input className="absolute inset-0 opacity-0 cursor-pointer" type="file"/ />
      </div>
      </div>
      {/*  Progress Bar Section  */}
      <div className="mt-8 p-6 rounded-xl bg-surface-container-low border border-outline-variant/10">
      <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-primary">image</span>
      <div>
      <p className="text-sm font-bold font-headline">deniz_koyusu_final.jpg</p>
      <p className="text-[11px] text-on-surface-variant font-label">8.4 MB / 12.2 MB</p>
      </div>
      </div>
      <span className="text-sm font-bold text-primary font-headline">68%</span>
      </div>
      <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
      <div className="h-full bg-primary w-[68%] rounded-full shadow-[0_0_12px_rgba(173,198,255,0.4)]"></div>
      </div>
      </div>
      </div>
      {/*  Form Area (Right Column)  */}
      <div className="lg:col-span-5">
      <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10 shadow-2xl">
      <form className="space-y-6">
      {/*  Başlık Field  */}
      <div className="space-y-2">
      <label className="block text-xs font-label font-bold uppercase tracking-widest text-primary">Başlık (Zorunlu)</label>
      <input className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-outline/50" placeholder="Örn: Ege'de Gün Batımı" type="text"/ />
      </div>
      {/*  Açıklama Field  */}
      <div className="space-y-2">
      <label className="block text-xs font-label font-bold uppercase tracking-widest text-slate-400">Açıklama</label>
      <textarea className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-outline/50 resize-none" placeholder="Bu kareyi özel kılan hikaye nedir?" rows="4"></textarea>
      </div>
      {/*  Kategori Field  */}
      <div className="space-y-2">
      <label className="block text-xs font-label font-bold uppercase tracking-widest text-slate-400">Kategori</label>
      <div className="relative">
      <select className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer">
      <option disabled="" selected="" value="">Kategori Seçin</option>
      <option>Doğa &amp; Manzara</option>
      <option>Portre</option>
      <option>Sokak Fotoğrafçılığı</option>
      <option>Mimari</option>
      <option>Minimalizm</option>
      </select>
      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
      </div>
      </div>
      {/*  Tags/Chips Placeholder  */}
      <div className="pt-2">
      <div className="flex flex-wrap gap-2">
      <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[11px] font-bold rounded-full cursor-pointer hover:bg-secondary-container/80 transition-colors">#Yaz2024</span>
      <span className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[11px] font-bold rounded-full cursor-pointer hover:bg-secondary-container/80 transition-colors">#Analog</span>
      <button className="px-3 py-1 border border-outline-variant text-[11px] font-bold rounded-full hover:bg-surface-container-highest transition-colors flex items-center gap-1">
      <span className="material-symbols-outlined text-[14px]">add</span> Etiket Ekle
                                      </button>
      </div>
      </div>
      {/*  Actions  */}
      <div className="pt-8 flex flex-col gap-4">
      <button className="w-full py-4 bg-primary text-on-primary rounded-lg font-headline font-extrabold text-lg shadow-lg shadow-primary/10 hover:translate-y-[-2px] active:scale-98 transition-all duration-300" type="submit">
                                      Yükle
                                  </button>
      <button className="w-full py-3 text-on-surface-variant font-headline font-bold text-sm hover:text-on-surface transition-colors" type="button">
                                      Vazgeç
                                  </button>
      </div>
      </form>
      </div>
      {/*  Guidance Info  */}
      <div className="mt-6 p-4 rounded-lg bg-surface-container-lowest border-l-4 border-tertiary">
      <div className="flex gap-3">
      <span className="material-symbols-outlined text-tertiary">lightbulb</span>
      <p className="text-xs text-on-surface-variant leading-relaxed">
      <strong className="text-on-surface">Küratör İpucu:</strong> Daha fazla etkileşim almak için meta verilerinizi (EXIF) koruduğunuzdan ve konum bilgisi eklediğinizden emin olun.
                              </p>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/*  Side Navigation Bar (Hidden on Mobile)  */}
      <aside className="hidden lg:flex h-full w-64 fixed left-0 top-0 bg-[#131B2E] flex-col py-8 px-4 z-[60] border-r border-outline-variant/5">
      <div className="mb-12 px-4">
      <h2 className="font-manrope font-black text-xl text-white mb-1">Dijital Küratör</h2>
      <p className="font-manrope uppercase tracking-widest text-[10px] text-blue-400">Sanat Galerisi</p>
      </div>
      <nav className="flex-grow space-y-2">
      <a className="flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-800/50 rounded-lg group transition-all" href="#">
      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">explore</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Keşfet</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-800/50 rounded-lg group transition-all" href="#">
      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">photo_library</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Kütüphane</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-800/50 rounded-lg group transition-all" href="#">
      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">favorite</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Favoriler</span>
      </a>
      <a className="flex items-center gap-4 px-4 py-3 text-slate-500 hover:bg-slate-800/50 rounded-lg group transition-all" href="#">
      <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">settings</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Ayarlar</span>
      </a>
      </nav>
      <div className="mt-auto px-4">
      <div className="flex items-center gap-3 p-3 bg-surface-container rounded-xl">
      <div className="w-10 h-10 rounded-lg bg-cover bg-center" data-alt="professional male portrait avatar with neutral background and soft studio lighting" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCvCYmTkqAR20UFxBObvM19JW1nS6aJw201siLZ02w2FyPW_uoMHsS9xDSnyhKEmSffDDuC_h9uFoMpcRhNLRU83S1glyv5R-2M5klgS2hpuGb1RgizykVIk4NB-RDSd4v0qdLkmX9f7BMbHjI5FRIIJFi3TcZ1Nvrp2CxD5X6gQcCfW7CpL7-25CS8-cehoZ7NWQK9P06iiPkJL-T5aVkcT37V5-Nm4OOfUMLrS0uAJLBokoVsY2az6s1zFzjVclcSaXJpvTVIHcea')"}}></div>
      <div>
      <p className="text-xs font-bold text-white">Can Özkan</p>
      <p className="text-[10px] text-blue-400">Küratör</p>
      </div>
      </div>
      </div>
      </aside>
    </>
  );
}
