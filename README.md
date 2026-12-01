# Gülşah Sevil – Kişisel Dijital Portfolyo

Saf HTML + CSS + JS. Framework yok, ücretli servis yok, GitHub Pages'te doğrudan çalışır.

## Nasıl yüklenir?
1. GitHub'da sitenin deposunu (repository) aç.
2. Eski `index.html`, `style.css`, `script.js` gibi dosyaları sil (bu paket her şeyi yenilediği için eskilerin yerine geçer).
3. Bu klasörün **içindekileri** (index.html, css, js, assets, README.md) depoya sürükle-bırak yükle → "Commit changes".
4. Settings → Pages → Branch: `main` / `(root)` seçili olsun. 1-2 dakika sonra site yenilenir.

## Klasör yapısı
- `index.html` → sayfa iskeleti
- `css/style.css`, `css/print.css` → tasarım ve yazdırılabilir CV
- `js/config.js` → **kişisel ayarların** (GitHub, e-posta, ziyaretçi defteri)
- `js/data.js` → **tüm içerik** (kitaplar, şiirler, tiyatro, fotoğraflar, hedefler…)
- `js/app.js` → etkileşimler (elle değiştirmen gerekmez)
- `assets/cv/` → **PDF CV'ni buraya koy**, adı tam olarak: `Gulsah-Sevil-CV.pdf`
- `assets/img/gallery/` → galeri fotoğrafları (büyük), `assets/img/thumbs/` → küçük önizlemeleri (aynı dosya adı)
- `assets/img/theatre/` → tiyatro fotoğrafları. Toz afişini `toz-afis.jpg` adıyla buraya koyarsan afiş de görünür.
- `assets/img/books/` → istersen kitap kapakları (data.js içinde `cover:` alanına yaz)

## Önce bunları doldur (js/config.js)
- `github`: GitHub profil adresin → "İletişim" butonu görünür. Boş bırakırsan buton gizlenir (ölü link olmaz).
- `linkedin`, `instagram`, `email`: istersen doldur; boşsa görünmez. E-postanı herkese açık yazmak istemiyorsan boş bırak.
- `cvPdf`: PDF'i yüklediysen dokunma.

## Ziyaretçi defteri (gerçek çalışması için)
GitHub Pages'te sunucu yoktur; bu yüzden ücretsiz bir servis gerekir. İkisinden biri yeter:
- **Formspree** (kolay): formspree.io'da ücretsiz hesap aç → yeni form → verdiği adresi `config.js` içindeki `guestbook.formspree` alanına yaz. Mesajlar e-postana düşer.
- **Giscus** (mesajlar herkese görünür): giscus.app'ten depon için ayarları al, `guestbook.giscus` alanlarına yaz.
İkisi de boşsa defter "yakında" olarak görünür; sahte gönderim butonu yoktur.

## Yeni içerik eklemek
`js/data.js` içinde ilgili listeye bir satır kopyalayıp değiştirmen yeterli:
- Kitap → `books` · Şiir → `poems` · Oyun → `theatre` · Hedef → `goals` · Fotoğraf → `photos`
- Fotoğraf: dosyayı `gallery/` ve (küçük hâlini) `thumbs/` klasörüne yükle, `photos` listesine `src`, `th`, `cat`, `title` yaz.
- Sertifika: `courses` içinde `cert` alanını `"planned"` → `"earned"` yap (yalnızca gerçekten alınca).

## Notlar
- Harita (Leaflet/OpenStreetMap) internet gerektirir; yüklenmezse yer listesi görünür.
- Şarkı sözü, ses kaydı ve şiir metni yoktur; müzik için yalnızca resmî platform arama bağlantıları vardır.
- Karanlık mod, dil seçimi ve hedef işaretleri tarayıcıda hatırlanır.
