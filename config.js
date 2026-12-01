/* ==========================================================
   config.js  —  SADECE BURAYI DOLDURMAN YETERLİ (kişisel ayarlar)
   Boş bıraktığın alanlar sitede otomatik olarak gizlenir;
   yani "boş/çalışmayan link" asla görünmez.
   ========================================================== */
window.SITE_CONFIG = {
  /* İletişim bağlantıları – tam adres yaz, ör: "https://github.com/kullaniciadin" */
  github: "",
  linkedin: "",
  instagram: "",
  /* E-posta adresin herkese açık olmasın istersen BOŞ bırak (önerilir).
     Doldurursan sitede "E-posta gönder" butonu çıkar. */
  email: "",

  /* PDF özgeçmiş: dosyayı assets/cv/ klasörüne bu adla koy */
  cvPdf: "assets/cv/Gulsah-Sevil-CV.pdf",

  /* ZİYARETÇİ DEFTERİ (GitHub Pages'te sunucu yok, bu yüzden ücretsiz bir servis gerekir)
     Seçenek A) Formspree: https://formspree.io adresinde ücretsiz form aç,
        sana verdiği adresi buraya yaz: "https://formspree.io/f/abcdwxyz"
        → Mesajlar e-postana düşer, e-posta adresin sitede görünmez.
     Seçenek B) Giscus (GitHub Discussions): mesajlar sitede HERKESE görünür.
        https://giscus.app adresindeki sihirbaz 4 değeri verir, aşağıya yaz.
     İkisini birden de doldurabilirsin. İkisi de boşsa defter "yakında" gösterir. */
  guestbook: {
    formspree: "",
    giscus: { repo: "", repoId: "", category: "", categoryId: "" }
  }
};
