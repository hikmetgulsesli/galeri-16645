// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Fotoğraf Galerisi PRD
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface FotografGalerisiPrdProps {}

export function FotografGalerisiPrd(props: FotografGalerisiPrdProps) {
  return (
    <>
      # Ürün Gereksinimleri Dokümanı — Fotoğraf Galerisi (galeri-16645)
      
      ## 1. Ürün Özeti
      
      Fotoğraf galerisi uygulaması. Kullanıcılar fotoğraf yükleyebilir, silebilir, kategorize edebilir ve slayt gösterisi (slideshow) ile fotoğrafları izleyebilir. Üç ana ekran: Galeri, Yükle ve Detay.
      
      ## 2. Hedef Kitle
      
      Bireysel kullanıcılar, fotoğrafçılar, küçük işletmeler. Türkçe arayüz.
      
      ## 3. Ekranlar
      
      | Ekran | Amaç | Ana Etkileşimler |
      |-------|------|-----------------|
      | Galeri | Tüm fotoğrafları listeler, kategorilere göre filtreler | Fotoğraf seç, slideshow başlat, kategori seç, ara |
      | Yükle | Yeni fotoğraf ekle, kategori seç, başlık ve açıklama gir | Dosya seç, form doldur, yükle butonu |
      | Detay | Fotoğraf büyüt, bilgi düzenle, sil | Büyüt/küçült, düzenle kaydet, sil onayla |
      
      ## 4. Özellikler
      
      ### 4.1 Fotoğraf Yükleme
      - Desteklenen formatlar: JPG, PNG, WEBP, GIF
      - Maksimum dosya boyutu: 10 MB
      - Her fotoğraf için: başlık (zorunlu, max 100 karakter), açıklama (opsiyonel, max 500 karakter), kategori (zorunlu)
      - Kategori seçimi: dropdown ile mevcut kategorilerden seçim veya yeni kategori oluşturma
      - Yükleme sırasında progress bar gösterilir
      - Başarısız yükleme: "Yükleme başarısız oldu. Lütfen tekrar deneyin." hatası
      - Dosya boyutu aşımı: "Dosya boyutu 10 MB'ı aşamaz."
      - Format hatası: "Yalnızca JPG, PNG, WEBP ve GIF formatları kabul edilir."
      
      ### 4.2 Fotoğraf Silme
      - Silme işlemi onay dialogu gerektirir: "Bu fotoğrafı silmek istediğinizden emin misiniz?"
      - Onay butonu: "Sil", iptal butonu: "İptal"
      - Silinen fotoğraf geri alınamaz
      - Başarılı silme: fotoğraf galeri listesinden anında çıkar, toast mesajı: "Fotoğraf silindi."
      
      ### 4.3 Kategorizasyon
      - Mevcut kategoriler: Genel, Aile, İş, Doğa, Seyahat, Yemek
      - Her fotoğraf bir kategoriye aittir
      - Galeri ekranında kategori dropdown ile filtreleme
      - "Tümü" seçeneği tüm fotoğrafları gösterir
      - Kategoriye göre fotoğraf sayısı galeri başlığında gösterilir
      
      ### 4.4 Slayt Gösterisi (Slideshow)
      - Slayt gösterisi modu: tam ekran, karanlık arka plan
      - Fotoğraflar arasında otomatik geçiş: 3 saniye interval
      - Manuel kontrol: ileri/geri ok butonları
      - İlk fotoğrafta geri butonu pasif, son fotoğrafta ileri butonu pasif
      - Slayt gösterisinden çıkış: ESC tuşu veya kapatma (X) butonu
      - Fotoğraf başlığı slayt gösterisi altında gösterilir
      
      ### 4.5 Arama
      - Galeri ekranında arama çubuğu
      - Başlığa göre anlık filtreleme (debounce: 300ms)
      - Sonuç yok: "Aramanıza uygun fotoğraf bulunamadı."
      
      ### 4.6 Fotoğraf Detayı Düzenleme
      - Detay ekranında başlık ve açıklama düzenlenebilir
      - Kaydet butonu: "Kaydet" — değişiklikleri kaydeder
      - Değişiklik yoksa kaydet butonu pasif
      - Başarılı kaydetme: toast mesajı: "Değişiklikler kaydedildi."
      
      ## 5. Veri Saklama
      
      - Tüm veri tarayıcı localStorage üzerinde saklanır
      - Fotoğraflar Base64 formatında localStorage'da tutulur
      - Kategori listesi ayrı key altında saklanır
      - Uygulama ilk açılışta varsayılan kategorileri oluşturur
      
      ## 6. Görsel Tasarım
      
      - Renk paleti: Nötr gri tonları, vurgu rengi olarak mavi (#3B82F6)
      - Responsive tasarım: mobil ve masaüstü uyumlu
      - Grid layout: 3 sütun (masaüstü), 2 sütun (tablet), 1 sütun (mobil)
      - Hover efekti: fotoğraf kartlarında hafif scale (1.02) ve gölge
      
      ## 7. Teknoloji
      
      - React 18 + Vite
      - Tailwind CSS
      - TypeScript
      - localStorage veri saklama
      - Routing yok (tek sayfa, state ile ekran geçişi)
    </>
  );
}
