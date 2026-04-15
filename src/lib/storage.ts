import type { Photo } from "./types";

const STORAGE_KEY = "kurator-photos";

const DEFAULT_PHOTOS: Photo[] = [
  {
    id: "1",
    title: "Ege'de Gün Batımı",
    description: "Bodrum'un eşsiz gün batımı manzarası, yaz akşamlarının en güzel anları",
    category: "Doğa & Manzara",
    tags: ["#Yaz2024", "#Analog"],
    filename: "deniz_koyusu_final.jpg",
    size: 12582912,
    uploadedAt: new Date("2024-08-15"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtoNkcWvauIDfmpMseNLzk75vOnegTocQb78rPR45shHgA398REL8ksKi8HBuTap60nSfWpjPUla6qtfBr8A-AIQTde_4GR3zyxd2FwFgzeHF72J99n1RtIPTvTM2F3TSC7i2fbTRd5AwEZmTj3x",
    location: "Bodrum, Muğla",
  },
  {
    id: "2",
    title: "Sokak Lezzetleri",
    description: "Kapadokya'nın tarihi sokaklarında bir an",
    category: "Sokak Fotoğrafçılığı",
    tags: ["#Kapadokya"],
    filename: "kapi_derece.jpg",
    size: 8388608,
    uploadedAt: new Date("2024-09-20"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4e8q_FOQ58szCB8P9dc2R4rQez1oHhVKc8Vd7goU835Vjf0HrO_jbFYFFxZIp1mzKr1IOPHpb2FRZPVWLWqyszYNj0hHngM9M-sj9N2nEmbps_BT6jQtqxZ-LfkmHhxc98k60iNfPN6wHuOx0ow",
    location: "Kapadokya, Nevşehir",
  },
  {
    id: "3",
    title: "Sisli Dağlar",
    description: "Alp dağlarının sisli sabah manzarası",
    category: "Doğa & Manzara",
    tags: ["#Dağlar", "#Sis"],
    filename: "sisli_daglar.jpg",
    size: 15728640,
    uploadedAt: new Date("2023-10-24"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtoNkcWvauIDfmpMseNLzk75vOnegTocQb78rPR45shHgA398REL8ksKi8HBuTap60nSfWpjPUla6qtfBr8A-AIQTde_4GR3zyxd2FwFgzeHF72J99n1RtIPTvTM2F3TSC7i2fbTRd5AwEZmTj3x_SQibPuU5UG3Wlz91ZsljJQeRfhcI14R5D0UAB77qBLbkshVc7e5KGjEiCtxIRueBEREQZtIRX880a8uirhfpm57Yi-QjNGAt-Fi4OqjGFJuzIoR6eUXy78g4j",
    location: "İsviçre",
  },
  {
    id: "4",
    title: "Zamanın İzleri",
    description: "Yaşlı bir ustasının yüzündeki derin çizgiler",
    category: "Portre",
    tags: ["#Portre", "#İnsan"],
    filename: "zamanin_izleri.jpg",
    size: 10485760,
    uploadedAt: new Date("2023-11-12"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4e8q_FOQ58szCB8P9dc2R4rQez1oHhVKc8Vd7goU835Vjf0HrO_jbFYFFxZIp1mzKr1IOPHpb2FRZPVWLWqyszYNj0hHngM9M-sj9N2nEmbps_BT6jQtqxZ-LfkmHhxc98k60iNfPN6wHuOx0owVJfD83FNKWM_0eyqntb51BmlbFIF8lXHDvYBRbUmWePGenDWVtrJ4m-MMGv_OoQuzfzHoGCBwglvJc6JLk-sfEfSZqOncgQuYX5qM778QrqZKLuWu2pHjheSJC",
    location: "İstanbul",
  },
  {
    id: "5",
    title: "Kızıl Kanyon",
    description: "Altın saatte kanyon manzarası",
    category: "Seyahat",
    tags: ["#Seyahat", "#Kanyon"],
    filename: "kizil_kanyon.jpg",
    size: 18874368,
    uploadedAt: new Date("2023-09-05"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9bZ0U2BBd1rWyNkGzo3mlhcpE_sSMaGWl86mQ00m5OKaW1HxkSA92L26gSDWRQ5cCruuAhScWv3zJAE01Qgk1DKeTVlJ-9FYVFJEFnr34xVlMJPhjexqbbhjYtGbnaql2r1qXP-LTcSPidx6hQn",
    location: "Arizona, ABD",
  },
  {
    id: "6",
    title: "Analojik Bakış",
    description: "Eski kameraların estetik dünyası",
    category: "Ekipman",
    tags: ["#Analog", "#Ekipman"],
    filename: "analojik_bakis.jpg",
    size: 7340032,
    uploadedAt: new Date("2023-12-02"),
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0iXewpK-t0iH7-i1cEsPl3xrQIg2YBQF83pGblUqCKxE_ZMhUxIoLXT4zCA1ZG0VQY9nEheJj_-eR1LdoA4zC03xbmrN2Sz4NdjgqmzQn-RdfVVKNkodNaewMXdJAxx4AHI-1cfFckTkUZvv4mR",
    location: "Atölye",
  },
];

export function loadPhotos(): Photo[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as Photo[];
      return parsed.map((p) => ({ ...p, uploadedAt: new Date(p.uploadedAt) }));
    }
  } catch {
    /* ignore parse errors */
  }
  savePhotos(DEFAULT_PHOTOS);
  return DEFAULT_PHOTOS;
}

export function savePhotos(photos: Photo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(photos));
}
