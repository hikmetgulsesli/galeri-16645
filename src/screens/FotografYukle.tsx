// Screen: Fotoğraf Yükle — enhanced with dynamic props
// Layout and CSS preserved from Stitch design.

import { useState, type FormEvent } from "react";
import type { Photo } from "../lib/types";

interface FotografYukleProps {
  onUpload: (photo: Omit<Photo, "id" | "uploadedAt">) => void;
  onCancel: () => void;
}

export function FotografYukle({ onUpload, onCancel }: FotografYukleProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [fileName, setFileName] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onUpload({
      title: title.trim(),
      description: description.trim(),
      category: category || "Genel",
      tags,
      filename: fileName || "photo.jpg",
      size: file ? file.size : 0,
      imageUrl: undefined,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setFileName(f.name);
      if (!title) setTitle(f.name.replace(/\.[^/.]+$/, ""));
    }
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) {
      setTags((prev) => [...prev, tag.startsWith("#") ? tag : `#${tag}`]);
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0B1326]/80 backdrop-blur-md shadow-xl shadow-blue-900/5">
        <div className="flex justify-between items-center px-8 py-4 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-12">
            <span className="text-2xl font-bold tracking-tighter text-blue-500 dark:text-blue-400 font-headline">Küratör</span>
            <div className="hidden md:flex gap-8 items-center">
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300 cursor-pointer" onClick={onCancel}>Koleksiyonlar</a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300 cursor-pointer">Yaz Serisi</a>
              <a className="font-manrope text-sm font-medium tracking-tight text-slate-400 hover:text-slate-200 transition-colors duration-300 cursor-pointer">Hakkımızda</a>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="hidden md:flex items-center gap-2 px-6 py-2 rounded-lg bg-primary-container text-on-primary-container font-headline font-bold text-sm hover:scale-95 duration-200 transition-all cursor-pointer" onClick={handleSubmit}>
              <span className="material-symbols-outlined text-[18px]">upload</span>
              Yükle
            </button>
            <div className="flex gap-4">
              <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-blue-400 transition-colors" role="button" aria-label="Bildirimler">notifications</span>
              <span className="material-symbols-outlined text-slate-400 cursor-pointer hover:text-blue-400 transition-colors" role="button" aria-label="Profil">person</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6 max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-headline font-extrabold tracking-tighter mb-4 text-primary">Yeni Sergi Öğesi Ekle</h1>
          <p className="text-on-surface-variant font-body text-lg max-w-2xl mx-auto">Sanatınızı galeriye taşıyın. Yüksek çözünürlüklü görseller ve anlamlı açıklamalar kürasyonumuzun temelidir.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Upload Area */}
          <div className="lg:col-span-7">
            <div className="relative group">
              <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-outline-variant bg-surface-container-low flex flex-col items-center justify-center p-8 transition-all duration-300 group-hover:bg-surface-container group-hover:border-primary/50">
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-4xl text-primary">add_photo_alternate</span>
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-2">Dosya Seç</h3>
                  <p className="text-on-surface-variant font-body mb-8">veya buraya sürükleyip bırakın</p>
                  <div className="flex flex-wrap justify-center gap-4 text-xs font-label uppercase tracking-widest text-outline">
                    <span>JPG</span><span>•</span><span>PNG</span><span>•</span><span>HEIC</span><span>•</span><span>MAX 25MB</span>
                  </div>
                </div>
                <input
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  aria-label="Dosya seç"
                />
              </div>
            </div>
            {/* File info */}
            {fileName && (
              <div className="mt-8 p-6 rounded-xl bg-surface-container-low border border-outline-variant/10">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">image</span>
                    <div>
                      <p className="text-sm font-bold font-headline">{fileName}</p>
                      <p className="text-[11px] text-on-surface-variant font-label">{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : "Hazır"}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-primary font-headline">✓</span>
                </div>
                <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-full rounded-full shadow-[0_0_12px_rgba(173,198,255,0.4)]"></div>
                </div>
              </div>
            )}
          </div>

          {/* Form Area */}
          <div className="lg:col-span-5">
            <div className="bg-surface-container-low rounded-xl p-8 border border-outline-variant/10 shadow-2xl">
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="block text-xs font-label font-bold uppercase tracking-widest text-primary" htmlFor="upload-title">Başlık (Zorunlu)</label>
                  <input
                    className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-outline/50"
                    placeholder="Örn: Ege'de Gün Batımı"
                    type="text"
                    id="upload-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-label font-bold uppercase tracking-widest text-slate-400" htmlFor="upload-desc">Açıklama</label>
                  <textarea
                    className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-outline/50 resize-none"
                    placeholder="Bu kareyi özel kılan hikaye nedir?"
                    rows={4}
                    id="upload-desc"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-label font-bold uppercase tracking-widest text-slate-400" htmlFor="upload-cat">Kategori</label>
                  <div className="relative">
                    <select
                      className="w-full bg-surface-container-highest border-none rounded-lg p-4 text-on-surface focus:ring-2 focus:ring-primary/50 transition-all appearance-none cursor-pointer"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      id="upload-cat"
                    >
                      <option value="">Kategori Seçin</option>
                      <option>Doğa & Manzara</option>
                      <option>Portre</option>
                      <option>Sokak Fotoğrafçılığı</option>
                      <option>Mimari</option>
                      <option>Minimalizm</option>
                      <option>Seyahat</option>
                      <option>Ekipman</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                  </div>
                </div>
                {/* Tags */}
                <div className="pt-2">
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-secondary-container text-on-secondary-container text-[11px] font-bold rounded-full cursor-pointer hover:bg-secondary-container/80 transition-colors"
                        onClick={() => removeTag(tag)}
                      >
                        {tag}
                      </span>
                    ))}
                    <div className="flex items-center gap-1">
                      <input
                        className="px-3 py-1 border border-outline-variant text-[11px] font-bold rounded-full bg-transparent text-on-surface-variant w-24 focus:ring-1 focus:ring-primary/50"
                        placeholder="Etiket"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
                        aria-label="Yeni etiket"
                      />
                      <button
                        type="button"
                        className="px-3 py-1 border border-outline-variant text-[11px] font-bold rounded-full hover:bg-surface-container-highest transition-colors flex items-center gap-1 cursor-pointer"
                        onClick={addTag}
                      >
                        <span className="material-symbols-outlined text-[14px]">add</span> Ekle
                      </button>
                    </div>
                  </div>
                </div>
                {/* Actions */}
                <div className="pt-8 flex flex-col gap-4">
                  <button
                    className="w-full py-4 bg-primary text-on-primary rounded-lg font-headline font-extrabold text-lg shadow-lg shadow-primary/10 hover:translate-y-[-2px] active:scale-98 transition-all duration-300 cursor-pointer"
                    type="submit"
                    disabled={!title.trim()}
                  >
                    Yükle
                  </button>
                  <button
                    className="w-full py-3 text-on-surface-variant font-headline font-bold text-sm hover:text-on-surface transition-colors cursor-pointer"
                    type="button"
                    onClick={onCancel}
                  >
                    Vazgeç
                  </button>
                </div>
              </form>
            </div>
            {/* Tip */}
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
    </>
  );
}
