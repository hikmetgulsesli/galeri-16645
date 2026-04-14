// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Slayt Gösterisi
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface SlaytGosterisiProps {}

export function SlaytGosterisi(props: SlaytGosterisiProps) {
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
      <div className="progress-bar h-full bg-primary shadow-[0_0_8px_rgba(173,198,255,0.6)]"></div>
      </div>
      </div>
      <button className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group">
      <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">close</span>
      </button>
      </div>
      </div>
      {/*  Main Photo Canvas  */}
      <div className="relative w-full h-full max-w-7xl max-h-[870px] px-12 flex items-center justify-center">
      <div className="relative group cursor-zoom-in">
      {/*  Ambient Glow Layer  */}
      <div className="absolute -inset-10 bg-primary/5 blur-[100px] opacity-50 rounded-full"></div>
      <img alt="Sergi Görseli" className="max-w-full max-h-[819px] object-contain shadow-2xl transition-transform duration-700 scale-100 group-hover:scale-[1.02]" data-alt="A cinematic low-angle landscape of fog-covered mountains during blue hour with sharp peaks and ethereal soft lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuByaMMHeTGjbNzZH-OYOj8EVOMyw7ZafsqhvKq5BiCPIsqdwDzLcYDJeItderOeQqTe8WDaHIt7UBcOIhK1khDedx4QUhwjUE9j0TMUKVpbulxQ2cGz7KjZXpUlgCxv5sCjVCZlBwwpu2TVUFtr1MHrU9eQZDsUHDZgN53-Q2fDNhv7K2nwzQw1m1ftTborNbauhxuYVZxuJUhO8xT866-8qqx9xbNONREeTZGuqd3jjh2ji9jB4ricYNGGSHuhzZYE3jwwY_nplFfX"/ />
      {/*  Bottom Metadata Overlay  */}
      <div className="absolute -bottom-16 left-0 w-full flex flex-col items-center gap-1">
      <h2 className="font-headline font-bold text-xl text-white tracking-tight">Anadolu’nun Işığı: Sisli Zirveler</h2>
      <p className="font-label text-sm text-slate-400">2023 Yaz Serisi • Koleksiyon No. 04</p>
      </div>
      </div>
      </div>
      {/*  Navigation Controls  */}
      {/*  Left Arrow  */}
      <button className="fixed left-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40">
      <span className="material-symbols-outlined text-3xl group-active:-translate-x-2 transition-transform">chevron_left</span>
      </button>
      {/*  Right Arrow  */}
      <button className="fixed right-8 top-1/2 -translate-y-1/2 w-16 h-16 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-all duration-300 group z-40">
      <span className="material-symbols-outlined text-3xl group-active:translate-x-2 transition-transform">chevron_right</span>
      </button>
      {/*  Thumbnails Strip (Minimalist)  */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl rounded-full border border-white/5 items-center z-40">
      <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 hover:scale-125 cursor-pointer"></div>
      <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 hover:scale-125 cursor-pointer"></div>
      <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(173,198,255,0.4)] cursor-pointer"></div>
      <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 hover:scale-125 cursor-pointer"></div>
      <div className="w-2 h-2 rounded-full bg-white/20 transition-all duration-300 hover:scale-125 cursor-pointer"></div>
      </div>
      {/*  Hidden Interactive Elements for Accessibility/Layout  */}
      <div className="sr-only">
                  Sergi Navigasyonu: Fotoğraf 3 / 12
              </div>
      </main>
      {/*  Side Menu Integration (Suppressed for focused view, but kept in code for architectural completeness)  */}
      <nav className="hidden">
      <div className="font-manrope uppercase tracking-widest text-[10px] text-blue-400">Keşfet</div>
      <div className="material-symbols-outlined" data-icon="explore">explore</div>
      </nav>
    </>
  );
}
