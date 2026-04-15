import { useState } from "react";
import { GaleriEkrani } from "./screens/GaleriEkrani";
import { FotografYukle } from "./screens/FotografYukle";
import { FotografDetayi } from "./screens/FotografDetayi";
import { SilmeOnayi } from "./screens/SilmeOnayi";
import { SlaytGosterisi } from "./screens/SlaytGosterisi";
import { usePhotos } from "./hooks/usePhotos";
import type { Screen } from "./lib/types";

function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>("galeri");
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const [photoToDelete, setPhotoToDelete] = useState<string | null>(null);
  const { photos, addPhoto, removePhoto, getPhoto, getPhotoIndex } = usePhotos();

  const navigateTo = (screen: Screen) => {
    setActiveScreen(screen);
    if (screen !== "detay" && screen !== "slayt") {
      setSelectedPhotoId(null);
    }
  };

  const handlePhotoSelect = (photoId: string) => {
    setSelectedPhotoId(photoId);
    setActiveScreen("detay");
  };

  const handleUpload = (photo: Parameters<typeof addPhoto>[0]) => {
    addPhoto(photo);
    setActiveScreen("galeri");
  };

  const handleDeleteClick = (photoId: string) => {
    setPhotoToDelete(photoId);
    setActiveScreen("silme");
  };

  const handleDeleteConfirm = () => {
    if (photoToDelete) {
      removePhoto(photoToDelete);
      setPhotoToDelete(null);
      setSelectedPhotoId(null);
      setActiveScreen("galeri");
    }
  };

  const handleDeleteCancel = () => {
    setPhotoToDelete(null);
    setActiveScreen("galeri");
  };

  const handleSlaytStart = () => {
    if (selectedPhotoId) {
      setActiveScreen("slayt");
    }
  };

  const selectedPhoto = selectedPhotoId ? getPhoto(selectedPhotoId) : null;
  const currentPhotoIndex = selectedPhotoId ? getPhotoIndex(selectedPhotoId) : -1;

  return (
    <div className="min-h-screen bg-background text-on-background">
      {activeScreen === "galeri" && (
        <GaleriEkrani
          photos={photos}
          onPhotoSelect={handlePhotoSelect}
          onUploadClick={() => navigateTo("yukle")}
          onDeleteClick={handleDeleteClick}
        />
      )}
      {activeScreen === "yukle" && (
        <FotografYukle onUpload={handleUpload} onCancel={() => navigateTo("galeri")} />
      )}
      {activeScreen === "detay" && selectedPhoto && (
        <FotografDetayi
          photo={selectedPhoto}
          onBack={() => navigateTo("galeri")}
          onDelete={() => handleDeleteClick(selectedPhoto.id)}
          onSlaytStart={handleSlaytStart}
          onPrev={currentPhotoIndex > 0 ? () => {
            const prev = photos[currentPhotoIndex - 1];
            setSelectedPhotoId(prev.id);
          } : undefined}
          onNext={currentPhotoIndex < photos.length - 1 ? () => {
            const next = photos[currentPhotoIndex + 1];
            setSelectedPhotoId(next.id);
          } : undefined}
        />
      )}
      {activeScreen === "silme" && photoToDelete && (
        <SilmeOnayi
          photoTitle={getPhoto(photoToDelete)?.title || "Bu fotoğraf"}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}
      {activeScreen === "slayt" && selectedPhotoId && (
        <SlaytGosterisi
          photos={photos}
          initialIndex={currentPhotoIndex >= 0 ? currentPhotoIndex : 0}
          onClose={() => navigateTo("galeri")}
        />
      )}
    </div>
  );
}

export default App;
