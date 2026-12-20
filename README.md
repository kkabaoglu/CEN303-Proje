# Deneyim Log — Kişisel Ürün İnceleme Sitesi

* **Canlı Site:** [https://kkabaoglu.github.io/CEN303-Proje/](https://kkabaoglu.github.io/CEN303-Proje/)
* **GitHub Deposu:** [https://github.com/kkabaoglu/CEN303-Proje](https://github.com/kkabaoglu/CEN303-Proje)

---

## 1. Projenin Amacı

**Deneyim Log**, masamdaki teknoloji ürünlerinden günlük hayatta kullandığım ekipmanlara kadar deneyimlediğim ürünleri puanlayıp artı ve eksileriyle paylaştığım kişisel bir ürün inceleme sitesidir.

---

## 2. Sayfalar

1. **[index.html](index.html) (Ana Sayfa):**
   * Sitenin amacını, puanlama ölçütlerini ve inceleme yapısını tanıtır.
   * `data.json` içinden `"featured": true` olarak işaretlenen öne çıkan ürünleri dinamik kartlar halinde listeler.
   * Soldan açılıp kapanan `<aside>` paneli ile sayfa içi bölümlere atlama sağlar.
2. **[incelemeler.html](incelemeler.html) (İncelemeler):**
   * `data.json` dosyasındaki tüm ürünleri listeler.
   * `<aside>` panelinde JSON verisindeki kategorilerden otomatik oluşturulan filtre butonları (Hepsi, ürün kategorileri ve Kaydettiklerim) yer alır.
   * Arama kutusu ve özel açılır sıralama menüsü (puan, tarih ve fiyata göre) ile anlık filtreleme ve sıralama yapılabilir.
   * Kartlara tıklanınca açılan pencerede ürünün büyük fotoğrafı, fiyatı, inceleme tarihi, artıları, eksileri ve kişisel inceleme notu görüntülenir.
3. **[iletisim.html](iletisim.html) (İletişim):**
   * Ad, e-posta, konu ve mesaj alanlarından oluşan bir iletişim formu içerir.
   * Gönderilen mesajlar `localStorage` üzerinde saklanır ve `<aside>` panelindeki **Gönderilen Mesajlar** listesinde görünür.

---

## 3. Klasör Yapısı

```text
CEN303-Proje/
├── css/
│   └── style.css
├── img/
│   ├── logo/
│   │   ├── favicon.png
│   │   ├── logo-dark.png
│   │   └── logo.png
│   ├── ss/
│   │   ├── masaustu-anasayfa.png
│   │   ├── masaustu-iletisim.png
│   │   ├── masaustu-incelemeler.png
│   │   ├── mobil-anasayfa.jpeg
│   │   ├── mobil-iletisim.jpeg
│   │   └── mobil-incelemeler.jpeg
│   └── urunler/
│       ├── boschprecision42.jpeg
│       ├── cx80s.jpeg
│       ├── lenovogamingbackpack.jpeg
│       ├── razerdeathadder.jpeg
│       ├── steelseriesrival3.jpeg
│       ├── ugreensatausb.jpeg
│       └── xboxcontroller.jpeg
├── js/
│   ├── app.js
│   └── theme-init.js
├── data.json
├── iletisim.html
├── incelemeler.html
├── index.html
└── README.md
```

---

## 4. Veri Kaynağı (`data.json`)

Projede harici API anahtarı gerektiren bir servis yerine yerel [data.json](data.json) dosyası kullanılmıştır. Her ürün kaydında `id`, `title`, `category`, `rating`, `price`, `date`, `image`, `summary`, `pros`, `cons`, `featured` ve `reviewNote` alanları bulunur. Bu bilgiler çekilerek inceleme kartlarında sunulur.

---

## 5. Teknik Gereksinimlerin Dosya ve Satır Eşleşmeleri

### HTML
* **3 Ayrı Sayfa ve Ortak Gezinme Menüsü:**
  * `index.html`: 39–49. satırlar
  * `incelemeler.html`: 40–50. satırlar
  * `iletisim.html`: 40–50. satırlar
* **Anlamsal Etiketler (`header`, `nav`, `main`, `aside`, `section`, `article`, `footer`):**
  * `index.html`: 19, 39, 50, 52, 61, 102. satırlar
  * `incelemeler.html`: 19, 40, 52, 54, 59, 95. satırlar
  * `iletisim.html`: 19, 40, 52, 54, 59, 98. satırlar
  * Dinamik `<article>` kartları: `js/app.js` (131 ve 380. satırlar)
* **Viewport Meta Etiketi ve Google Fonts (`Plus Jakarta Sans`):**
  * `index.html`, `incelemeler.html`, `iletisim.html`: 6 ve 9–11. satırlar
* **Doğrulama Nitelikli Form (`required`, `type="email"`, `minlength`):**
  * `iletisim.html`: 65–94. satırlar
* **Görsellerde Anlamlı `alt` Metni:**
  * Logolar (`index.html`, `incelemeler.html`, `iletisim.html`): 21–22. satırlar
  * Dinamik ürün ve modal görselleri (`js/app.js`): 88 ve 137. satırlar

### CSS (`css/style.css`)
* **Tek Harici Stil Dosyası:** `css/style.css` (tüm HTML sayfalarında bağlı)
* **CSS Değişkenleri (`:root` ve Karanlık Mod):** 1–64. satırlar
* **CSS Grid Kullanımı:**
  * `.iskelet` (`grid-template-areas`): 114–124. satırlar
  * `.main` (yan panel + içerik alanı): 228–238. satırlar
  * `.card-grid` (ürün kartları): 368–373. satırlar
  * `.modal-lists` (modal artı/eksi listeleri): 726–730. satırlar
* **Flexbox Kullanımı:**
  * Header ve Menü: `.logo` (75), `.header` (127), `.nav` (138), `.nav-controls` (149), `.nav-links` (155, 781), `.icon-btn` (195)
  * Yan Panel ve İçerik: `.aside-list` (290), `.section` (314), `.content-box` (321), `.info-list` (341)
  * Kartlar, Arama ve Sıralama: `.card` (380), `.card-actions` (411), `.toolbar` (447), `.toolbar-controls` (455), `.sort-btn` (493), `.sort-menu.is-open` (525), `.filter-group` (559)
  * Form ve Mesajlar: `.contact-form` (596), `.form-group` (604), `.suggestions-list` (654), `.suggestion-item` (666)
  * Modal: `.modal.is-open` (686), `.modal-content` (698), `.modal-header` (704), `.pros-list`/`.cons-list` (740), `.modal-note-box` (750)
* **En Az 2 Kırılma Noktalı Medya Sorgusu:**
  * Tablet (`768px` ve üzeri): 769. satır
  * Masaüstü (`1024px` ve üzeri): 805. satır
* **Mobilde Açılıp Kapanan Menü:** `.nav-links` ve `.nav-links.is-open` (154–171. satırlar)
* **Geçiş (`transition`) Kuralları:**
  * `body` (111), `.nav-links` (163), `.nav-link` (179), `.icon-btn` (205), `.aside` (263), `.aside-list a` (301), `.section` (317), `.btn` (359), `.card` (385), `.btn-secondary` (425), `.search-input`/`.sort-btn` (471), `.sort-option` (542), `.filter-btn` (574)
* **`:hover` Durumları:**
  * `.nav-link` (182), `.icon-btn` (222), `.aside-list a` (304), `.btn` (362), `.card` (388), `.btn-secondary` (428), `.sort-btn` (501), `.sort-option` (545), `.filter-btn` (577)
* **`:focus` / `:focus-visible` Durumları:**
  * `.nav-link` (183), `.icon-btn` (223), `.aside-list a` (305), `.btn` (363), `.card` (389), `.btn-secondary` (429), `.search-input` (483), `.sort-btn` (484), `.sort-option` (546), `.filter-btn` (578), `.form-group input` (631), `.form-group textarea` (632)

### JavaScript (`js/app.js` ve `js/theme-init.js`)
* **Harici JS Dosyaları:** `js/app.js` (`defer` ile HTML sonuna bağlı) ve `js/theme-init.js` 
* **`addEventListener` Olay Dinleyicileri (Toplam 17 adet):**
  * `DOMContentLoaded`: 1. satır (sayfa yüklenince başlatma)
  * `click` — Menü ve Tema (`menuToggle`: 17, `themeToggle`: 24, `asideToggle`: 46, `asideBackdrop`: 50)
  * `click` — Modal (`modalClose`: 116, `modal` dış alan: 117)
  * `click` — Kartlar (`saveBtn`: 160, `card`: 167)
  * `click` — Filtre ve Sıralama (`sortToggle`: 309, `sortMenu`: 314, `document` dış alan: 329, `categoryFilters`: 338)
  * `keydown` (`Esc` ile modal kapatma: 122, `Tab`/`Enter` ile kart açma: 168)
  * `input` (`searchInput` canlı arama: 305)
  * `submit` (`contactForm` gönderimi: 401)
* **`createElement` ile Dinamik Öğe Oluşturma:**
  * `openReviewModal` (artı/eksi listeleri): 94, 101. satırlar
  * `createReviewCard` (ürün kartları): 131–152. satırlar
  * `renderCategoryButtons` (kategori butonları): 281. satır
  * `renderSuggestions` (iletişim mesajları): 372–390. satırlar
* **Arama, Sıralama ve Filtreleme:** `loadAllReviews` fonksiyonu (217–349. satırlar)
* **`classList` ile Görünüm Değiştirme:**
  * `dark-mode` (tema): 8–9. satırlar
  * `is-open` (menü, aside, modal, sıralama): 18, 39, 112, 310. satırlar
  * `aside-open` (masaüstü içerik kaydırma): 42. satır
  * `is-saved` (kaydet butonu): 157. satır
  * `active` (seçili sıralama ve kategori): 319–321, 343–345. satırlar
  * `input-error` (hatalı form alanları): 429–451. satırlar
* **`fetch` ve `async/await` + Yükleniyor/Hata Durumları:**
  * `loadFeaturedReviews` (ana sayfa): 185–203. satırlar
  * `loadAllReviews` (incelemeler): 290–302. satırlar
* **`localStorage` Kullanımı:**
  * Tema tercihi (`"theme"`): 12, 27. satırlar
  * Kaydedilen ürünler (`"favorites"`): 56, 68. satırlar
  * İletişim mesajları (`"messages"`): 360, 466. satırlar
* **Form Doğrulama (`preventDefault` + Alan Bazlı Hata + Geri Bildirim):** `contactForm` submit olayı (401–471. satırlar)
* **Güvenli Kodlama (`textContent` kullanımı, `innerHTML` yok):**
  * Modal alanları: 86–108. satırlar
  * Kart metinleri: 140–156. satırlar
  * Durum/filtre mesajları: 188–201, 260–300. satırlar
  * Gönderilen mesajlar: 374–391. satırlar
  * Form hata ve onay mesajları: 417–468. satırlar

---

## 6. Ekran Görüntüleri

### Masaüstü Görünümleri
**Ana Sayfa:**
![Masaüstü Ana Sayfa](img/ss/masaustu-anasayfa.png)

**İncelemeler:**
![Masaüstü İncelemeler](img/ss/masaustu-incelemeler.png)

**İletişim:**
![Masaüstü İletişim](img/ss/masaustu-iletisim.png)

### Mobil Görünümleri

| Ana Sayfa | İncelemeler | İletişim |
| :---: | :---: | :---: |
| <img src="img/ss/mobil-anasayfa.jpeg" alt="Mobil Ana Sayfa" width="240"> | <img src="img/ss/mobil-incelemeler.jpeg" alt="Mobil İncelemeler" width="240"> | <img src="img/ss/mobil-iletisim.jpeg" alt="Mobil İletişim" width="240"> |

---

## 7. Yapay Zekâ Kullanım Beyanı

Bu projenin geliştirme sürecinde Gemini Hydrogen yapay zeka aracından yararlandım. Yapay zekâ araçlarının nerede, nasıl kullanıldığı ve geliştirme sürecim hakkında bilgileri aşağıda belirttim.

* **HTML:** Sayfanın erken aşamadaki iskeleti ve anlamsal etiketleri içeren kodları ben yaptım. Bunların üzerine aside, modal yapısının eklenmesi, inline SVG tema ikonları eklenmesi ve niteliklerin düzenlenmesi yapay zeka ile yapıldı.
* **CSS:** Yaptığım başlangıç `.iskelet` Grid ve Flexbox yapısının üzerine; `:root` aydınlık/karanlık tema renk değişkenleri, mobil menü, kayan yan panel (`aside`), kart hover efektleri, açılır sıralama menüsü ve genel olarak animasyonların stillendirilmesi yapay zeka ile yapıldı.
* **JavaScript:** `fetch` + `async/await` ile `data.json` verisinin çekilmesi, `createElement` ve `textContent` ile dinamik kart/kategori/modal üretimi, arama–filtreleme–sıralama mantığı, `localStorage` yönetimi (`theme`, `favorites`, `messages`), iletişim formu doğrulaması (`preventDefault`) kısımları yapay zeka ile yapıldı.
* **Data.Json:** Json değişkenlerinin ve içeriklerin bir kısmının düzenlenmesi yapay zeka ile yapıldı. 
* **Görseller ve Dokümantasyon:** Çark logosunun (`img/logo/logo.png`, `img/logo/logo-dark.png`) ve şeffaf sekme ikonunun (`img/logo/favicon.png`) üretilmesi, ürün fotoğraflarının yönlerinin düzeltilip web boyutuna sıkıştırılması, `README.md` dosyasında, satır eşleşmelerinin hazırlanmasında ve klasör yapısının gösterilmesinde yararlanıldı.

* **Genel Süreç:**Yapay zekayla oluşturduğum kodları inceledim, gerektiğinde düzenledim ve tarayıcıda test ettikten sonra projeye entegre ettim. Yapay zekayı kullandığım kısımlarda websitesine özellik ekleye ekleye aşamalı şekilde anlamaya çalışarak ilerledim. 

**Kendim Yaptıklarım:** Proje konusunun belirlenmesi, başlangıç anlamsal HTML iskeleti, genel CSS Grid yapısının kurulması ve flexbox kullanımı, görsel tasarım, renk, düzen, site fonksiyonlarının kararlarının yönlendirilmesi, websitesindeki hataların bulunması, incelenen ürünlerin seçilmesi, ürün fotoğraflarının çekilmesi ve kullanım deneyimlerine dayalı inceleme metinlerinin (fiyat, artılar, eksiler, notlar) yazılması benim tarafımdan yapıldı.
