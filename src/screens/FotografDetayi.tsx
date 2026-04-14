// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Fotoğraf Detayı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface FotografDetayiProps {}

export function FotografDetayi(props: FotografDetayiProps) {
  return (
    <>
      {/*  Top Navigation (Contextual suppression for Focus Mode)  */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
      <div className="flex items-center gap-6">
      <a className="flex items-center gap-2 group transition-all duration-300" href="#">
      <span className="material-symbols-outlined text-primary group-hover:-translate-x-1 transition-transform">arrow_back</span>
      <span className="font-headline font-bold tracking-tighter text-blue-500 dark:text-blue-400 text-2xl">Küratör</span>
      </a>
      <div className="hidden md:flex gap-6 items-center border-l border-slate-800/50 pl-6">
      <span className="text-slate-400 font-label text-sm">Galeriye Dön</span>
      </div>
      </div>
      <div className="flex items-center gap-4">
      <button className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors">
      <span className="material-symbols-outlined">share</span>
      </button>
      <button className="p-2 rounded-full hover:bg-blue-500/10 text-slate-400 transition-colors">
      <span className="material-symbols-outlined">info</span>
      </button>
      </div>
      </div>
      </nav>
      {/*  Main Content Canvas  */}
      <main className="min-h-screen pt-24 pb-12 px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1920px] mx-auto">
      {/*  Large Photo Display Section  */}
      <section className="lg:col-span-8 flex flex-col gap-6">
      <div className="relative group aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-container-low flex items-center justify-center">
      <img alt="Sanat Eseri" className="w-full h-full object-cover shadow-2xl transition-transform duration-700 group-hover:scale-105" data-alt="Cinematic wide shot of a misty pine forest at twilight with deep blue tones and ethereal light filtering through the trees" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaA19iuZ61MA1mp8u0rLNULVpWGfhRgz_IXiiF5nr7j6jpD0VrB91ewOSBtaFUi-64Po45iyRTpXzvZxfZVN-wph8PreLcYKRC4DWwu5IV26tmhbrtBwj3jW9nF3JTOIbjMzN-Os4AVK72AZbPnBL7l4oHssAQsge_srkajhtbNzCd8fkkrnxbqkObtvC0jaRwShZaSu6ZfG8kk6k6_KbD1Rl_fAo65EZ6uOJ7K_PJIykBra2_ID_7TQIw0e6T8DhpgzHA3moKLDKO"/ />
      {/*  Image Overlay Controls  */}
      <div className="absolute bottom-6 left-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <button className="glass-panel px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium border border-white/10">
      <span className="material-symbols-outlined text-[18px]">zoom_in</span>
                              Tam Ekran
                          </button>
      </div>
      </div>
      {/*  Metadata/Exif Details (Subtle)  */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-2">
      <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Diyafram</span>
      <span className="text-on-surface text-sm font-medium">f/2.8</span>
      </div>
      <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Enstantane</span>
      <span className="text-on-surface text-sm font-medium">1/250s</span>
      </div>
      <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">ISO</span>
      <span className="text-on-surface text-sm font-medium">400</span>
      </div>
      <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-headline mb-1">Konum</span>
      <span className="text-on-surface text-sm font-medium">Artvin, Türkiye</span>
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
      <input className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-slate-600" id="title" type="text" value="Sisli Dağ Yolu"/ />
      </div>
      {/*  Description Input  */}
      <div className="space-y-2">
      <label className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1" htmlFor="desc">Açıklama</label>
      <textarea className="w-full bg-surface-container-high border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all resize-none placeholder:text-slate-600" id="desc" rows="5">2023 yaz serisinden özel bir seçki. Karadeniz'in derinliklerinde çekilen bu kare, doğanın melankolik yüzünü yansıtıyor.</textarea>
      </div>
      {/*  Tags  */}
      <div className="space-y-3">
      <span className="text-xs font-headline uppercase tracking-widest text-slate-400 ml-1">Kategoriler</span>
      <div className="flex flex-wrap gap-2">
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium border border-outline-variant/20">Doğa</span>
      <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-medium border border-outline-variant/20">Manzara</span>
      <span className="bg-surface-container-highest text-on-surface-variant px-3 py-1 rounded-full text-xs font-medium border border-outline-variant/20">+ Ekle</span>
      </div>
      </div>
      </div>
      {/*  Actions  */}
      <div className="pt-6 border-t border-slate-800/50 flex flex-col gap-3">
      <button className="w-full bg-primary-container text-on-primary-container py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.98]">
      <span className="material-symbols-outlined text-[20px]">check_circle</span>
                              Kaydet
                          </button>
      <button className="w-full bg-transparent text-error hover:bg-error/10 py-4 rounded-lg font-medium flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
      <span className="material-symbols-outlined text-[20px]">delete_forever</span>
                              Sil
                          </button>
      </div>
      </div>
      </aside>
      </main>
      {/*  Success Toast Notification Example (Visible by default for demonstration as requested)  */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60]">
      <div className="bg-surface-container-highest border border-outline-variant/30 text-on-surface px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-error/20 p-2 rounded-full">
      <span className="material-symbols-outlined text-error text-[20px]">delete</span>
      </div>
      <div className="flex flex-col">
      <span className="font-bold text-sm">İşlem Başarılı</span>
      <p className="text-xs text-on-surface-variant">Fotoğraf silindi</p>
      </div>
      <button className="ml-4 text-xs font-bold text-primary hover:text-primary-fixed uppercase tracking-widest">Geri Al</button>
      <div className="h-8 w-[1px] bg-slate-700 ml-2"></div>
      <button className="p-1 hover:bg-white/10 rounded-full">
      <span className="material-symbols-outlined text-[18px]">close</span>
      </button>
      </div>
      </div>
      {/*  Background Decoration  */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-tertiary/10 blur-[120px] rounded-full"></div>
      </div>
    </>
  );
}
