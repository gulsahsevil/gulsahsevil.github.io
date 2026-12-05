<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Gülşah Sevil | Kişisel CV</title>
<meta name="description" content="Gülşah Sevil – Sosyal Hizmet öğrencisi. CV, fotoğraf galerisi ve oyunlar.">
<link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600&family=Poppins:wght@300;500;700&display=swap" rel="stylesheet">
<style>
:root{--a:#10c9c3;--b:#ff5fa2;--c:#8b5cf6;--bg:#f0fffe;--fg:#17323a;--card:#fff}
body.dark{--bg:#0b1622;--fg:#e8fbff;--card:#142536}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;scroll-padding-top:70px}
body{font-family:Poppins,sans-serif;background:var(--bg);color:var(--fg);line-height:1.6;transition:.4s}
#bar{position:fixed;top:0;left:0;height:5px;width:0;background:linear-gradient(90deg,var(--a),var(--b),var(--c));z-index:20}
nav{position:sticky;top:0;z-index:10;background:var(--card);box-shadow:0 4px 20px #0002;padding:10px;display:flex;gap:6px;align-items:center;justify-content:safe center;overflow-x:auto;white-space:nowrap}
nav>*{flex:none}
nav a{color:var(--fg);text-decoration:none;font-size:13px;padding:4px 8px}
button,.btn,input,textarea{font:inherit;border-radius:30px;border:2px solid var(--a);padding:7px 15px;background:var(--card);color:var(--fg)}
button,.btn{cursor:pointer;transition:.2s;text-decoration:none;display:inline-block}
button:hover,.btn:hover,button.on{background:linear-gradient(45deg,var(--a),var(--c));color:#fff;transform:translateY(-2px)}
header{min-height:85vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:20px;color:#fff;background:linear-gradient(-45deg,var(--a),var(--c),var(--b),#ffb347);background-size:400% 400%;animation:g 12s ease infinite}
@keyframes g{50%{background-position:100% 50%}}
h1{font-size:clamp(40px,9vw,86px);text-shadow:0 6px 25px #0004}
#type{font-size:20px;min-height:34px}
section{max-width:1000px;margin:auto;padding:60px 16px;opacity:0;transform:translateY(40px);transition:.8s}
section.show{opacity:1;transform:none}
h2{font-size:30px;margin-bottom:20px;text-align:center;background:linear-gradient(90deg,var(--a),var(--c),var(--b));-webkit-background-clip:text;color:transparent}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.card{background:var(--card);padding:20px;border-radius:22px;box-shadow:0 8px 30px #10c9c333;border-top:5px solid var(--a);transition:.3s}
.card:hover{transform:translateY(-6px) rotate(-.6deg);border-color:var(--b)}
.center{text-align:center}.row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0}
.poem{font-family:'Dancing Script',cursive;font-size:clamp(23px,4vw,34px);text-align:center}
.poem span{display:block;opacity:0;transform:translateX(-30px);transition:1s}
.show .poem span{opacity:1;transform:none}
.show .poem span:nth-child(2){transition-delay:.8s}.show .poem span:nth-child(3){transition-delay:1.6s}.show .poem span:nth-child(4){transition-delay:2.4s}
.stage{position:relative;height:520px;border-radius:22px;overflow:hidden;background:#12104a;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:20px}
.curtain{position:absolute;top:0;bottom:0;width:50%;background:repeating-linear-gradient(90deg,#8d0f35 0 22px,#c2184f 22px 44px);transition:2s;z-index:2}
.l{left:0}.r{right:0}.open .l{transform:translateX(-100%)}.open .r{transform:translateX(100%)}
.stage button.top{position:absolute;z-index:3;bottom:20px}
.pink{color:#ff9be0;font-size:70px;letter-spacing:14px}
.fog{position:relative;max-width:360px;margin:auto}.fog img{width:100%;display:block;border-radius:18px;filter:blur(18px) grayscale(1);transition:4s}.fog.clear img{filter:none}
.sea{position:relative;height:130px;border-radius:18px;overflow:hidden;background:linear-gradient(#ffb36b,#6a5acd 55%,#0d4f6b 56%);margin-top:16px}
.sea b{position:absolute;font-size:46px;top:35px;animation:s 18s linear infinite}
@keyframes s{from{left:-60px;transform:scale(1)}to{left:100%;transform:scale(.3)}}
#gal{columns:3 200px;column-gap:12px}
#gal figure{break-inside:avoid;margin-bottom:12px;cursor:zoom-in;overflow:hidden;border-radius:16px}
#gal img{width:100%;display:block;transition:.5s}#gal img:hover{transform:scale(1.07)}
#lb{position:fixed;inset:0;background:#000e;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;color:#fff}
#lb img{max-width:94vw;max-height:76vh;border-radius:10px}
.strings div{height:22px;cursor:pointer;background:linear-gradient(transparent 10px,#d9a441 10px 12px,transparent 12px)}
.strings div.v{animation:v .08s 8}@keyframes v{50%{transform:translateY(4px)}}
.mem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:420px;margin:auto}
.mem div{aspect-ratio:1;border-radius:14px;background:linear-gradient(45deg,var(--a),var(--b));cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:30px;background-size:cover;background-position:center}
.tl{border-left:4px solid var(--a);padding-left:20px}.tl p{margin-bottom:16px}
.conf{position:fixed;top:-20px;z-index:40;pointer-events:none;animation:f 2.5s linear forwards}
@keyframes f{to{transform:translateY(110vh) rotate(720deg)}}
footer{text-align:center;padding:30px}
@media print{nav,#bar,.noprint,header button,#photos,.curtain,.stage button,.fog,.sea,#yt{display:none!important}.stage{height:auto;background:#fff;color:#000}.pink{color:#c2184f}#type{font-size:0}#type::after{content:"Sosyal Hizmet Öğrencisi";font-size:18px}#gh::after{content:" "attr(href)}section{opacity:1;transform:none;padding:12px}header{min-height:0;animation:none;background:#fff;color:#000}h2{color:#087f7b}.poem span{opacity:1;transform:none}body{background:#fff;color:#000}}
</style>
</head>
<body>
<div id="bar"></div>
<nav>
<a href="#about" data-en="About">Hakkımda</a><a href="#life" data-en="Outlook">Bakışım</a><a href="#theatre" data-en="Theatre">Tiyatro</a><a href="#poetry" data-en="Poetry">Şiir</a><a href="#music" data-en="Music">Müzik</a><a href="#photos" data-en="Gallery">Galeri</a><a href="#games" data-en="Games">Oyunlar</a><a href="#contact" data-en="Contact">İletişim</a>
<input id="q" placeholder="🔍 Ara / Search" size="12">
<button id="lang">EN</button><button id="mode">🌙</button><input type="color" id="color" value="#10c9c3" title="Renk" style="width:54px;height:40px">
</nav>

<header>
<div style="font-size:60px">🌷📚🎸📷</div>
<h1>Gülşah Sevil</h1>
<p id="type"></p>
<div class="row"><button onclick="print()" data-en="📄 Save CV as PDF / Print">📄 CV'yi PDF indir / Yazdır</button><button onclick="party()" data-en="🎉 Surprise">🎉 Sürpriz</button></div>
</header>

<section id="about"><h2 data-en="About Me">Hakkımda</h2>
<div class="grid">
<div class="card">🎓<h3 data-en="Education">Eğitim</h3><p data-en="Istanbul Sabahattin Zaim University, Social Work, 2nd year (since 2025)">İstanbul Sabahattin Zaim Üniversitesi, Sosyal Hizmet, 2. sınıf (2025 – devam ediyor)</p></div>
<div class="card">🤟<h3 data-en="Turkish Sign Language">Türk İşaret Dili</h3><p data-en="Course in progress. Certificate not yet received (expected in about 2 months).">Kurs devam ediyor. Sertifika henüz alınmadı (yaklaşık 2 ay sonra bekleniyor).</p></div>
<div class="card">🇬🇧<h3 data-en="English">İngilizce</h3><p data-en="Attending an English course">İngilizce kursuna devam ediyorum</p></div>
<div class="card">📚<h3 data-en="Russian Classics">Rus Klasikleri</h3><p data-en="Dostoevsky and Tolstoy. Crime and Punishment, Anna Karenina, The Brothers Karamazov">Dostoyevski ve Tolstoy. Suç ve Ceza, Anna Karenina, Karamazov Kardeşler</p></div>
<div class="card">📷<h3 data-en="Interests">İlgi Alanlarım</h3><p data-en="Photography, museums, theatre, amateur guitar">Fotoğrafçılık, müze gezileri, tiyatro, amatör gitar</p></div>
<div class="card">🦅<h3 data-en="A little more">Biraz daha</h3><p data-en="From Karabük, Beşiktaş fan">Karabüklüyüm, Beşiktaşlıyım</p></div>
</div>
<h2 style="margin-top:40px" data-en="Timeline">Zaman Çizelgesi</h2>
<div class="tl"><p><b>2025</b> 🎓 <span data-en="Started Social Work at university">Üniversitede Sosyal Hizmet bölümüne başladım</span></p><p><b data-en="Now">Şimdi</b> 🤟 <span data-en="Sign language and English courses">İşaret dili ve İngilizce kursları</span></p><p><b data-en="Soon">Yakında</b> 📜 <span data-en="Sign language certificate (goal)">İşaret dili sertifikası (hedef)</span></p></div>
</section>

<section id="life"><h2 data-en="My Outlook on Life">Hayata Bakışım</h2>
<div class="card poem"><span>Bir tebessüm olmak isterim başka yüzlerde,</span><span>Ama önce kendi içimde açmalı çiçekler.</span><span>Huzurla yürüsün isterim günlerim,</span><span>Ardımda tek bir “keşke” kalmadan. 🌷</span></div></section>

<section id="theatre"><h2 data-en="My Theatre Corner">Tiyatro Köşem</h2>
<div class="stage" id="stage"><div class="curtain l"></div><div class="curtain r"></div>
<div><div class="pink">TOZ</div><h3 data-en="A one-woman giant cast 👏">Tek kişilik dev bir kadro 👏</h3><p>Zerrin Tekindor</p><p style="margin-top:16px" data-en="What Toz left me: however much we try to escape fate, it catches us somehow. We cannot fully break away from the family we grew up in; part of us stays there.">“Toz'dan bana kalan: İnsan kaderinden ne kadar kaçmak istese de kıyısından köşesinden yakalanıyor. İçinde büyüdüğü aileden tam kopamıyor; bir yanı hep orada takılı kalıyor.”</p></div>
<button class="top" onclick="stage.classList.toggle('open')" data-en="🎭 Curtain">🎭 Perdeyi aç / kapat</button></div>
<div class="row noprint"><button onclick="show('toz')" data-en="See my Toz photos">Toz fotoğraflarını gör 📸</button></div></section>

<section id="poetry"><h2 data-en="Poetry Corner">Şiir Köşem</h2>
<div class="grid"><div class="card center"><h3>Tevfik Fikret – Sis 🌫️</h3><div class="fog" id="fog"><img src="images/asiyan13.jpg" alt="Sisli deniz tablosu"></div><div class="row noprint"><button onclick="fog.classList.toggle('clear')" data-en="Clear the fog">Sisi dağıt</button><button onclick="show('asiyan')" data-en="Aşiyan Museum">Aşiyan Müzesi</button></div></div>
<div class="card center"><h3>Yahya Kemal – Sessiz Gemi ⚓</h3><div class="sea"><b>⛵</b></div><p style="margin-top:14px" data-en="One of my favourite poems.">En sevdiğim şiirlerden.</p><div class="row noprint"><button onclick="show('yahya')" data-en="My visit to his grave">Kabir ziyaretim 🌹</button></div></div></div></section>

<section id="music"><h2 data-en="Music & Guitar">Müzik ve Gitar</h2>
<div class="card center"><h3>Barış Manço 💛</h3><p data-en="My favourite singer. Favourite song: Kol Düğmeleri. I also visited his house.">En sevdiğim şarkıcı. En sevdiğim şarkı: Kol Düğmeleri. Evini de ziyaret ettim.</p><div id="yt"></div><div class="row noprint"><button id="play" data-en="▶️ Listen to Kol Düğmeleri">▶️ Kol Düğmeleri'ni dinle</button><button onclick="show('manco')" data-en="Photos from his house">Evinden fotoğraflar</button></div></div>
<div class="card center noprint" style="margin-top:16px"><h3 data-en="🎸 Virtual Guitar">🎸 Sanal Gitar</h3><div class="strings" id="str"></div><div class="row" id="chords"></div><button id="guess" data-en="🎧 Guess the chord">🎧 Akoru bil oyunu</button><p id="gmsg"></p></div></section>

<section id="map" class="noprint"><h2 data-en="My Culture Map">Kültür Haritam</h2><p class="center" data-en="Tap a stop and see my photos">Bir durağa dokun, fotoğraflarımı gör</p>
<div class="grid"><button onclick="show('saray')">📍 🏛️ <span data-en="Palaces">Saraylar</span></button><button onclick="show('asiyan')">📍 🖋️ <span data-en="Aşiyan Museum">Aşiyan Müzesi</span></button><button onclick="show('manco')">📍 🎤 <span data-en="Barış Manço House">Barış Manço Evi</span></button><button onclick="show('istanbul')">📍 🌉 <span data-en="Istanbul">İstanbul</span></button><button onclick="show('bursa')">📍 ❄️ Bursa</button><button onclick="party()">🏡 <span data-en="Karabük, my hometown">Memleketim Karabük</span></button></div></section>

<section id="photos"><h2 data-en="Through My Lens">Objektifimden</h2><div class="row noprint" id="filters"></div><div id="gal"></div></section>

<section id="games" class="noprint"><h2 data-en="Play With Me">Benimle Oyna</h2>
<div class="card center"><h3 data-en="🧠 How well do you know me?">🧠 Beni ne kadar tanıyorsun?</h3><div id="quiz"></div></div>
<div class="card center" style="margin-top:16px"><h3 data-en="🃏 Memory Game">🃏 Hafıza Oyunu</h3><p id="mmsg"></p><div class="mem" id="mem"></div><div class="row"><button onclick="memory()" data-en="Restart">Yeniden başlat</button></div></div>
<div class="card center" style="margin-top:16px"><h3 data-en="🤟 Sign Language Cards">🤟 İşaret Dili Kartları</h3><p data-en="My own hand photos are coming soon.">Kendi elimle çekeceğim harf fotoğrafları yakında burada.</p><div class="row" id="sign"></div></div></section>

<section id="contact"><h2 data-en="Contact">İletişim</h2><div class="card center"><a class="btn" id="gh" target="_blank">🐙 GitHub</a>
<div class="noprint" style="margin-top:20px"><h3 data-en="📝 Guestbook">📝 Ziyaretçi Defteri</h3><p><small data-en="Notes are saved only on your own device.">Notlar yalnızca yazan kişinin kendi cihazında saklanır.</small></p><textarea id="note" rows="2" style="width:100%;border-radius:16px"></textarea><div class="row"><button id="save" data-en="Save">Kaydet</button></div><div id="notes"></div></div></div></section>
<footer>💙 Gülşah Sevil</footer>
<div id="lb"><img id="big" alt=""><p id="cap"></p><div class="row"><button onclick="step(-1)">◀</button><button onclick="lb.style.display='none'">✖</button><button onclick="step(1)">▶</button></div></div>

<script>
// Başka bir video istersen YouTube adresinde v= sonrasındaki kodu buraya yaz
const VIDEO_ID="E5Pv1pYzJuI";
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const make=(tag,props,parent)=>{const e=Object.assign(document.createElement(tag),props);parent.append(e);return e};
let en=false,list=[],at=0;
// DİL, TEMA, RENK
all('[data-en]').forEach(e=>e.dataset.tr=e.textContent);
$('#lang').onclick=()=>{en=!en;all('[data-en]').forEach(e=>e.textContent=en?e.dataset.en:e.dataset.tr);$('#lang').textContent=en?'TR':'EN';document.documentElement.lang=en?'en':'tr';quiz(0,0)};
$('#mode').onclick=()=>$('#mode').textContent=document.body.classList.toggle('dark')?'☀️':'🌙';
$('#color').oninput=e=>document.documentElement.style.setProperty('--a',e.target.value);
// DAKTİLO
const words=["Sosyal Hizmet Öğrencisi 💙","Rus klasikleri okuru 📚","Fotoğraf tutkunu 📷","Amatör gitarist 🎸"],wen=["Social Work Student 💙","Reader of Russian classics 📚","Photography lover 📷","Amateur guitarist 🎸"];
let w=0,k=0;setInterval(()=>{const t=[...(en?wen:words)[w%4]];$('#type').textContent=t.slice(0,++k).join('');if(k>t.length+15){k=0;w++}},90);
// KAYDIRMA, ARAMA
const io=new IntersectionObserver(a=>a.forEach(x=>x.isIntersecting&&x.target.classList.add('show')),{threshold:.05});all('section').forEach(s=>io.observe(s));
onscroll=()=>$('#bar').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%';
$('#q').onkeydown=e=>{if(e.key!=='Enter')return;const v=e.target.value.toLocaleLowerCase('tr'),s=all('section').find(s=>s.textContent.toLocaleLowerCase('tr').includes(v));s?s.scrollIntoView():alert(en?'Not found':'Bulunamadı')};
function party(){for(let i=0;i<60;i++){const c=make('div',{className:'conf',textContent:['🌷','🎉','💙','✨','🎵','📚'][i%6]},document.body);c.style.left=Math.random()*100+'vw';c.style.animationDelay=Math.random()+'s';setTimeout(()=>c.remove(),3800)}}
// GALERİ  (kategori: [Türkçe ad, İngilizce ad, fotoğraf sayısı])
const cats={istanbul:["İstanbul","Istanbul",12],saray:["Saraylar","Palaces",12],asiyan:["Aşiyan Müzesi","Aşiyan Museum",13],manco:["Barış Manço Evi","Barış Manço House",6],yahya:["Yahya Kemal","Yahya Kemal",1],toz:["Tiyatro: Toz","Theatre: Toz",4],izu:["Üniversitem","My University",6],doga:["Doğa","Nature",10],bursa:["Bursa","Bursa",6]};
function show(key,scroll=true){list=[];$('#gal').innerHTML='';for(const c in cats)if(key==='all'||key===c)for(let i=1;i<=cats[c][2];i++){const p={src:`images/${c}${i}.jpg`,c};list.push(p);const f=make('figure',{},$('#gal'));const im=make('img',{src:p.src,loading:'lazy',alt:cats[c][0]},f);im.onerror=()=>f.textContent='📷 Eksik: '+p.src;f.onclick=()=>{at=list.indexOf(p);step(0);$('#lb').style.display='flex'}}
all('#filters button').forEach(b=>b.classList.toggle('on',b.dataset.k===key));if(scroll)$('#photos').scrollIntoView()}
function step(d){at=(at+d+list.length)%list.length;$('#big').src=list[at].src;$('#cap').textContent=cats[list[at].c][en?1:0]+' · '+(at+1)+'/'+list.length}
onkeydown=e=>{if($('#lb').style.display!=='flex')return;if(e.key==='Escape')$('#lb').style.display='none';if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)};
for(const [key,v] of [['all',['Hepsi','All']],...Object.entries(cats)]){const b=make('button',{textContent:v[0]},$('#filters'));b.dataset.k=key;b.dataset.tr=v[0];b.dataset.en=v[1];b.onclick=()=>show(key,false)}
show('istanbul',false);
// MÜZİK
$('#play').onclick=()=>VIDEO_ID?$('#yt').innerHTML=`<iframe width="100%" height="300" src="https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1" allow="autoplay" allowfullscreen style="border:0;margin-top:12px"></iframe><p><a class="btn" target="_blank" href="https://www.youtube.com/watch?v=${VIDEO_ID}">YouTube ↗</a></p>`:open('https://www.youtube.com/results?search_query=Bar%C4%B1%C5%9F+Man%C3%A7o+Kol+D%C3%BC%C4%9Fmeleri');
const CH={Am:[110,165,220,262,330],C:[131,165,196,262,330],G:[98,123,147,196,247,392],Em:[82,123,165,196,247,330],D:[147,220,294,370]};
let ctx,secret;
function tone(f,t=0){ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume();const n=ctx.sampleRate*1.8,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0),p=Math.round(ctx.sampleRate/f);for(let i=0;i<n;i++)d[i]=i<p?Math.random()*2-1:.498*(d[i-p]+d[i-p+1]);const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=b;g.gain.value=.25;s.connect(g).connect(ctx.destination);s.start(ctx.currentTime+t)}
const shake=()=>all('.strings div').forEach(s=>{s.classList.remove('v');void s.offsetWidth;s.classList.add('v')});
const strum=c=>{CH[c].forEach((f,i)=>tone(f,i*.05));shake()};
[82,110,147,196,247,330].forEach(f=>make('div',{onclick:e=>{tone(f);e.target.classList.add('v');setTimeout(()=>e.target.classList.remove('v'),700)}},$('#str')));
for(const c in CH)make('button',{textContent:c,onclick:()=>{strum(c);if(secret){$('#gmsg').textContent=c===secret?'✅ 🎉':'❌ '+secret;if(c===secret)party();secret=null}}},$('#chords'));
$('#guess').onclick=()=>{secret=Object.keys(CH)[Math.random()*5|0];strum(secret);$('#gmsg').textContent=en?'Which chord? Pick above.':'Hangi akor? Yukarıdan seç.'};
// TEST (her sorunun ilk şıkkı doğrudur, ekranda karıştırılır)
const Q=[["En sevdiğim şarkıcı?","My favourite singer?",["Barış Manço","Cem Karaca","Erkin Koray"]],["Bölümüm?","My department?",["Sosyal Hizmet / Social Work","Psikoloji / Psychology","Sosyoloji / Sociology"]],["Hangi edebiyatın klasiklerini çok severim?","Which classics do I love?",["Rus / Russian","Fransız / French","İngiliz / English"]],["Çaldığım enstrüman?","My instrument?",["Gitar / Guitar","Keman / Violin","Piyano / Piano"]],["Evi Aşiyan Müzesi olan şair?","Whose house is Aşiyan Museum?",["Tevfik Fikret","Yahya Kemal","Orhan Veli"]]];
function quiz(i,score){const box=$('#quiz');box.innerHTML='';if(i===Q.length){make('h2',{textContent:`${score} / ${Q.length} 🏆`},box);if(score>3)party();make('button',{textContent:en?'Again':'Tekrar',onclick:()=>quiz(0,0)},box);return}make('p',{textContent:Q[i][en?1:0]},box);const r=make('div',{className:'row'},box);[...Q[i][2]].sort(()=>Math.random()-.5).forEach(o=>make('button',{textContent:o,onclick:()=>quiz(i+1,score+(o===Q[i][2][0]))},r))}
quiz(0,0);
// HAFIZA
function memory(){const m=$('#mem');m.innerHTML='';let open=[],moves=0,found=0;$('#mmsg').textContent='';const pics=['istanbul1','istanbul2','istanbul8','manco1','asiyan1','toz3','izu1','doga1'];[...pics,...pics].sort(()=>Math.random()-.5).forEach(p=>{const d=make('div',{textContent:'🌷'},m);d.onclick=()=>{if(open.length>1||d.textContent==='')return;d.textContent='';d.style.backgroundImage=`url(images/${p}.jpg)`;open.push([d,p]);if(open.length<2)return;moves++;if(open[0][1]===open[1][1]){open=[];if(++found===8){$('#mmsg').textContent='🎉 '+moves+(en?' moves':' hamle');party()}}else setTimeout(()=>{open.forEach(([x])=>{x.style.backgroundImage='';x.textContent='🌷'});open=[]},900)}})}
memory();
// İŞARET DİLİ: fotoğrafları images/isaret_a.jpg, isaret_b.jpg ... diye yükle
['a','b','c','d','e'].forEach(h=>{const b=make('button',{textContent:'🤟 ?'},$('#sign'));b.onclick=()=>{const im=new Image();im.width=120;im.onload=()=>{b.textContent=h.toUpperCase()+' ';b.append(im)};im.onerror=()=>b.textContent='⏳';im.src=`images/isaret_${h}.jpg`}});
// GITHUB bağlantısı yayınlanan adresten otomatik bulunur
$('#gh').href=location.hostname.endsWith('github.io')?'https://github.com/'+location.hostname.split('.')[0]:'https://github.com';
// ZİYARETÇİ DEFTERİ
let notes=[];try{notes=JSON.parse(localStorage.notes||'[]')}catch(e){}
const draw=()=>{$('#notes').innerHTML='';notes.forEach(n=>make('p',{textContent:'💬 '+n},$('#notes')))};
$('#save').onclick=()=>{const v=$('#note').value.trim();if(!v)return;notes.push(v);try{localStorage.notes=JSON.stringify(notes)}catch(e){}$('#note').value='';draw()};draw();
</script>
</body>
</html>
