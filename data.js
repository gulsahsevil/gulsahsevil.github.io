/* ==========================================================
   data.js  —  SİTENİN TÜM İÇERİĞİ BURADA
   Yeni kitap / fotoğraf / oyun / hedef eklemek için ilgili listeye
   bir satır (nesne) kopyalayıp yapıştırman yeterli.
   Çift dilli alanlar { tr:"...", en:"..." } biçimindedir.
   ========================================================== */
window.SITE = {

/* ---------- 1) ARAYÜZ METİNLERİ ---------- */
i18n: {
tr: {
  menu:"Menü", search:"Ara", theme:"Tema", skip:"İçeriğe geç",
  hero_tag:"Öğrenmeye, keşfetmeye, okumaya ve insanı anlamaya meraklı bir sosyal hizmet öğrencisi.",
  hero_cta1:"Keşfe başla", hero_cta2:"Özgeçmişim", hero_surprise:"Sürpriz!",
  stat_class:"sınıf · Sosyal Hizmet", stat_books:"sevilen eser", stat_places:"rota durağı", stat_goals:"hedef",
  menu_title:"Tüm bölümler", menu_sub:"Bir kapı seç, içeri gir.",
  s_about:"Hakkımda", s_about_sub:"Bir özgeçmişten daha fazlası.",
  s_academic:"Akademik Hayatım", s_academic_sub:"İnsana dokunan bir meslek yolunda.",
  s_learning:"Eğitimlerim & Gelişimim", s_learning_sub:"Öğrenmek bitmeyen bir yolculuk.",
  s_literature:"Edebiyat Dünyam", s_literature_sub:"Rus klasikleriyle dolu bir kitaplık.",
  s_poetry:"Şiirin İzinde", s_poetry_sub:"Dizeler değil, bıraktıkları iz.",
  s_music:"Müzik Dünyam", s_music_sub:"Barış Manço: Dünyalı bir gezgin.",
  s_theatre:"Tiyatro & Sahne", s_theatre_sub:"Perde açılır, dünya değişir.",
  s_photos:"Fotoğraf Galerim", s_photos_sub:"Kendi gözümden, kendi karelerim.",
  s_route:"Kültür & Keşif Rotam", s_route_sub:"Haritada gezdiğim yerler.",
  s_besiktas:"Beşiktaş Köşem", s_besiktas_sub:"Siyah-beyaz bir gönül meselesi.",
  s_karabuk:"Memleketim: Karabük", s_karabuk_sub:"Safranbolu'nun kokusu, demirin sesi.",
  s_guitar:"Gitar & Hobilerim", s_guitar_sub:"Teller, kareler, sayfalar.",
  s_goals:"Gelecek Hedeflerim", s_goals_sub:"Yoldayım; tıkla, durumu değiştir.",
  s_quote:"Günün Sözü", s_quote_sub:"Her gün yeni bir düşünce.",
  s_games:"Oyun Zamanı", s_games_sub:"Beni ne kadar tanıyorsun?",
  s_favorites:"Favorilerim", s_favorites_sub:"Kalbimde yer edenler.",
  s_cv:"Özgeçmişim", s_cv_sub:"Görüntüle, indir ya da yazdır.",
  s_guestbook:"Ziyaretçi Defteri", s_guestbook_sub:"Bir iz bırak.",
  s_contact:"İletişim", s_contact_sub:"Merhaba demenin en kolay yolu.",
  all:"Tümü", close:"Kapat", prev:"Önceki", next:"Sonraki", top:"Yukarı çık",
  status_read:"Okudum", status_want:"Okumak istiyorum", status_label:"Durum",
  status_ongoing:"Devam ediyor", status_planned:"Planlanıyor", status_done:"Tamamlandı", status_todo:"Planlandı", status_progress:"Devam ediyor",
  cert_label:"Sertifika", cert_none:"Sertifika yok", cert_planned:"Planlanıyor (henüz alınmadı)", cert_done:"Alındı",
  my_comment:"Yorumum", comment_empty:"Yorumum yakında eklenecek…", author:"Yazar", year:"Yıl",
  search_ph:"Kitap, şiir, söz, yer ara…", search_none:"Sonuç bulunamadı.", search_hint:"Kısayol: / tuşu",
  books_empty:"Bu kategoride henüz kitap yok. Yakında!",
  theatre_add:"Yeni oyun eklemek için js/data.js içindeki 'theatre' listesine bir satır ekle.",
  theatre_venue:"Salon", theatre_date:"Tarih", theatre_cast:"Oyuncu", theatre_empty:"Eklenecek",
  photo_soon:"Fotoğraf eklenecek", photo_note:"Fotoğrafları assets/img/gallery/ klasörüne koyup data.js'e ekle.",
  route_visited:"Ziyaret edildi", route_empty:"Bu kategoride henüz durak yok.",
  map_fail:"Harita yüklenemedi (internet bağlantısı gerekli). Liste aşağıda.",
  bjk_founded:"Kuruluş", bjk_colors:"Renkler", bjk_mascot:"Sembol", bjk_colors_v:"Siyah & Beyaz", bjk_mascot_v:"Kartal 🦅",
  bjk_players:"Sevdiğim futbolcular", bjk_matches:"Unutamadığım maçlar", bjk_thoughts:"Düşüncelerim", bjk_empty:"Yakında eklenecek…",
  bjk_chant:"Tıkla, Kartal'ı uçur!",
  guitar_play:"Bir akor seç, tellere tıkla!", guitar_strum:"Çal", guitar_sound:"Ses için bir akora ya da tele tıkla.",
  hobbies:"Hobilerim",
  goals_done:"tamamlandı", goals_of:"hedef",
  quote_new:"Yeni söz", quote_copy:"Kopyala", quote_copied:"Kopyalandı!", quote_source:"Kaynak", quote_note:"Serbest çeviridir.",
  quiz_title:"Mini Bilgi Yarışması", quiz_start:"Başla", quiz_next:"Sonraki soru", quiz_finish:"Sonucu gör", quiz_again:"Tekrar oyna",
  quiz_q:"Soru", quiz_score:"Puanın", quiz_right:"Doğru!", quiz_wrong:"Olmadı; doğrusu:",
  persona_title:"Hangi dünya sana yakın?", persona_start:"Testi başlat", persona_again:"Testi tekrarla", persona_res:"Senin dünyan",
  fav_books:"Kitaplar", fav_music:"Müzik", fav_places:"Mekânlar", fav_poems:"Şiirler",
  cv_view:"Görüntüle", cv_download:"PDF'yi indir", cv_print:"Yazdır", cv_missing:"PDF özgeçmiş henüz yüklenmedi. Aşağıdaki yazdırılabilir sürümü kullanabilirsin.",
  cv_edu:"Eğitim", cv_courses:"Kurslar", cv_interests:"İlgi alanları", cv_langs:"Diller", cv_about:"Profil",
  gb_name:"Adın", gb_msg:"Mesajın", gb_send:"Gönder", gb_sent:"Teşekkürler! Mesajın iletildi 💌", gb_err:"Gönderilemedi, lütfen tekrar dene.",
  gb_soon:"Ziyaretçi defteri çok yakında açılacak.", gb_hint:"Mesajın yalnızca bana ulaşır.", gb_public:"Herkese açık yorumlar:",
  contact_none:"İletişim bağlantıları yakında eklenecek.", contact_github:"GitHub", contact_mail:"E-posta gönder", contact_insta:"Instagram", contact_linkedin:"LinkedIn",
  gal_count:"kare", gal_open:"Büyüt", lb_of:"/", lb_close:"Kapat (Esc)", all_photos:"Tüm kareler",
  mem_title:"Hafıza Oyunu", mem_sub:"Aynı kareleri eşleştir!", mem_moves:"hamle", mem_win:"Harikasın! Tüm çiftleri buldun 🎉", mem_new:"Yeni oyun",
  sec_photos:"Bu bölümden kareler", hero_quote_by:"—", hero_scroll:"Aşağı kaydır",
  lucky_title:"Şans Kutusu", lucky_btn:"Bana bir şey öner!", lucky_go:"Git",
  eagle_count:"Kartal uçuşu", visits:"Kare galerisi", ext:"Dış bağlantı", theme_light:"Aydınlık", theme_dark:"Karanlık",
  fav_add:"Favorilere ekle", fav_rem:"Favorilerden çıkar", fav_empty:"Henüz favorin yok. Kartlardaki ♥ simgesine tıkla!", fav_hint:"Favorilerin bu cihazda saklanır.",
  gb_name_ph:"Adın ya da takma adın", gb_msg_ph:"Bir şeyler yaz…", gb_note:"Bu form Formspree ile çalışır; mesajlar yalnızca site sahibine ulaşır.",
  play_note:"Bu bölümdeki oyunlar tarayıcında çalışır; hiçbir veri gönderilmez.",
  footer:"Merakla ve özenle yapıldı.", confetti:"Konfeti!"
},
en: {
  menu:"Menu", search:"Search", theme:"Theme", skip:"Skip to content",
  hero_tag:"A social work student curious about learning, exploring, reading and understanding people.",
  hero_cta1:"Start exploring", hero_cta2:"My CV", hero_surprise:"Surprise!",
  stat_class:"year · Social Work", stat_books:"favourite works", stat_places:"route stops", stat_goals:"goals",
  menu_title:"All sections", menu_sub:"Pick a door and step in.",
  s_about:"About Me", s_about_sub:"More than a résumé.",
  s_academic:"My Academic Life", s_academic_sub:"On a path that touches people.",
  s_learning:"Courses & Growth", s_learning_sub:"Learning is a never-ending journey.",
  s_literature:"My Literary World", s_literature_sub:"A bookshelf full of Russian classics.",
  s_poetry:"In the Footsteps of Poetry", s_poetry_sub:"Not the lines, but the mark they leave.",
  s_music:"My Music World", s_music_sub:"Barış Manço: a citizen of the world.",
  s_theatre:"Theatre & Stage", s_theatre_sub:"The curtain rises, the world changes.",
  s_photos:"My Photo Gallery", s_photos_sub:"Through my own eyes, my own frames.",
  s_route:"Culture & Discovery Route", s_route_sub:"Places I've explored, on the map.",
  s_besiktas:"My Beşiktaş Corner", s_besiktas_sub:"A black-and-white matter of the heart.",
  s_karabuk:"My Hometown: Karabük", s_karabuk_sub:"The scent of Safranbolu, the sound of iron.",
  s_guitar:"Guitar & Hobbies", s_guitar_sub:"Strings, frames, pages.",
  s_goals:"My Future Goals", s_goals_sub:"On my way; tap to change a status.",
  s_quote:"Quote of the Day", s_quote_sub:"A new thought every day.",
  s_games:"Game Time", s_games_sub:"How well do you know me?",
  s_favorites:"My Favourites", s_favorites_sub:"The things that found a place in my heart.",
  s_cv:"My CV", s_cv_sub:"View, download or print.",
  s_guestbook:"Guestbook", s_guestbook_sub:"Leave a mark.",
  s_contact:"Contact", s_contact_sub:"The easiest way to say hello.",
  all:"All", close:"Close", prev:"Previous", next:"Next", top:"Back to top",
  status_read:"Read", status_want:"Want to read", status_label:"Status",
  status_ongoing:"In progress", status_planned:"Planned", status_done:"Completed", status_todo:"Planned", status_progress:"In progress",
  cert_label:"Certificate", cert_none:"No certificate", cert_planned:"Planned (not received yet)", cert_done:"Received",
  my_comment:"My thoughts", comment_empty:"My thoughts will be added soon…", author:"Author", year:"Year",
  search_ph:"Search books, poems, quotes, places…", search_none:"No results.", search_hint:"Shortcut: press /",
  books_empty:"No books in this category yet. Soon!",
  theatre_add:"To add a play, add a row to the 'theatre' list in js/data.js.",
  theatre_venue:"Venue", theatre_date:"Date", theatre_cast:"Cast", theatre_empty:"To be added",
  photo_soon:"Photo coming soon", photo_note:"Put photos in assets/img/gallery/ and list them in data.js.",
  route_visited:"Visited", route_empty:"No stops in this category yet.",
  map_fail:"The map could not load (internet connection needed). The list is below.",
  bjk_founded:"Founded", bjk_colors:"Colours", bjk_mascot:"Symbol", bjk_colors_v:"Black & White", bjk_mascot_v:"The Eagle 🦅",
  bjk_players:"Players I love", bjk_matches:"Matches I can't forget", bjk_thoughts:"My thoughts", bjk_empty:"Coming soon…",
  bjk_chant:"Tap to make the Eagle fly!",
  guitar_play:"Pick a chord, then tap the strings!", guitar_strum:"Strum", guitar_sound:"Tap a chord or a string to hear it.",
  hobbies:"My hobbies",
  goals_done:"completed", goals_of:"goals",
  quote_new:"New quote", quote_copy:"Copy", quote_copied:"Copied!", quote_source:"Source", quote_note:"Free translation.",
  quiz_title:"Mini Quiz", quiz_start:"Start", quiz_next:"Next question", quiz_finish:"See result", quiz_again:"Play again",
  quiz_q:"Question", quiz_score:"Your score", quiz_right:"Correct!", quiz_wrong:"Not quite; the answer is:",
  persona_title:"Which world suits you?", persona_start:"Start the test", persona_again:"Retake the test", persona_res:"Your world",
  fav_books:"Books", fav_music:"Music", fav_places:"Places", fav_poems:"Poems",
  cv_view:"View", cv_download:"Download PDF", cv_print:"Print", cv_missing:"The PDF CV hasn't been uploaded yet. You can use the printable version below.",
  cv_edu:"Education", cv_courses:"Courses", cv_interests:"Interests", cv_langs:"Languages", cv_about:"Profile",
  gb_name:"Your name", gb_msg:"Your message", gb_send:"Send", gb_sent:"Thank you! Your message was sent 💌", gb_err:"Could not send, please try again.",
  gb_soon:"The guestbook will open very soon.", gb_hint:"Your message reaches only me.", gb_public:"Public comments:",
  contact_none:"Contact links will be added soon.", contact_github:"GitHub", contact_mail:"Send an email", contact_insta:"Instagram", contact_linkedin:"LinkedIn",
  gal_count:"frames", gal_open:"Enlarge", lb_of:"/", lb_close:"Close (Esc)", all_photos:"All frames",
  mem_title:"Memory Game", mem_sub:"Match the identical frames!", mem_moves:"moves", mem_win:"Wonderful! You found every pair 🎉", mem_new:"New game",
  sec_photos:"Frames from this section", hero_quote_by:"—", hero_scroll:"Scroll down",
  lucky_title:"Lucky Box", lucky_btn:"Suggest me something!", lucky_go:"Go",
  eagle_count:"Eagle flights", visits:"Frame gallery", ext:"External link", theme_light:"Light", theme_dark:"Dark",
  fav_add:"Add to favourites", fav_rem:"Remove from favourites", fav_empty:"No favourites yet. Tap the ♥ on any card!", fav_hint:"Your favourites are kept on this device.",
  gb_name_ph:"Your name or nickname", gb_msg_ph:"Write something…", gb_note:"This form runs on Formspree; messages reach only the site owner.",
  play_note:"The games here run in your browser; no data is sent anywhere.",
  footer:"Made with curiosity and care.", confetti:"Confetti!"
}},

words: {
  tr: ["📚 okur","🎭 tiyatro seyircisi","📷 kare avcısı","🎸 amatör gitarist","🗺️ kültür gezgini","🤝 gelecekte sosyal hizmet uzmanı adayı"],
  en: ["📚 a reader","🎭 a theatre-goer","📷 a frame hunter","🎸 an amateur guitarist","🗺️ a culture explorer","🤝 a future social worker in the making"]
},

/* ---------- 2) BÖLÜMLER (menü kutucukları) ---------- */
sections: [
  {id:"about", icon:"👋", color:"#14b8a6"},
  {id:"academic", icon:"🎓", color:"#4cc9f0"},
  {id:"learning", icon:"🌱", color:"#84cc16"},
  {id:"literature", icon:"📚", color:"#b08968"},
  {id:"poetry", icon:"🪶", color:"#6d83c9"},
  {id:"music", icon:"🎵", color:"#ff7a6b"},
  {id:"theatre", icon:"🎭", color:"#b91c3c"},
  {id:"photos", icon:"📷", color:"#a78bfa"},
  {id:"route", icon:"🗺️", color:"#0ea5a4"},
  {id:"besiktas", icon:"🦅", color:"#222222"},
  {id:"karabuk", icon:"🏘️", color:"#c2703d"},
  {id:"guitar", icon:"🎸", color:"#d97706"},
  {id:"goals", icon:"🎯", color:"#ec4899"},
  {id:"quote", icon:"💬", color:"#8b5cf6"},
  {id:"games", icon:"🎲", color:"#f59e0b"},
  {id:"favorites", icon:"💛", color:"#ef4444"},
  {id:"cv", icon:"📄", color:"#0d9488"},
  {id:"guestbook", icon:"💌", color:"#fb7185"},
  {id:"contact", icon:"✉️", color:"#06b6d4"}
],

/* ---------- 3) HAKKIMDA ---------- */
about: [
  { icon:"🌿", title:{tr:"Ben kimim?", en:"Who am I?"},
    text:{
      tr:"Merhaba, ben Gülşah. İstanbul Sabahattin Zaim Üniversitesi Sosyal Hizmet Bölümü'nde okuyorum; şu an 2. sınıftayım. İnsanı anlamaya, hikâyelerin ardındaki duyguyu görmeye meraklıyım.",
      en:"Hi, I'm Gülşah. I study Social Work at İstanbul Sabahattin Zaim University and I'm currently in my 2nd year. I'm curious about understanding people and the feelings behind their stories."}},
  { icon:"🔭", title:{tr:"Öğrenme merakım", en:"My curiosity"},
    text:{
      tr:"İngilizcemi geliştirmek için eğitim alıyorum, Türk İşaret Dili kursuna devam ediyorum. Yeni bir şey öğrenmek bana hep iyi geliyor; öğrenmeyi bitmeyen bir yolculuk olarak görüyorum.",
      en:"I'm taking English lessons to improve my English and I'm attending a Turkish Sign Language course. Learning something new always feels good; I see learning as a never-ending journey."}},
  { icon:"🧭", title:{tr:"Ne yapmayı severim?", en:"What do I love doing?"},
    text:{
      tr:"Kitap okumayı, özellikle Rus klasik edebiyatını; şiiri, tiyatroyu, müzeleri ve tarihî mekânları severim. Gezerken fotoğraf çeker, boş zamanımda amatör olarak gitar çalarım.",
      en:"I love reading, especially Russian classics; poetry, theatre, museums and historic places. I take photos when I travel and play the guitar as an amateur in my free time."}},
  { icon:"🏡", title:{tr:"Köklerim ve tutkularım", en:"Roots & passions"},
    text:{
      tr:"Karabüklüyüm. Barış Manço en sevdiğim şarkıcı, Beşiktaş ise gönlümün takımı.",
      en:"I'm from Karabük. Barış Manço is my favourite singer and Beşiktaş is the team of my heart."}}
],

/* ---------- 4) AKADEMİK ---------- */
academic: {
  uni:{tr:"İstanbul Sabahattin Zaim Üniversitesi", en:"İstanbul Sabahattin Zaim University"},
  dept:{tr:"Sosyal Hizmet Bölümü · 2. sınıf", en:"Department of Social Work · 2nd year"},
  note:{
    tr:"Sosyal hizmet; insanların yaşamındaki zorluklarda yanında olmayı, haklarını görünür kılmayı ve güçlenmelerine destek olmayı hedefleyen bir meslek. Henüz katıldığım bir proje ya da saha çalışması yok; bu alanlarda öğreniyor, okuyor ve kendimi hazırlıyorum.",
    en:"Social work is a profession that stands by people in difficult times, makes their rights visible and supports their empowerment. I haven't taken part in any project or fieldwork yet; I'm learning, reading and preparing myself in these areas."},
  interests:[
    {icon:"🧒", title:{tr:"Çocuklar", en:"Children"}, text:{tr:"Çocukların korunması ve gelişimine yönelik sosyal destek çalışmalarına ilgi duyuyorum.", en:"I'm interested in social support work for child protection and development."}},
    {icon:"👩", title:{tr:"Kadınlar", en:"Women"}, text:{tr:"Kadınlara yönelik sosyal destek ve güçlendirme çalışmalarını öğrenmek istiyorum.", en:"I want to learn about social support and empowerment work for women."}},
    {icon:"🤲", title:{tr:"Dezavantajlı gruplar", en:"Disadvantaged groups"}, text:{tr:"Toplumda desteğe ihtiyaç duyan gruplarla çalışmanın yollarını merak ediyorum.", en:"I'm curious about ways of working with groups that need support in society."}},
    {icon:"🤟", title:{tr:"Erişilebilir iletişim", en:"Accessible communication"}, text:{tr:"İşaret dili öğrenmem, herkesle iletişim kurabilmek istememden geliyor.", en:"I'm learning sign language because I want to be able to communicate with everyone."}}
  ]
},

/* ---------- 5) EĞİTİMLER (kart ekle: yeni nesne) ----------
   status: "ongoing" | "planned" | "done"   cert: "none" | "planned" | "done" */
courses: [
  { icon:"🇬🇧", name:{tr:"İngilizce", en:"English"}, status:"ongoing", cert:"none",
    text:{tr:"İngilizcemi geliştirmek için eğitim alıyorum.", en:"I'm taking lessons to improve my English."} },
  { icon:"🤟", name:{tr:"Türk İşaret Dili", en:"Turkish Sign Language"}, status:"ongoing", cert:"planned",
    text:{tr:"Kursa devam ediyorum; yakın zamanda sertifika almayı planlıyorum.", en:"I'm attending the course and plan to get my certificate soon."} }
  /* ÖRNEK: { icon:"💻", name:{tr:"...",en:"..."}, status:"done", cert:"done", text:{tr:"...",en:"..."} }, */
],

/* ---------- ZAMAN ÇİZELGESİ ---------- */
timeline: [
  { when:{tr:"2025", en:"2025"}, icon:"🎓", title:{tr:"Üniversiteye başladım", en:"Started university"}, text:{tr:"İstanbul Sabahattin Zaim Üniversitesi'nde Sosyal Hizmet okumaya başladım.", en:"Began studying Social Work at İstanbul Sabahattin Zaim University."}},
  { when:{tr:"Devam ediyor", en:"Ongoing"}, icon:"🇬🇧", title:{tr:"İngilizce eğitimi", en:"English lessons"}, text:{tr:"İngilizcemi geliştirmeye devam ediyorum.", en:"Continuing to improve my English."}},
  { when:{tr:"Devam ediyor", en:"Ongoing"}, icon:"🤟", title:{tr:"Türk İşaret Dili kursu", en:"Turkish Sign Language course"}, text:{tr:"Kursa devam ediyorum.", en:"Attending the course."}},
  { when:{tr:"Yakında", en:"Soon"}, icon:"📜", title:{tr:"Hedef: işaret dili sertifikası", en:"Goal: sign language certificate"}, text:{tr:"Sertifika henüz alınmadı; planlıyorum.", en:"Not received yet; it's my plan."}}
],

/* ---------- 6) EDEBİYAT ----------
   status: "read" | "want"     cover: kapak resmi yolu (boşsa otomatik kapak çizilir)
   Yeni kitap: books listesine bir nesne daha ekle. */
authors: [
  { id:"dostoyevski", name:"Fyodor Dostoyevski", years:"1821–1881", color:"#6b4f3a",
    bio:{tr:"Rus edebiyatının dev ismi; insan ruhunun karanlık ve aydınlık yanlarını derinlemesine işleyen romanlarıyla tanınır.", en:"A giant of Russian literature, known for novels that explore the dark and bright sides of the human soul."}},
  { id:"tolstoy", name:"Lev Tolstoy", years:"1828–1910", color:"#3b5d50",
    bio:{tr:"Geniş toplumsal tabloları ve derin karakter analizleriyle bilinen Rus yazar.", en:"A Russian writer known for sweeping social canvases and deep character studies."}}
],
books: [
  { id:"suc-ve-ceza", title:"Suç ve Ceza", author:"dostoyevski", year:1866, status:"read", cover:"", color:"#7c2d12",
    blurb:{tr:"Bir suçun ardından vicdanın verdiği hesaplaşmayı anlatan psikolojik roman.", en:"A psychological novel about the reckoning of conscience after a crime."},
    comment:{tr:"", en:""} },
  { id:"karamazov", title:"Karamazov Kardeşler", author:"dostoyevski", year:1880, status:"read", cover:"", color:"#1e3a5f",
    blurb:{tr:"Bir aile üzerinden inanç, özgürlük ve ahlak sorularına uzanan Dostoyevski'nin son romanı.", en:"Dostoevsky's last novel, reaching through one family to questions of faith, freedom and morality."},
    comment:{tr:"", en:""} },
  { id:"anna-karenina", title:"Anna Karenina", author:"tolstoy", year:1877, status:"read", cover:"", color:"#14532d",
    blurb:{tr:"Aşk, aile ve toplumsal baskı üzerine yazılmış büyük bir Tolstoy romanı.", en:"A great Tolstoy novel about love, family and social pressure."},
    comment:{tr:"", en:""} }
  /* ÖRNEK (okumak istediğin kitap):
  { id:"ornek", title:"Kitap Adı", author:"tolstoy", year:1869, status:"want", cover:"assets/img/books/ornek.jpg", color:"#334155",
    blurb:{tr:"Kısa tanıtım", en:"Short intro"}, comment:{tr:"", en:""} }, */
],

/* ---------- 7) ŞİİR (şiirlerin metni kopyalanmaz; sadece senin yorumun) ---------- */
poems: [
  { id:"sessiz-gemi", title:"Sessiz Gemi", poet:"Yahya Kemal Beyatlı", years:"1884–1958", icon:"⛵",
    intro:{tr:"Yahya Kemal'in ayrılık ve yolculuk temalarıyla anılan şiirlerinden biri.", en:"One of Yahya Kemal's poems, remembered for its themes of parting and voyage."},
    comment:{tr:"", en:""} },
  { id:"sis", title:"Sis", poet:"Tevfik Fikret", years:"1867–1915", icon:"🌫️",
    intro:{tr:"Tevfik Fikret'in, İstanbul'u saran sis üzerinden dönemin havasını anlattığı şiiri.", en:"Tevfik Fikret's poem that portrays the mood of its era through the fog over Istanbul."},
    comment:{tr:"", en:""} }
],
fikretVisit:{
  tr:"Tevfik Fikret'in evini ziyaret ettim. Şiirini sevdiğim bir şairin yaşadığı mekânda durmak, dizelere başka bir gözle bakmamı sağladı.",
  en:"I visited Tevfik Fikret's house. Standing in the place where a poet whose work I love once lived made me look at his lines differently."}
,

/* ---------- 8) MÜZİK ---------- */
music: {
  artist:"Barış Manço",
  fav:"Kol Düğmeleri",
  text:{
    tr:"En sevdiğim şarkıcı Barış Manço. En sevdiğim şarkısı ise Kol Düğmeleri. Sözlerini ya da kayıtlarını bu sayfada paylaşmıyorum; dinlemek isteyenler için resmî platformlara bağlantılar var.",
    en:"My favourite singer is Barış Manço and my favourite song of his is Kol Düğmeleri. I don't share lyrics or recordings here; there are links to official platforms for anyone who wants to listen."},
  links:[
    {label:"Spotify", url:"https://open.spotify.com/search/Bar%C4%B1%C5%9F%20Man%C3%A7o%20Kol%20D%C3%BC%C4%9Fmeleri", icon:"🟢"},
    {label:"YouTube Music", url:"https://music.youtube.com/search?q=Bar%C4%B1%C5%9F+Man%C3%A7o+Kol+D%C3%BC%C4%9Fmeleri", icon:"🔴"},
    {label:"Apple Music", url:"https://music.apple.com/tr/search?term=Bar%C4%B1%C5%9F%20Man%C3%A7o%20Kol%20D%C3%BC%C4%9Fmeleri", icon:"⚪"}
  ],
  comment:{tr:"", en:""}
},

/* ---------- 9) TİYATRO GÜNLÜĞÜ ----------
   Fotoğrafları assets/img/theatre/ klasörüne koy. Bilmediğin alanı "" bırak. */
theatre: [
  { id:"toz", title:"Toz", cast:"Zerrin Tekindor", venue:"", date:"",
    poster:"",   /* afişin varsa assets/img/theatre/toz-afis.jpg olarak koyup buraya yaz */
    photos:["assets/img/theatre/toz-1.jpg","assets/img/theatre/toz-2.jpg","assets/img/theatre/toz-3.jpg"],
    comment:{tr:"Çok beğendiğim bir oyun.", en:"A play I really loved."} }
],

/* ---------- 10) FOTOĞRAFLAR ----------
   cat: tarihi | mimari | doga | kultur | gezi
   sec: fotoğrafın ayrıca görüneceği bölümler (music, poetry, karabuk, bursa, istanbul, zaim) — boş bırakılabilir
   Dosyaları assets/img/gallery/ klasörüne koy. Dosya yoksa şık bir yer tutucu görünür. */
photoCats: [
  {id:"tarihi", label:{tr:"Tarihî mekânlar", en:"Historic places"}},
  {id:"mimari", label:{tr:"Mimari", en:"Architecture"}},
  {id:"doga", label:{tr:"Doğa", en:"Nature"}},
  {id:"kultur", label:{tr:"Kültür & sanat", en:"Culture & art"}},
  {id:"gezi", label:{tr:"Geziler", en:"Trips"}}
],
photos: [
  { src:"assets/img/gallery/cami-kubbe.jpg", th:"assets/img/thumbs/cami-kubbe.jpg", w:520, h:693, cat:"mimari", title:{tr:"Kubbeler ve kemerler", en:"Domes and arches"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/orman-kenari.jpg", th:"assets/img/thumbs/orman-kenari.jpg", w:520, h:693, cat:"doga", title:{tr:"Orman kenarında", en:"At the edge of the woods"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/cam-kubbeli-pasaj.jpg", th:"assets/img/thumbs/cam-kubbeli-pasaj.jpg", w:520, h:693, cat:"mimari", title:{tr:"Cam kubbeli pasaj", en:"A glass-domed arcade"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/saray-avize-saat.jpg", th:"assets/img/thumbs/saray-avize-saat.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Saray salonunda avize ve saat", en:"Chandelier and clock in a palace hall"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/bahce-yolu.jpg", th:"assets/img/thumbs/bahce-yolu.jpg", w:520, h:693, cat:"doga", title:{tr:"Taş döşeli bahçe yolu", en:"A stone garden path"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/zaim-bina-yagmur.jpg", th:"assets/img/thumbs/zaim-bina-yagmur.jpg", w:395, h:700, cat:"mimari", title:{tr:"Yağmurlu bir günde kampüs", en:"Campus on a rainy day"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/muze-oturan-figur.jpg", th:"assets/img/thumbs/muze-oturan-figur.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müzede bir oda", en:"A room in a museum"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/saray-merdiven.jpg", th:"assets/img/thumbs/saray-merdiven.jpg", w:520, h:693, cat:"mimari", title:{tr:"Kırmızı halılı saray merdiveni", en:"A palace staircase with red carpet"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/istiklal-1.jpg", th:"assets/img/thumbs/istiklal-1.jpg", w:520, h:693, cat:"gezi", title:{tr:"İstiklal Caddesi", en:"İstiklal Avenue"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/safranbolu-ev.jpg", th:"assets/img/thumbs/safranbolu-ev.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Safranbolu'da taş-ahşap bir ev", en:"A stone-and-timber house in Safranbolu"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/zaim-tarihi-bina.jpg", th:"assets/img/thumbs/zaim-tarihi-bina.jpg", w:520, h:693, cat:"mimari", title:{tr:"Üniversitemin tarihî binası", en:"My university's historic building"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/galata-kulesi.jpg", th:"assets/img/thumbs/galata-kulesi.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Galata Kulesi", en:"Galata Tower"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/kiz-kulesi-agaclar.jpg", th:"assets/img/thumbs/kiz-kulesi-agaclar.jpg", w:520, h:693, cat:"gezi", title:{tr:"Ağaçların arasından Kız Kulesi", en:"The Maiden's Tower through the trees"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/bursa-ulu-cami.jpg", th:"assets/img/thumbs/bursa-ulu-cami.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Bursa Ulu Cami", en:"Bursa Grand Mosque"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/zaim-tabela.jpg", th:"assets/img/thumbs/zaim-tabela.jpg", w:394, h:700, cat:"gezi", title:{tr:"Üniversitemin girişi", en:"My university's entrance"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/manco-muze-figur.jpg", th:"assets/img/thumbs/manco-muze-figur.jpg", w:520, h:693, cat:"kultur", title:{tr:"Barış Manço Müzesi", en:"Barış Manço Museum"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/bahce-beyaz-duvar.jpg", th:"assets/img/thumbs/bahce-beyaz-duvar.jpg", w:520, h:693, cat:"doga", title:{tr:"Sakin bir bahçe köşesi", en:"A quiet garden corner"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/saray-cephe.jpg", th:"assets/img/thumbs/saray-cephe.jpg", w:520, h:693, cat:"mimari", title:{tr:"Bir sarayın cephesi", en:"The façade of a palace"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/portre-tablo.jpg", th:"assets/img/thumbs/portre-tablo.jpg", w:520, h:693, cat:"kultur", title:{tr:"Büyük bir portre tablo", en:"A grand portrait painting"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/karli-manzara.jpg", th:"assets/img/thumbs/karli-manzara.jpg", w:520, h:390, cat:"doga", title:{tr:"Karlı manzara", en:"Snowy view"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/saray-teleskop.jpg", th:"assets/img/thumbs/saray-teleskop.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Teleskoplu saray odası", en:"A palace room with a telescope"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/vapur-gunbatimi.jpg", th:"assets/img/thumbs/vapur-gunbatimi.jpg", w:520, h:390, cat:"gezi", title:{tr:"Vapur ve gün batımı", en:"Ferry at sunset"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/kiz-kulesi-gun-batimi.jpg", th:"assets/img/thumbs/kiz-kulesi-gun-batimi.jpg", w:520, h:693, cat:"gezi", title:{tr:"Kız Kulesi'nde gün batımı", en:"Sunset at the Maiden's Tower"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/tevfik-fikret-kabri.jpg", th:"assets/img/thumbs/tevfik-fikret-kabri.jpg", w:520, h:693, cat:"kultur", title:{tr:"Tevfik Fikret'in kabri", en:"Tevfik Fikret's grave"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/zaim-kampus-ak-bina.jpg", th:"assets/img/thumbs/zaim-kampus-ak-bina.jpg", w:520, h:690, cat:"mimari", title:{tr:"Kampüste güz akşamı", en:"Autumn evening on campus"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/bursa-yazisi-1.jpg", th:"assets/img/thumbs/bursa-yazisi-1.jpg", w:520, h:693, cat:"gezi", title:{tr:"Yağmurlu Bursa", en:"Rainy Bursa"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/gun-batimi-yol.jpg", th:"assets/img/thumbs/gun-batimi-yol.jpg", w:520, h:693, cat:"doga", title:{tr:"Yolda gün batımı", en:"Sunset on the road"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/yahya-kemal-kabri-1.jpg", th:"assets/img/thumbs/yahya-kemal-kabri-1.jpg", w:520, h:693, cat:"kultur", title:{tr:"Yahya Kemal Beyatlı'nın kabri", en:"Yahya Kemal Beyatlı's grave"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/balkon-buste.jpg", th:"assets/img/thumbs/balkon-buste.jpg", w:315, h:700, cat:"kultur", title:{tr:"Müzenin verandasında bir büst", en:"A bust on a museum porch"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/manco-duvar.jpg", th:"assets/img/thumbs/manco-duvar.jpg", w:520, h:693, cat:"kultur", title:{tr:"Barış Manço Müzesi'nde renkli duvar", en:"Colourful wall at the Barış Manço Museum"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/kiz-kulesi-marti.jpg", th:"assets/img/thumbs/kiz-kulesi-marti.jpg", w:520, h:693, cat:"doga", title:{tr:"Martı ve Kız Kulesi", en:"A gull and the Maiden's Tower"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/manco-portreler.jpg", th:"assets/img/thumbs/manco-portreler.jpg", w:520, h:693, cat:"kultur", title:{tr:"Barış Manço portreleri", en:"Barış Manço portraits"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/kopek-gun-batimi.jpg", th:"assets/img/thumbs/kopek-gun-batimi.jpg", w:520, h:693, cat:"doga", title:{tr:"Gün batımında bir dost", en:"A friend at sunset"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/safranbolu-sokak.jpg", th:"assets/img/thumbs/safranbolu-sokak.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Safranbolu sokağı", en:"A Safranbolu street"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/servi-yolu.jpg", th:"assets/img/thumbs/servi-yolu.jpg", w:520, h:693, cat:"doga", title:{tr:"Servi ağaçlarının yolu", en:"A path of cypress trees"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/bursa-saat-kulesi.jpg", th:"assets/img/thumbs/bursa-saat-kulesi.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Bursa Tophane Saat Kulesi", en:"Bursa Tophane Clock Tower"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/bursa-yazisi-2.jpg", th:"assets/img/thumbs/bursa-yazisi-2.jpg", w:520, h:693, cat:"gezi", title:{tr:"Bursa'da bir yağmur günü", en:"A rainy day in Bursa"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/manco-bust.jpg", th:"assets/img/thumbs/manco-bust.jpg", w:520, h:693, cat:"kultur", title:{tr:"Barış Manço'nun büstü", en:"A bust of Barış Manço"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/kedi-1.jpg", th:"assets/img/thumbs/kedi-1.jpg", w:394, h:700, cat:"doga", title:{tr:"Boğaz kıyısında bir kedi", en:"A cat by the Bosphorus"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/muze-buste-oda.jpg", th:"assets/img/thumbs/muze-buste-oda.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müzede büstlü bir oda", en:"A museum room with a bust"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/topkapi-kapi-2.jpg", th:"assets/img/thumbs/topkapi-kapi-2.jpg", w:520, h:505, cat:"tarihi", title:{tr:"Topkapı Sarayı kapısı", en:"Gate of Topkapı Palace"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/zaim-kutuphane-yagmur.jpg", th:"assets/img/thumbs/zaim-kutuphane-yagmur.jpg", w:395, h:700, cat:"mimari", title:{tr:"Kampüs binası, yağmur sonrası", en:"Campus building after rain"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/manco-muze-enstruman.jpg", th:"assets/img/thumbs/manco-muze-enstruman.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müzede enstrümanlar", en:"Instruments in the museum"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/goller-1.jpg", th:"assets/img/thumbs/goller-1.jpg", w:520, h:693, cat:"doga", title:{tr:"Yeşil bir göl", en:"A green lake"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/istiklal-2.jpg", th:"assets/img/thumbs/istiklal-2.jpg", w:520, h:693, cat:"gezi", title:{tr:"İstiklal'de bir kare", en:"A frame from İstiklal"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/saray-kapi-aralik.jpg", th:"assets/img/thumbs/saray-kapi-aralik.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Aralık kapıdan saray", en:"A palace through an open door"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/kadin-buste.jpg", th:"assets/img/thumbs/kadin-buste.jpg", w:520, h:693, cat:"kultur", title:{tr:"Bir kadın büstü", en:"A bust of a woman"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/golet-kopru.jpg", th:"assets/img/thumbs/golet-kopru.jpg", w:520, h:693, cat:"doga", title:{tr:"Gölet ve küçük köprü", en:"A pond and a little bridge"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/topkapi-kapi-1.jpg", th:"assets/img/thumbs/topkapi-kapi-1.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Topkapı Sarayı, Bab-ı Hümayun", en:"Topkapı Palace, Imperial Gate"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/karga-agaci.jpg", th:"assets/img/thumbs/karga-agaci.jpg", w:520, h:693, cat:"doga", title:{tr:"Kargalı çıplak ağaç", en:"A bare tree with crows"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/bogaz-koprusu-1.jpg", th:"assets/img/thumbs/bogaz-koprusu-1.jpg", w:520, h:693, cat:"doga", title:{tr:"Boğaz Köprüsü manzarası", en:"View of the Bosphorus Bridge"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/safranbolu-manzara.jpg", th:"assets/img/thumbs/safranbolu-manzara.jpg", w:520, h:526, cat:"tarihi", title:{tr:"Safranbolu evleri", en:"Houses of Safranbolu"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/muze-portreler.jpg", th:"assets/img/thumbs/muze-portreler.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müze odasında portreler", en:"Portraits in a museum room"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/aya-irini.jpg", th:"assets/img/thumbs/aya-irini.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Aya İrini", en:"Hagia Eirene"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/muze-vitrin.jpg", th:"assets/img/thumbs/muze-vitrin.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müze vitrininde bir heykel", en:"A figurine in a museum display"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/nostaljik-tramvay.jpg", th:"assets/img/thumbs/nostaljik-tramvay.jpg", w:520, h:693, cat:"gezi", title:{tr:"Nostaljik tramvay", en:"The nostalgic tram"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/renkli-evler.jpg", th:"assets/img/thumbs/renkli-evler.jpg", w:520, h:693, cat:"gezi", title:{tr:"Renkli evler", en:"Colourful houses"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/sisli-tablo-2.jpg", th:"assets/img/thumbs/sisli-tablo-2.jpg", w:520, h:693, cat:"kultur", title:{tr:"Sisli deniz tablosu", en:"A painting of a misty sea"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/saray-salon-avize.jpg", th:"assets/img/thumbs/saray-salon-avize.jpg", w:520, h:693, cat:"mimari", title:{tr:"Avizeli saray salonu", en:"A palace hall with chandelier"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/kiz-kulesi-mavi.jpg", th:"assets/img/thumbs/kiz-kulesi-mavi.jpg", w:520, h:693, cat:"gezi", title:{tr:"Mavi bir günde Kız Kulesi", en:"The Maiden's Tower on a blue day"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/deniz-gun-batimi.jpg", th:"assets/img/thumbs/deniz-gun-batimi.jpg", w:520, h:693, cat:"doga", title:{tr:"Denizde gün batımı", en:"Sunset over the sea"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/semsiyeli-sokak-1.jpg", th:"assets/img/thumbs/semsiyeli-sokak-1.jpg", w:520, h:693, cat:"gezi", title:{tr:"Rengârenk şemsiyeler", en:"Rainbow umbrellas"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/saray-merdiven-2.jpg", th:"assets/img/thumbs/saray-merdiven-2.jpg", w:520, h:693, cat:"mimari", title:{tr:"Süslemeli saray merdiveni", en:"An ornate palace staircase"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/kedi-3.jpg", th:"assets/img/thumbs/kedi-3.jpg", w:520, h:693, cat:"doga", title:{tr:"Kıyıda kedi", en:"A cat on the shore"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/zaim-yagmurlu-yol.jpg", th:"assets/img/thumbs/zaim-yagmurlu-yol.jpg", w:395, h:700, cat:"doga", title:{tr:"Yağmurlu kampüs yolu", en:"A rainy campus road"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/muze-beyaz-ev.jpg", th:"assets/img/thumbs/muze-beyaz-ev.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Beyaz ahşap bir ev", en:"A white timber house"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/goller-2.jpg", th:"assets/img/thumbs/goller-2.jpg", w:520, h:693, cat:"doga", title:{tr:"Dağların arasında göl", en:"A lake among the hills"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/kedi-2.jpg", th:"assets/img/thumbs/kedi-2.jpg", w:520, h:693, cat:"doga", title:{tr:"Boğaz'a bakan kedi", en:"A cat looking at the Bosphorus"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/manco-poster.jpg", th:"assets/img/thumbs/manco-poster.jpg", w:520, h:693, cat:"kultur", title:{tr:"Barış Manço posteri", en:"Barış Manço poster"}, date:"", desc:{tr:"", en:""}, sec:["music"] },
  { src:"assets/img/gallery/kampus-gunbatimi.jpg", th:"assets/img/thumbs/kampus-gunbatimi.jpg", w:520, h:693, cat:"doga", title:{tr:"Kampüste gün batımı", en:"Sunset on campus"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/yahya-kemal-kabri-2.jpg", th:"assets/img/thumbs/yahya-kemal-kabri-2.jpg", w:520, h:693, cat:"kultur", title:{tr:"Yahya Kemal'in kabri, çiçeklerle", en:"Yahya Kemal's grave with flowers"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/muze-kiyafetler.jpg", th:"assets/img/thumbs/muze-kiyafetler.jpg", w:520, h:693, cat:"kultur", title:{tr:"Müzede dönem kıyafetleri", en:"Period clothes in a museum"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/uludag-teleferik.jpg", th:"assets/img/thumbs/uludag-teleferik.jpg", w:520, h:693, cat:"doga", title:{tr:"Karlı Uludağ ve teleferik", en:"Snowy Uludağ and the cable car"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/saray-avize-saat-2.jpg", th:"assets/img/thumbs/saray-avize-saat-2.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Saray odasında dönem eşyaları", en:"Period pieces in a palace room"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/tas-sokak-carsi.jpg", th:"assets/img/thumbs/tas-sokak-carsi.jpg", w:520, h:693, cat:"gezi", title:{tr:"Taş döşeli sokakta çarşı", en:"A market on a cobbled street"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/goller-3.jpg", th:"assets/img/thumbs/goller-3.jpg", w:520, h:693, cat:"doga", title:{tr:"Göl kıyısı", en:"The lakeshore"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/kale.jpg", th:"assets/img/thumbs/kale.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Kale surları", en:"Castle walls"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/koy-yolu.jpg", th:"assets/img/thumbs/koy-yolu.jpg", w:520, h:693, cat:"doga", title:{tr:"Toprak köy yolu", en:"A dirt village road"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/safranbolu-carsi.jpg", th:"assets/img/thumbs/safranbolu-carsi.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Safranbolu'da tarihî evler", en:"Historic houses in Safranbolu"}, date:"", desc:{tr:"", en:""}, sec:["karabuk"] },
  { src:"assets/img/gallery/sonbahar-tablo.jpg", th:"assets/img/thumbs/sonbahar-tablo.jpg", w:520, h:693, cat:"kultur", title:{tr:"Sonbahar yolu tablosu", en:"A painting of an autumn path"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/kosk-sutunlar.jpg", th:"assets/img/thumbs/kosk-sutunlar.jpg", w:520, h:693, cat:"mimari", title:{tr:"Beyaz sütunlar", en:"White columns"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/saray-tavan.jpg", th:"assets/img/thumbs/saray-tavan.jpg", w:520, h:693, cat:"mimari", title:{tr:"Süslemeli tavan ve merdiven", en:"Ornate ceiling and staircase"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/eski-carsi.jpg", th:"assets/img/thumbs/eski-carsi.jpg", w:520, h:693, cat:"gezi", title:{tr:"Eski çarşıdan bir köşe", en:"A corner of an old bazaar"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/kampus-cami.jpg", th:"assets/img/thumbs/kampus-cami.jpg", w:520, h:693, cat:"mimari", title:{tr:"Kampüsteki cami", en:"The campus mosque"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/saray-duvar.jpg", th:"assets/img/thumbs/saray-duvar.jpg", w:520, h:693, cat:"mimari", title:{tr:"Saray duvarında süsleme", en:"Ornamentation on a palace wall"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/sisli-tablo-1.jpg", th:"assets/img/thumbs/sisli-tablo-1.jpg", w:520, h:693, cat:"kultur", title:{tr:"Sisli deniz, ördek", en:"A misty sea with a duck"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/sonbahar-park.jpg", th:"assets/img/thumbs/sonbahar-park.jpg", w:435, h:700, cat:"doga", title:{tr:"Sonbahar parkı", en:"An autumn park"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/tophane-parki.jpg", th:"assets/img/thumbs/tophane-parki.jpg", w:520, h:693, cat:"gezi", title:{tr:"Tophane Parkı, Bursa", en:"Tophane Park, Bursa"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/vehbi-koc-evi.jpg", th:"assets/img/thumbs/vehbi-koc-evi.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Vehbi Koç Büyükdere Evi", en:"Vehbi Koç Büyükdere House"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/vehbi-koc-levha.jpg", th:"assets/img/thumbs/vehbi-koc-levha.jpg", w:520, h:693, cat:"kultur", title:{tr:"Vehbi Koç Büyükdere Evi levhası", en:"Vehbi Koç Büyükdere House sign"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/saray-kirmizi-salon.jpg", th:"assets/img/thumbs/saray-kirmizi-salon.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Kırmızı perdeli saray odası", en:"A palace room with red curtains"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/semsiyeli-sokak-2.jpg", th:"assets/img/thumbs/semsiyeli-sokak-2.jpg", w:520, h:693, cat:"gezi", title:{tr:"Şemsiyeli sokak", en:"Umbrella street"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/tophane-yol.jpg", th:"assets/img/thumbs/tophane-yol.jpg", w:520, h:693, cat:"gezi", title:{tr:"Bursa'da ağaçlı yol", en:"A tree-lined path in Bursa"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] },
  { src:"assets/img/gallery/saray-hali-salon.jpg", th:"assets/img/thumbs/saray-hali-salon.jpg", w:520, h:693, cat:"mimari", title:{tr:"Halılı saray salonu", en:"A carpeted palace hall"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/sallanan-sandalye.jpg", th:"assets/img/thumbs/sallanan-sandalye.jpg", w:520, h:693, cat:"kultur", title:{tr:"Sallanan sandalyeli oda", en:"A room with a rocking chair"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/coban-kiz-tablo.jpg", th:"assets/img/thumbs/coban-kiz-tablo.jpg", w:520, h:693, cat:"kultur", title:{tr:"Çoban tablosu", en:"A shepherd painting"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/saray-at-heykeli.jpg", th:"assets/img/thumbs/saray-at-heykeli.jpg", w:520, h:693, cat:"tarihi", title:{tr:"At heykeli, saray salonu", en:"Horse statue in a palace hall"}, date:"", desc:{tr:"", en:""}, sec:[] },
  { src:"assets/img/gallery/bogaz-koprusu-2.jpg", th:"assets/img/thumbs/bogaz-koprusu-2.jpg", w:520, h:693, cat:"doga", title:{tr:"Boğaz ve köprü", en:"The Bosphorus and its bridge"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/muze-pencere.jpg", th:"assets/img/thumbs/muze-pencere.jpg", w:520, h:693, cat:"mimari", title:{tr:"Pencereden bahçe", en:"A garden through the window"}, date:"", desc:{tr:"", en:""}, sec:["poetry"] },
  { src:"assets/img/gallery/halic-gun-batimi.jpg", th:"assets/img/thumbs/halic-gun-batimi.jpg", w:520, h:390, cat:"gezi", title:{tr:"Haliç'te akşam", en:"Evening on the Golden Horn"}, date:"", desc:{tr:"", en:""}, sec:["istanbul"] },
  { src:"assets/img/gallery/zaim-tarihi-bina-gunbatimi.jpg", th:"assets/img/thumbs/zaim-tarihi-bina-gunbatimi.jpg", w:520, h:700, cat:"mimari", title:{tr:"Gün batımında tarihî bina", en:"The historic building at sunset"}, date:"", desc:{tr:"", en:""}, sec:["zaim"] },
  { src:"assets/img/gallery/cumalikizik.jpg", th:"assets/img/thumbs/cumalikizik.jpg", w:520, h:693, cat:"tarihi", title:{tr:"Cumalıkızık sokakları", en:"Streets of Cumalıkızık"}, date:"", desc:{tr:"", en:""}, sec:["bursa"] }
],

/* ---------- 11) KÜLTÜR ROTASI (harita) ----------
   cat: istanbul | karabuk | bursa | edebiyat
   Koordinatlar yaklaşıktır; Google Haritalar'da sağ tık → koordinatı kopyala ile düzeltebilirsin. */
placeCats: [
  {id:"edebiyat", label:{tr:"Edebiyatçı izleri", en:"Literary traces"}},
  {id:"istanbul", label:{tr:"İstanbul", en:"Istanbul"}},
  {id:"karabuk", label:{tr:"Karabük", en:"Karabük"}},
  {id:"bursa", label:{tr:"Bursa", en:"Bursa"}}
],
places: [
  { id:"fikret-evi", name:{tr:"Tevfik Fikret'in evi (Aşiyan Müzesi)", en:"Tevfik Fikret's house (Aşiyan Museum)"}, cat:"edebiyat", lat:41.0866, lng:29.0455, visited:true, icon:"🏛️",
    text:{tr:"Sevdiğim şairlerden Tevfik Fikret'in evini ziyaret ettim.", en:"I visited the house of Tevfik Fikret, one of my favourite poets."} },
  { id:"yahya-kemal", name:{tr:"Yahya Kemal Beyatlı'nın kabri", en:"Yahya Kemal Beyatlı's grave"}, cat:"edebiyat", lat:41.0856, lng:29.0445, visited:true, icon:"🪦",
    text:{tr:"Sessiz Gemi'nin şairini anmak için uğradım.", en:"I stopped by to remember the poet of Sessiz Gemi."} },
  { id:"universite", name:{tr:"İstanbul Sabahattin Zaim Üniversitesi", en:"İstanbul Sabahattin Zaim University"}, cat:"istanbul", lat:41.0346, lng:28.7889, visited:true, icon:"🎓",
    text:{tr:"Okuduğum üniversite.", en:"The university where I study."} },
  { id:"safranbolu", name:{tr:"Safranbolu", en:"Safranbolu"}, cat:"karabuk", lat:41.2519, lng:32.6902, visited:true, icon:"🏘️",
    text:{tr:"Memleketimin tarihî evleriyle ünlü ilçesi.", en:"My home province's district, famous for its historic houses."} },
  { id:"karabuk-merkez", name:{tr:"Karabük", en:"Karabük"}, cat:"karabuk", lat:41.2061, lng:32.6204, visited:true, icon:"🏙️",
    text:{tr:"Memleketim.", en:"My hometown."} },
  { id:"bursa", name:{tr:"Bursa", en:"Bursa"}, cat:"bursa", lat:40.1826, lng:29.0665, visited:true, icon:"🌳",
    text:{tr:"Gezip fotoğraf çektiğim şehirlerden.", en:"One of the cities where I wandered and took photos."} }
],

/* ---------- 12) BEŞİKTAŞ ---------- */
besiktas: { founded:"1903",
  players:[], matches:[], thoughts:{tr:"", en:""}
  /* players: ["Futbolcu Adı", ...]   matches: [{tr:"Maç ve neden unutulmaz", en:"..."}] */
},

/* ---------- 13) KARABÜK ---------- */
karabuk: [
  { icon:"🏘️", title:{tr:"Safranbolu", en:"Safranbolu"}, text:{tr:"1994'te UNESCO Dünya Mirası Listesi'ne girdi; Osmanlı dönemi evleriyle ünlüdür.", en:"Inscribed on the UNESCO World Heritage List in 1994; famous for its Ottoman-era houses."} },
  { icon:"🌿", title:{tr:"Safran", en:"Saffron"}, text:{tr:"Safranbolu adının, bölgede yetişen safran bitkisinden geldiği söylenir.", en:"The name Safranbolu is said to come from the saffron grown in the area."} },
  { icon:"🏭", title:{tr:"Demir-Çelik", en:"Iron & Steel"}, text:{tr:"Karabük Demir ve Çelik Fabrikaları, 1939'da Türkiye'nin ilk entegre demir-çelik tesisi olarak üretime geçti.", en:"The Karabük Iron and Steel Works began production in 1939 as Turkey's first integrated iron and steel plant."} },
  { icon:"🌉", title:{tr:"İncekaya Su Kemeri", en:"İncekaya Aqueduct"}, text:{tr:"Safranbolu yakınlarındaki tarihî su kemeri.", en:"A historic aqueduct near Safranbolu."} }
],

/* ---------- 14) HOBİLER ---------- */
hobbies: [
  {icon:"🎸", title:{tr:"Gitar", en:"Guitar"}, text:{tr:"Amatör olarak çalıyorum.", en:"I play as an amateur."}},
  {icon:"📷", title:{tr:"Fotoğraf", en:"Photography"}, text:{tr:"Gezdiğim yerlerden kareler biriktiriyorum.", en:"I collect frames from the places I visit."}},
  {icon:"📚", title:{tr:"Kitap", en:"Books"}, text:{tr:"Özellikle Rus klasikleri.", en:"Especially Russian classics."}},
  {icon:"🎭", title:{tr:"Tiyatro", en:"Theatre"}, text:{tr:"Oyun izlemeyi çok severim.", en:"I love watching plays."}},
  {icon:"🏛️", title:{tr:"Müze gezileri", en:"Museum visits"}, text:{tr:"Edebiyat ve tarih izleri peşinde.", en:"Chasing traces of literature and history."}}
],
/* Akor şekilleri: [E A D G B e] — -1 çalınmaz, 0 boş tel */
chords: {
  "Am":[-1,0,2,2,1,0], "C":[-1,3,2,0,1,0], "G":[3,2,0,0,0,3], "Em":[0,2,2,0,0,0], "D":[-1,-1,0,2,3,2], "E":[0,2,2,1,0,0]
},

/* ---------- 15) HEDEFLER ----------
   status: "todo" | "progress" | "done"  (sitede tıklayınca bu cihazda değişir; kalıcı için burayı düzenle) */
goals: [
  { id:"g-english", icon:"🇬🇧", status:"progress", title:{tr:"İngilizcemi geliştirmek", en:"Improve my English"} },
  { id:"g-tid", icon:"🤟", status:"progress", title:{tr:"Türk İşaret Dili öğrenmek", en:"Learn Turkish Sign Language"} },
  { id:"g-cert", icon:"📜", status:"todo", title:{tr:"İşaret dili sertifikası almak", en:"Get the sign language certificate"} },
  { id:"g-field", icon:"🤝", status:"todo", title:{tr:"Sosyal hizmet alanında deneyim kazanmak", en:"Gain experience in social work"} },
  { id:"g-culture", icon:"🏛️", status:"progress", title:{tr:"Kültürel olarak kendimi geliştirmek", en:"Grow culturally"} }
],

/* ---------- 16) GÜNÜN SÖZÜ (Gün sayısına göre değişir) ---------- */
quotes: [
  { text:{tr:"Güzellik dünyayı kurtaracak.", en:"Beauty will save the world."}, who:"Dostoyevski", src:"Budala (Aptal)", free:true },
  { text:{tr:"İnsan bir muammadır; onu çözmeye çalışıyorum.", en:"Man is a mystery; I am trying to solve it."}, who:"Dostoyevski", src:{tr:"Kardeşi Mihail'e mektup, 1839", en:"Letter to his brother Mikhail, 1839"}, free:true },
  { text:{tr:"Bütün mutlu aileler birbirine benzer; her mutsuz ailenin ise kendine özgü bir mutsuzluğu vardır.", en:"All happy families are alike; each unhappy family is unhappy in its own way."}, who:"Tolstoy", src:"Anna Karenina", free:true },
  { text:{tr:"Dünyada en güçlü iki savaşçı, sabır ve zamandır.", en:"The two most powerful warriors are patience and time."}, who:"Tolstoy", src:{tr:"Savaş ve Barış (atfedilir)", en:"War and Peace (attributed)"}, free:true },
  { text:{tr:"Körlük insanı nesnelerden, sağırlık ise insanlardan uzaklaştırır.", en:"Blindness cuts people off from things; deafness cuts them off from people."}, who:"Helen Keller", src:{tr:"Atfedilen söz", en:"Attributed"}, free:true },
  { text:{tr:"Öğrenmek, keşfetmenin en güzel yoludur.", en:"Learning is the loveliest way of discovering."}, who:{tr:"Gülşah'ın sitesi", en:"Gülşah's site"}, src:{tr:"Kendi sözüm", en:"My own words"}, free:false },
  { text:{tr:"Bir kitap açmak, yeni bir kapı aralamaktır.", en:"Opening a book is opening a new door."}, who:{tr:"Gülşah'ın sitesi", en:"Gülşah's site"}, src:{tr:"Kendi sözüm", en:"My own words"}, free:false }
],

/* ---------- 17) BİLGİ YARIŞMASI ---------- */
quiz: [
  { q:{tr:"Gülşah hangi bölümde okuyor?", en:"What does Gülşah study?"}, a:["Sosyal Hizmet","Hukuk","Mimarlık","Psikoloji"], c:0 },
  { q:{tr:"En sevdiği şarkıcı kim?", en:"Who is her favourite singer?"}, a:["Barış Manço","Tarkan","Sezen Aksu","Cem Karaca"], c:0 },
  { q:{tr:"Barış Manço'nun en sevdiği şarkısı hangisi?", en:"Which Barış Manço song is her favourite?"}, a:["Gül Pembe","Kol Düğmeleri","Dönence","Arka Sokaklar"], c:1 },
  { q:{tr:"Memleketi neresi?", en:"Where is she from?"}, a:["Karabük","Bolu","Sinop","Bartın"], c:0 },
  { q:{tr:"Hangi takımı tutuyor?", en:"Which football team does she support?"}, a:["Galatasaray","Fenerbahçe","Beşiktaş","Trabzonspor"], c:2 },
  { q:{tr:"Amatör olarak hangi çalgıyı çalıyor?", en:"Which instrument does she play as an amateur?"}, a:["Piyano","Gitar","Keman","Flüt"], c:1 },
  { q:{tr:"Hangi şairin evini ziyaret etti?", en:"Whose house did she visit?"}, a:["Nazım Hikmet","Orhan Veli","Tevfik Fikret","Cemal Süreya"], c:2 },
  { q:{tr:"'Sessiz Gemi' şiirinin şairi kim?", en:"Who wrote the poem 'Sessiz Gemi'?"}, a:["Yahya Kemal Beyatlı","Necip Fazıl","Ahmet Haşim","Cahit Sıtkı"], c:0 },
  { q:{tr:"Aşağıdakilerden hangisi onun sevdiği romanlardandır?", en:"Which of these novels does she love?"}, a:["Karamazov Kardeşler","Sefiller","Madame Bovary","Don Kişot"], c:0 },
  { q:{tr:"Çok beğendiği tiyatro oyunu hangisi?", en:"Which play did she really enjoy?"}, a:["Toz","Hamlet","Bir Delinin Hatıra Defteri","Köprüden Görünüş"], c:0 }
],

/* ---------- 18) KİŞİLİK / İLGİ TESTİ ---------- */
persona: {
  questions:[
    { q:{tr:"Hafta sonu ilk tercihin?", en:"Your first weekend choice?"}, o:[
      {t:{tr:"Elimde kitap, köşe kafe", en:"A book in a cosy café"}, k:"book"},
      {t:{tr:"Tiyatroya gitmek", en:"Going to the theatre"}, k:"stage"},
      {t:{tr:"Yeni bir şehri keşfetmek", en:"Exploring a new city"}, k:"explorer"},
      {t:{tr:"Müzik açıp çalmak", en:"Playing music"}, k:"music"}]},
    { q:{tr:"Bir müzede en çok neye bakarsın?", en:"What do you look at most in a museum?"}, o:[
      {t:{tr:"Yazılı eserlere ve el yazmalarına", en:"Written works and manuscripts"}, k:"book"},
      {t:{tr:"Kostümlere ve sahne objelerine", en:"Costumes and stage objects"}, k:"stage"},
      {t:{tr:"Binanın kendisine, tarihine", en:"The building itself and its history"}, k:"explorer"},
      {t:{tr:"Çalgılara", en:"The instruments"}, k:"music"}]},
    { q:{tr:"Yağmurlu bir gün ne yaparsın?", en:"What do you do on a rainy day?"}, o:[
      {t:{tr:"Bir roman bitiririm", en:"Finish a novel"}, k:"book"},
      {t:{tr:"Bir oyunun kaydını izlerim", en:"Watch a recorded play"}, k:"stage"},
      {t:{tr:"Eski fotoğraflara bakarım", en:"Look through old photos"}, k:"explorer"},
      {t:{tr:"Gitarla bir şeyler denerim", en:"Try things on the guitar"}, k:"music"}]},
    { q:{tr:"Seni en çok ne heyecanlandırır?", en:"What excites you most?"}, o:[
      {t:{tr:"Yeni bir hikâye", en:"A new story"}, k:"book"},
      {t:{tr:"Perdenin açılışı", en:"The curtain rising"}, k:"stage"},
      {t:{tr:"Haritada yeni bir nokta", en:"A new spot on the map"}, k:"explorer"},
      {t:{tr:"Ezbere bildiğin bir şarkının ilk notaları", en:"The first notes of a song you know by heart"}, k:"music"}]}
  ],
  results:{
    book:{icon:"📚", name:{tr:"Kitaplık Dünyası", en:"The Bookshelf World"}, text:{tr:"Sen satır aralarında yaşayanlardansın. Gülşah'ın Edebiyat bölümüne uğramalısın!", en:"You live between the lines. Visit Gülşah's Literature section!"}, go:"literature"},
    stage:{icon:"🎭", name:{tr:"Sahne Dünyası", en:"The Stage World"}, text:{tr:"Hikâyeyi canlı görmeyi seviyorsun. Tiyatro günlüğüne göz at!", en:"You love seeing stories come alive. Check the theatre diary!"}, go:"theatre"},
    explorer:{icon:"🗺️", name:{tr:"Kâşif Dünyası", en:"The Explorer World"}, text:{tr:"Yollar seni çağırır. Kültür rotasına ve galeriye bak!", en:"Roads call you. Check the culture route and gallery!"}, go:"route"},
    music:{icon:"🎸", name:{tr:"Nota Dünyası", en:"The Melody World"}, text:{tr:"Ritim içinde yaşıyorsun. Gitar köşesinde bir akor çal!", en:"You live in rhythm. Play a chord in the guitar corner!"}, go:"guitar"}
  }
},

/* ---------- 19) ÖZGEÇMİŞ (yazdırılabilir sürüm bu bilgilerden üretilir) ---------- */
cv: {
  profile:{
    tr:"İstanbul Sabahattin Zaim Üniversitesi Sosyal Hizmet Bölümü 2. sınıf öğrencisi. İnsanı anlamaya, öğrenmeye ve keşfetmeye meraklı; çocuklar, kadınlar ve dezavantajlı gruplara yönelik sosyal destek çalışmalarına ilgi duyuyor.",
    en:"2nd-year Social Work student at İstanbul Sabahattin Zaim University. Curious about understanding people, learning and exploring; interested in social support work for children, women and disadvantaged groups."},
  education:[
    {t:{tr:"İstanbul Sabahattin Zaim Üniversitesi — Sosyal Hizmet (lisans)", en:"İstanbul Sabahattin Zaim University — Social Work (BA)"}, d:{tr:"2025 – devam ediyor (2. sınıf)", en:"2025 – present (2nd year)"}}
  ],
  languages:[ {tr:"Türkçe (ana dil)", en:"Turkish (native)"}, {tr:"İngilizce (öğreniyor)", en:"English (learning)"} ],
  interests:{tr:"Rus klasik edebiyatı, şiir, tiyatro, fotoğrafçılık, gitar (amatör), müze ve kültür gezileri",
             en:"Russian classics, poetry, theatre, photography, guitar (amateur), museum and cultural trips"}
}
};
