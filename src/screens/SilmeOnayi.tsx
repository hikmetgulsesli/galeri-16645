// Screen: Silme Onayı — enhanced with dynamic props
// Layout and CSS preserved from Stitch design.

interface SilmeOnayiProps {
  photoTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function SilmeOnayi({ photoTitle, onConfirm, onCancel }: SilmeOnayiProps) {
  return (
    <>
      {/* Background (detail screen, dimmed) */}
      <main className="flex min-h-screen">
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
        <div className="ml-64 flex-1 p-12 flex flex-col gap-8 opacity-40 grayscale-[0.5]">
          <header className="flex justify-between items-start">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tighter text-primary">{photoTitle}</h2>
              <p className="text-on-surface-variant mt-2 font-medium">Silme işlemi onay bekliyor</p>
            </div>
          </header>
        </div>
      </main>

      {/* DELETE CONFIRMATION MODAL OVERLAY */}
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-[#0B1326]/80 backdrop-blur-md"></div>
        <div className="relative bg-surface-container-highest max-w-md w-full rounded-xl shadow-2xl shadow-black/40 p-8 border border-outline-variant/10">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-error text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight text-on-surface mb-3">Fotoğrafı Sil</h2>
            <p className="text-on-surface-variant text-base leading-relaxed mb-8">
              <strong className="text-on-surface">"{photoTitle}"</strong> fotoğrafını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz ve tüm koleksiyonlardan kaldırılacaktır.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                className="flex-1 order-2 sm:order-1 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant font-semibold py-4 px-6 rounded-lg transition-colors duration-200 cursor-pointer"
                onClick={onCancel}
              >
                İptal
              </button>
              <button
                className="flex-1 order-1 sm:order-2 bg-error hover:bg-error/90 text-on-error font-bold py-4 px-6 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer"
                onClick={onConfirm}
              >
                Sil
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-6xl">delete_forever</span>
          </div>
        </div>
      </div>
    </>
  );
}
