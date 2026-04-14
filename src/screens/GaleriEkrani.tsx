// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Galeri Ekranı
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface GaleriEkraniProps {}

export function GaleriEkrani(props: GaleriEkraniProps) {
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
      <input className="w-full bg-surface-container-high border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 placeholder:text-slate-500 transition-all" placeholder="Fotoğraf ara..." type="text"/ />
      </div>
      </div>
      <div className="flex items-center gap-6">
      <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-manrope text-sm font-bold hover:bg-blue-500/10 transition-colors duration-300 scale-95 duration-200 active:scale-90">Yükle</button>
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
      <div className="space-y-1 flex-1">
      <a className="flex items-center gap-3 px-4 py-3 bg-blue-500/10 text-blue-400 border-r-4 border-blue-500 font-manrope uppercase tracking-widest text-[10px] hover:translate-x-1 transition-transform" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>explore</span>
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
      </div>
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
      <span className="text-3xl font-light text-blue-400">1,248</span>
      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-manrope">Toplam Görsel</p>
      </div>
      </header>
      <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
      <button className="px-6 py-2 rounded-full bg-primary text-on-primary text-sm font-medium whitespace-nowrap">Tümü <span className="ml-2 opacity-60">1248</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">Genel <span className="ml-2 opacity-40">412</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">Aile <span className="ml-2 opacity-40">156</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">İş <span className="ml-2 opacity-40">89</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">Doğa <span className="ml-2 opacity-40">243</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">Seyahat <span className="ml-2 opacity-40">312</span></button>
      <button className="px-6 py-2 rounded-full bg-surface-container-high text-on-surface-variant text-sm font-medium hover:bg-surface-container-highest transition-colors whitespace-nowrap">Yemek <span className="ml-2 opacity-40">36</span></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div className="group cursor-pointer">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Landscape" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="majestic mountain range reflecting in a crystal clear lake during twilight with deep blue and orange sky colors" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtoNkcWvauIDfmpMseNLzk75vOnegTocQb78rPR45shHgA398REL8ksKi8HBuTap60nSfWpjPUla6qtfBr8A-AIQTde_4GR3zyxd2FwFgzeHF72J99n1RtIPTvTM2F3TSC7i2fbTRd5AwEZmTj3x_SQibPuU5UG3Wlz91ZsljJQeRfhcI14R5D0UAB77qBLbkshVc7e5KGjEiCtxIRueBEREQZtIRX880a8uirhfpm57Yi-QjNGAt-Fi4OqjGFJuzIoR6eUXy78g4j"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">Doğa</p>
      <h3 className="text-xl font-bold font-headline">Sisli Dağlar</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Sisli Dağlar</h4>
      <p className="text-xs text-slate-500">24 Ekim 2023 • İsviçre</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      <div className="group cursor-pointer translate-y-12">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Portrait" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="cinematic close-up portrait of an elderly man with detailed facial features in a dark room with single point warm light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4e8q_FOQ58szCB8P9dc2R4rQez1oHhVKc8Vd7goU835Vjf0HrO_jbFYFFxZIp1mzKr1IOPHpb2FRZPVWLWqyszYNj0hHngM9M-sj9N2nEmbps_BT6jQtqxZ-LfkmHhxc98k60iNfPN6wHuOx0owVJfD83FNKWM_0eyqntb51BmlbFIF8lXHDvYBRbUmWePGenDWVtrJ4m-MMGv_OoQuzfzHoGCBwglvJc6JLk-sfEfSZqOncgQuYX5qM778QrqZKLuWu2pHjheSJC"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">İnsan</p>
      <h3 className="text-xl font-bold font-headline">Zamanın İzleri</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Zamanın İzleri</h4>
      <p className="text-xs text-slate-500">12 Kasım 2023 • İstanbul</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      <div className="group cursor-pointer">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Adventure" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="scenic view of a person standing on a cliff edge overlooking a vast desert canyon during golden hour" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9bZ0U2BBd1rWyNkGzo3mlhcpE_sSMaGWl86mQ00m5OKaW1HxkSA92L26gSDWRQ5cCruuAhScWv3zJAE01Qgk1DKeTVlJ-9FYVFJEFnr34xVlMJPhjexqbbhjYtGbnaql2r1qXP-LTcSPidx6hQnAZuCnsQiLmQbkjHxRtmK4pm3M22qVwW6oiPIOHwKQj0B2Y-DpMQ1gSRdIwADHZ_7x1sT7qid7JQp4c8fYpuxd2zebtfeTj7JrxzlEn8pbvF3iakgKkV1fUfh6p"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">Seyahat</p>
      <h3 className="text-xl font-bold font-headline">Kızıl Kanyon</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Kızıl Kanyon</h4>
      <p className="text-xs text-slate-500">05 Eylül 2023 • Arizona</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      <div className="group cursor-pointer -translate-y-4">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Tech" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="aesthetic overhead shot of high-end camera equipment and film rolls on a minimalist concrete surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0iXewpK-t0iH7-i1cEsPl3xrQIg2YBQF83pGblUqCKxE_ZMhUxIoLXT4zCA1ZG0VQY9nEheJj_-eR1LdoA4zC03xbmrN2Sz4NdjgqmzQn-RdfVVKNkodNaewMXdJAxx4AHI-1cfFckTkUZvv4mR0AaTmjPezznlhyH7w055HWCZBj4nOlYQUWc1F2aF-lVfHd0hYxW9WzG6BQ5OmpTwjfKL31Ic78JkL2rtZnahuT8Ih-eHSiTKH8DwccULzaW0CvLOIv9Z_uz9dZ"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">Ekipman</p>
      <h3 className="text-xl font-bold font-headline">Analojik Bakış</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Analojik Bakış</h4>
      <p className="text-xs text-slate-500">02 Aralık 2023 • Atölye</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      <div className="group cursor-pointer translate-y-8">
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Nature" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="vibrant green forest with sunbeams piercing through the dense canopy creating dramatic light streaks" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ6bdqlBFQxbdxIxMQWpA3aRnbhv1TYgEjIz8xhNn0R3PsBu68WjRoK9dRVTHWiqRb0_UCxJSUTNmaYJ8cWA1boPBbRB38lJPwrEaqQ2jVa4BfQ4lLUYFX7c1cEy73W0PryzfEQR0EFWff-zlUc39_Aw4VqJuLP41gfBgneVI5Zx066LP45iSsBoRO0AKIWy3jdzQEKqqzGT7BabFzwfi6L-f488z8-Kyw3R2Q475ambwbwcmoRvnoMts06l5dr5K7kQd3JrMC9qM5"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">Doğa</p>
      <h3 className="text-xl font-bold font-headline">Işığın Yolu</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Işığın Yolu</h4>
      <p className="text-xs text-slate-500">18 Ağustos 2023 • Karadeniz</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      <div className="group cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-container-low transition-all duration-500 hover:editorial-shadow">
      <img alt="Trees" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="serene redwood forest with tall majestic trees reaching towards the sky in soft foggy morning light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1GPljDSkpkff4JVP0WB2x48H2E-Ay2oV9QJmJdJWlBIlbMv0n7vqn1ctj2ZN_9I6NaddzXLXWwitDNP35WSkxcqtuskr9YTA1SyKePM-iBl6o7UUDG4h-_uYSAHjHe7M9eRBk6t0UluFeGW3lKwW8oh_-cSx84sL5ONfTX587eHp9eioXd3MRUAl9HeLNtxJwMmCypTCnucLWhlV7i4X8i_CThnVPpMad39e0LQLhWXKAhMghvLeE0VMpCs928Vv6g2YsXKhk2LqK"/ />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
      <p className="text-xs uppercase tracking-widest text-primary mb-1">Doğa</p>
      <h3 className="text-xl font-bold font-headline">Devlerin Sessizliği</h3>
      </div>
      </div>
      <div className="mt-4 flex justify-between items-start">
      <div>
      <h4 className="text-sm font-semibold">Devlerin Sessizliği</h4>
      <p className="text-xs text-slate-500">30 Eylül 2023 • California</p>
      </div>
      <span className="material-symbols-outlined text-slate-500 hover:text-primary transition-colors">more_vert</span>
      </div>
      </div>
      </div>
      </main>
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-surface-container/90 backdrop-blur-lg px-6 py-4 flex justify-around items-center z-50 border-t border-white/5">
      <span className="material-symbols-outlined text-blue-400" style={{fontVariationSettings: "'FILL' 1"}}>explore</span>
      <span className="material-symbols-outlined text-slate-500">photo_library</span>
      <span className="material-symbols-outlined text-slate-500">favorite</span>
      <span className="material-symbols-outlined text-slate-500">person</span>
      </div>
    </>
  );
}
