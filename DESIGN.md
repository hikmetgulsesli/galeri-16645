# Tasarım Sistemi: Editoryal Galeri Deneyimi

Bu tasarım sistemi, standart bir fotoğraf galerisi uygulamasının ötesine geçerek, küratörlü bir sergi hissi uyandırmak için tasarlanmıştır. Geleneksel ızgara yapılarının dışına çıkan, derinlikli katmanlar ve tipografik otorite üzerine kurulu bir "Dijital Küratör" yaklaşımını benimser.

---

## 1. Yaratıcı Kuzey Yıldızı: "Dijital Küratör"
Bu sistemin temel felsefesi, içeriği (fotoğrafları) sadece sergilemek değil, onlara bir "sahne" sunmaktır. Tasarım, katı çizgilerden kaçınarak asimetriyi, geniş beyaz alanları (negatif alan) ve tonal derinliği kullanır. Amaç, kullanıcının bir uygulamada değil, seçkin bir sanat galerisinde geziniyormuş gibi hissetmesini sağlamaktır.

- **İmzalı Asimetri:** Statik ızgaralar yerine, farklı ölçeklerdeki görüntülerin birbiriyle etkileşime girdiği dinamik yerleşimler tercih edilir.
- **Tonal Derinlik:** Klasik çerçeveler yerine, katmanlar arası yumuşak geçişler ve ışık oyunları kullanılır.

---

## 2. Renk Paleti ve Katmanlaşma Kuralları

Sistem, "Zinc/Slate" paletinin derinliğini, dinamik bir mavi aksan (#3B82F6) ile birleştirir.

### Renk Rolleri
- **Birincil (Primary - #ADC6FF):** Etkileşim noktaları ve odak alanları.
- **Yüzey (Surface - #0B1326):** Ana tuval; derin ve sürükleyici bir karanlık mod deneyimi.
- **Vurgu (Tertiary - #FFB786):** Özel koleksiyonlar veya "Öne Çıkanlar" için sıcak bir kontrast.

### "Çizgisiz Tasarım" Kuralı (The No-Line Rule)
Bu tasarım sisteminde 1px genişliğinde düz kenarlıklar (border) yasaktır. Bölümler arasındaki sınırlar sadece arka plan rengi değişimleri (örneğin, `surface` üzerinde `surface-container-low`) ile tanımlanmalıdır.

### Yüzey Hiyerarşisi ve İç İçe Geçme
Derinlik, "fiziksel katmanlar" mantığıyla oluşturulur:
1. **Zemin:** `surface` (#0B1326)
2. **Alt Bölüm:** `surface-container-low` (#131B2E) - Gruplandırılmış içerikler için.
3. **Öne Çıkan Kart:** `surface-container-highest` (#2D3449) - Etkileşime açık öğeler.

### Cam Dokusu (Glassmorphism)
Yüzen panellerde ve navigasyon barlarında `surface` renkleri yarı saydam kullanılmalı ve `backdrop-blur` efekti uygulanmalıdır. Bu, içeriğin arayüzün altından akıp gitmesini sağlayarak "modern ve nefes alan" bir yapı oluşturur.

---

## 3. Tipografi: Otorite ve Netlik

Sistem, Manrope'un geometrik gücü ile Inter'in okunabilirliğini birleştirir.

- **Display & Headline (Manrope):** Büyük ölçekli başlıklar, uygulamanın editoryal sesidir. `display-lg` (3.5rem) kullanımı, fotoğraf serileri arasında dramatik geçişler sağlar.
- **Body & Label (Inter):** Bilgi aktarımı ve kullanıcı arayüzü metinleri için kullanılır. Teknik veriler ve meta veriler için `label-sm` tercih edilir.

**Örnek Uygulama:**
- Başlık: "Anadolu’nun Işığı" (`headline-lg`, Manrope)
- Açıklama: "2023 yaz serisinden özel bir seçki." (`body-md`, Inter)

---

## 4. Elevasyon ve Derinlik (Tonal Layering)

Geleneksel gölgelerin yerini, ışığın doğal dağılımını taklit eden teknikler alır.

- **Katmanlama Prensibi:** `surface-container-lowest` bir kart, `surface-container-low` bir zemin üzerine yerleştirildiğinde doğal bir "yükselme" hissi verir.
- **Ambiyans Gölgeleri:** Eğer bir gölge gerekliyse, çok geniş yayılımlı (blur: 40px+) ve çok düşük opaklıklı (%4-%8) olmalıdır. Gölge rengi saf siyah değil, `on-surface` renginin bir tonu olmalıdır.
- **Hayalet Kenarlık (Ghost Border):** Erişilebilirlik için zorunlu durumlarda, `outline-variant` token'ı %10 opaklıkta kullanılabilir. %100 opak kenarlık kullanımı yasaktır.

---

## 5. Bileşen Stratejisi

### Butonlar (Düğmeler)
- **Birincil:** `primary` ve `primary-container` arasında geçiş yapan yumuşak bir gradyan ile dolgulu. Köşeler `rounded-lg` (1rem).
- **Metin:** "Keşfet", "Paylaş", "Düzenle".

### Kartlar ve Listeler
- **Kural:** Kartlar arasında ayırıcı çizgi (divider) kullanmayın.
- **Yöntem:** Fotoğraflar arasındaki ayrımı `spacing` (boşluk) ölçeği veya çok hafif `surface` ton değişimleri ile sağlayın. Fotoğraf isimleri `title-sm` formatında, fotoğrafın hemen altında sola yaslı olmalıdır.

### Giriş Alanları (Input Fields)
- Arka plan `surface-container-high` olmalı, odaklanıldığında (focus) `primary` renginde ince bir parıltı (glow) yaymalıdır.
- **Etiket:** "Fotoğraf Başlığı", "Konum Seçin".

### Çipler (Chips)
- Kategori filtreleri için (örn: "Doğa", "Portre", "Siyah-Beyaz"). `secondary-container` dolgusu ve `on-secondary-container` metin rengi ile minimum kontrast.

---

## 6. Uygulama Rehberi: Yapılması Gerekenler ve Pitfall'lar

### Yapın (Do’s)
- **Geniş Boşluklar Kullanın:** Fotoğrafların etrafında en az `xl` (1.5rem) boşluk bırakarak nefes almalarını sağlayın.
- **İnce Gradyanlar:** CTAs (Eylem Çağrıları) için tek renk yerine hafif ton geçişleri kullanarak "premium" hissini pekiştirin.
- **Türkçe Karakter Uyumu:** Tipografi seçiminde 'ğ, ü, ş, i, ö, ç' karakterlerinin Manrope ve Inter üzerindeki ağırlık dengesini kontrol edin.

### Yapmayın (Don’ts)
- **Keskin Köşeler:** Asla `none` veya `sm` yuvarlaklık kullanmayın; sistemin yumuşaklığını korumak için `lg` (1rem) standarttır.
- **Gürültülü Gölgeler:** Koyu, belirgin ve dar açılı "drop shadow" efektlerinden kaçının.
- **Karmaşık Izgaralar:** Bir ekranda çok fazla fotoğrafı sıkıştırmayın. Az ama öz (Curated) bir dizilim tercih edin.

---

**Son Not:** Bu sistem, fotoğrafın kendisini bir arayüz öğesi olarak kabul eder. UI öğeleri, fotoğrafın önüne geçmek yerine onu çevreleyen, sessiz ama güçlü bir çerçeve görevi görmelidir. Metinlerdeki "Koleksiyonu İncele" veya "Detayları Gör" gibi ifadelerle kullanıcıyı nazikçe yönlendirin.