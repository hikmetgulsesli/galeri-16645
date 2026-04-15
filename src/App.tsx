import { useState } from "react";
import "./style.css";
import { FotografYukle } from "./screens/FotografYukle";
import { GaleriEkrani } from "./screens/GaleriEkrani";
import { FotografDetayi } from "./screens/FotografDetayi";
import { SilmeOnayi } from "./screens/SilmeOnayi";
import { SlaytGosterisi } from "./screens/SlaytGosterisi";

type Screen = "galeri" | "yukle" | "detay" | "silme" | "slayt";

export interface Photo {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  filename: string;
  size: number;
  uploadedAt: Date;
}

function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>("galeri");
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: "1",
      title: "Ege'de Gün Batımı",
      description: "Bodrum'un eşsiz gün batımı manzarası, yaz akşamlarının en güzel anları",
      category: "Doğa & Manzara",
      tags: ["#Yaz2024", "#Analog"],
      filename: "deniz_koyusu_final.jpg",
      size: 12582912,
      uploadedAt: new Date("2024-08-15"),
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
    },
  ]);
  const [photoToDelete, setPhotoToDelete] = useState<string | null>(null);

  const navigateTo = (screen: Screen) => {
    setActiveScreen(screen);
    if (screen !== "detay") setSelectedPhotoId(null);
  };

  const handlePhotoSelect = (photoId: string) => {
    setSelectedPhotoId(photoId);
    setActiveScreen("detay");
  };

  const handleUpload = (photo: Omit<Photo, "id" | "uploadedAt">) => {
    const newPhoto: Photo = {
      ...photo,
      id: Date.now().toString(),
      uploadedAt: new Date(),
    };
    setPhotos((prev) => [...prev, newPhoto]);
    setActiveScreen("galeri");
  };

  const handleDeleteConfirm = (photoId: string) => {
    setPhotoToDelete(photoId);
    setActiveScreen("silme");
  };

  const handleDeletePhoto = () => {
    if (photoToDelete) {
      setPhotos((prev) => prev.filter((p) => p.id !== photoToDelete));
      setPhotoToDelete(null);
      setActiveScreen("galeri");
    }
  };

  const handleSlaytStart = () => {
    if (selectedPhotoId) {
      setActiveScreen("slayt");
    }
  };

  const selectedPhoto = photos.find((p) => p.id === selectedPhotoId) ?? null;
  const currentPhotoIndex = photos.findIndex((p) => p.id === selectedPhotoId);

  return (
    <div className="min-h-screen bg-background text-on-background">
      {activeScreen === "galeri" && (
        <GaleriEkrani
          photos={photos}
          onPhotoSelect={handlePhotoSelect}
          onUploadClick={() => navigateTo("yukle")}
          onDeleteClick={handleDeleteConfirm}
        />
      )}
      {activeScreen === "yukle" && (
        <FotografYukle onUpload={handleUpload} />
      )}
      {activeScreen === "detay" && selectedPhoto && (
        <FotografDetayi
          photo={selectedPhoto}
          onBack={() => setActiveScreen("galeri")}
          onSlayt={handleSlaytStart}
          onDelete={() => handleDeleteConfirm(selectedPhoto.id)}
        />
      )}
      {activeScreen === "silme" && (
        <SilmeOnayi
          photoTitle={photos.find((p) => p.id === photoToDelete)?.title ?? ""}
          onConfirm={handleDeletePhoto}
          onCancel={() => setActiveScreen("galeri")}
        />
      )}
      {activeScreen === "slayt" && selectedPhoto && (
        <SlaytGosterisi
          photos={photos}
          initialIndex={currentPhotoIndex >= 0 ? currentPhotoIndex : 0}
          onClose={() => setActiveScreen("detay")}
        />
      )}
    </div>
  );
}

export default App;