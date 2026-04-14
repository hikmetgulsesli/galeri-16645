// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Silme Onayı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface SilmeOnayiProps {}

export function SilmeOnayi(props: SilmeOnayiProps) {
  return (
    <>
      {/*  Underlying Detail Screen Content (Simulated Background)  */}
      <main className="flex min-h-screen">
      {/*  Predicted SideNavBar from JSON (Inactive state context)  */}
      <aside className="bg-[#131B2E] h-full w-64 fixed left-0 top-0 flex flex-col py-8 px-4 z-0">
      <div className="mb-10 px-4">
      <h1 className="font-manrope font-black text-xl text-white">Dijital Küratör</h1>
      <p className="font-manrope uppercase tracking-widest text-[10px] text-blue-400 mt-1">Sanat Galerisi</p>
      </div>
      <nav className="flex flex-col gap-2">
      <div className="text-slate-500 hover:bg-slate-800/50 flex items-center gap-3 px-4 py-3 rounded-lg hover:translate-x-1 transition-transform">
      <span className="material-symbols-outlined">explore</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Keşfet</span>
      </div>
      <div className="bg-blue-500/10 text-blue-400 border-r-4 border-blue-500 flex items-center gap-3 px-4 py-3 rounded-lg hover:translate-x-1 transition-transform">
      <span className="material-symbols-outlined">photo_library</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Kütüphane</span>
      </div>
      <div className="text-slate-500 hover:bg-slate-800/50 flex items-center gap-3 px-4 py-3 rounded-lg hover:translate-x-1 transition-transform">
      <span className="material-symbols-outlined">favorite</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Favoriler</span>
      </div>
      <div className="text-slate-500 hover:bg-slate-800/50 flex items-center gap-3 px-4 py-3 rounded-lg hover:translate-x-1 transition-transform">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-manrope uppercase tracking-widest text-[10px]">Ayarlar</span>
      </div>
      </nav>
      </aside>
      {/*  Detail Screen Canvas  */}
      <div className="ml-64 flex-1 p-12 flex flex-col gap-8 opacity-40 grayscale-[0.5]">
      <header className="flex justify-between items-start">
      <div>
      <h2 className="text-4xl font-extrabold tracking-tighter text-primary">Anadolu’nun Işığı</h2>
      <p className="text-on-surface-variant mt-2 font-medium">2023 Yaz Serisinden Özel Bir Seçki</p>
      </div>
      <div className="flex gap-4">
      <div className="bg-surface-container-highest p-3 rounded-lg">
      <span className="material-symbols-outlined text-on-surface-variant">share</span>
      </div>
      <div className="bg-surface-container-highest p-3 rounded-lg">
      <span className="material-symbols-outlined text-error">delete</span>
      </div>
      </div>
      </header>
      <section className="grid grid-cols-12 gap-8 h-[600px]">
      <div className="col-span-8 rounded-xl overflow-hidden bg-surface-container-low">
      <img className="w-full h-full object-cover" data-alt="dramatic wide angle shot of an ancient stone amphitheater in turkey at sunrise with long shadows and golden light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo-rS3myAPZ-o6ZonvijI5Ro80KTMBSqmtFTMR_JxUn4fvzP1H2d398VfZiCMrnX4SPiEgvvYFkXhFESKpUyP3rBm96NK_n-mjyXuaY-4QlwNY_KeBrFgoz8I0WghxI_NvyHoZLBrYwCpllQ8kEXcicmTATVeFo4VgzTO1ZaLKgb65MBU3MEurBL0UFkoaG2zEvzVExY23t1uWBJBlmJ8MUvRrIvd2Gy1Gn0g-TpOINKowt5tIldzGVfox1-3mJ-q0-4TyiZQEdUw4"/ />
      </div>
      <div className="col-span-4 flex flex-col gap-6">
      <div className="bg-surface-container-low p-6 rounded-xl">
      <h3 className="text-lg font-bold mb-4">Meta Veriler</h3>
      <div className="space-y-4">
      <div className="flex justify-between border-b border-outline-variant/10 pb-2">
      <span className="text-on-surface-variant text-sm">Ekipman</span>
      <span className="text-sm font-semibold">Sony A7R IV</span>
      </div>
      <div className="flex justify-between border-b border-outline-variant/10 pb-2">
      <span className="text-on-surface-variant text-sm">Lens</span>
      <span className="text-sm font-semibold">35mm f/1.4</span>
      </div>
      <div className="flex justify-between border-b border-outline-variant/10 pb-2">
      <span className="text-on-surface-variant text-sm">Konum</span>
      <span className="text-sm font-semibold">Antalya, Türkiye</span>
      </div>
      </div>
      </div>
      <div className="bg-surface-container-low p-6 rounded-xl flex-1">
      <h3 className="text-lg font-bold mb-4">Açıklama</h3>
      <p className="text-on-surface-variant text-sm leading-relaxed">
                    Bu çalışma, antik yapıların gün ışığıyla kurduğu kadim bağı yakalamayı amaçlar. Işığın her bir taş üzerindeki dokusu, zamanın akışını donduran bir estetik sunar.
                  </p>
      </div>
      </div>
      </section>
      </div>
      </main>
      {/*  DELETE CONFIRMATION MODAL OVERLAY  */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/*  Backdrop with deep blur and tonal shift  */}
      <div className="absolute inset-0 bg-[#0B1326]/80 backdrop-blur-md"></div>
      {/*  Modal Box  */}
      <div className="relative bg-surface-container-highest max-w-md w-full rounded-xl shadow-2xl shadow-black/40 p-8 border border-outline-variant/10">
      <div className="flex flex-col items-center text-center">
      {/*  Warning Icon Container  */}
      <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-6">
      <span className="material-symbols-outlined text-error text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>warning</span>
      </div>
      {/*  Text Content  */}
      <h2 className="text-2xl font-extrabold tracking-tight text-on-surface mb-3">Fotoğrafı Sil</h2>
      <p className="text-on-surface-variant text-base leading-relaxed mb-8">
                Bu fotoğrafı silmek istediğinizden emin misiniz? Bu işlem geri alınamaz ve tüm koleksiyonlardan kaldırılacaktır.
              </p>
      {/*  Action Buttons  */}
      <div className="flex flex-col sm:flex-row gap-3 w-full">
      <button className="flex-1 order-2 sm:order-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant font-semibold py-4 px-6 rounded-lg transition-colors duration-200">
                  İptal
                </button>
      <button className="flex-1 order-1 sm:order-2 bg-error-container hover:bg-error-container/80 text-on-error-container font-bold py-4 px-6 rounded-lg transition-all duration-200 active:scale-95">
                  Sil
                </button>
      </div>
      </div>
      {/*  Decorative Corner Element  */}
      <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
      <span className="material-symbols-outlined text-6xl">delete_forever</span>
      </div>
      </div>
      </div>
      {/*  Predicted TopNavBar for UI Completeness (Suppressed because focused task)  */}
      <div className="hidden">
      <div className="bg-[#0B1326]/80 backdrop-blur-md font-manrope text-sm font-medium tracking-tight fixed top-0 w-full z-50 shadow-xl shadow-blue-900/5">
      <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
      <div className="text-2xl font-bold tracking-tighter text-blue-500 dark:text-blue-400">Küratör</div>
      <div className="flex gap-8">
      <a className="text-slate-400 hover:text-slate-200" href="#">Koleksiyonlar</a>
      <a className="text-slate-400 hover:text-slate-200" href="#">Yaz Serisi</a>
      <a className="text-slate-400 hover:text-slate-200" href="#">Hakkımızda</a>
      </div>
      <div className="flex items-center gap-6">
      <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-bold">Yükle</button>
      </div>
      </div>
      </div>
      </div>
    </>
  );
}
