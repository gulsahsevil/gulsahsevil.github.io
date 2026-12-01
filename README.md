<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gülşah Sevil | Sosyal Hizmet & İnteraktif CV</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-primary: #FFF9F5;
            --bg-secondary: #FFFFFF;
            --bg-card: #FFFFFF;
            --text-main: #2D2A32;
            --text-muted: #6E6A75;
            --accent-coral: #FF7B7B;
            --accent-peach: #FFB085;
            --accent-mint: #6BCB77;
            --accent-lavender: #9D8DF1;
            --accent-sky: #64DFDF;
            --accent-yellow: #FFD93D;
            --border-color: #EFE6E1;
            --shadow-soft: 0 12px 32px rgba(255, 123, 123, 0.12);
            --shadow-hover: 0 18px 40px rgba(157, 141, 241, 0.22);
            --lamp-glow: rgba(255, 217, 61, 0);
        }

        body.dark-mode {
            --bg-primary: #14131A;
            --bg-secondary: #1E1C26;
            --bg-card: #24212E;
            --text-main: #F4F1EA;
            --text-muted: #A9A4B5;
            --border-color: #343042;
            --shadow-soft: 0 12px 32px rgba(0, 0, 0, 0.45);
            --shadow-hover: 0 18px 40px rgba(255, 217, 61, 0.18);
            --lamp-glow: rgba(255, 217, 61, 0.14);
        }

        body.bjk-theme {
            --accent-coral: #111111;
            --accent-lavender: #333333;
            --accent-mint: #D90429;
            --accent-peach: #555555;
        }

        body.dark-mode.bjk-theme {
            --accent-coral: #FFFFFF;
            --accent-lavender: #CCCCCC;
            --accent-mint: #EF233C;
            --accent-peach: #888888;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            transition: background-color 0.4s ease, color 0.4s ease, border-color 0.4s ease, transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: var(--bg-primary);
            color: var(--text-main);
            line-height: 1.65;
            overflow-x: hidden;
            position: relative;
        }

        body::before {
            content: '';
            position: fixed;
            top: 0;
            right: 0;
            width: 100vw;
            height: 100vh;
            background: radial-gradient(circle at 88% 8%, var(--lamp-glow) 0%, transparent 60%);
            pointer-events: none;
            z-index: 999;
        }

        h1, h2, h3, .brand-font {
            font-family: 'Fredoka', sans-serif;
        }

        /* Arka Plan Yüzen Baloncuklar */
        .bg-blobs {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            z-index: -1;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            border-radius: 50%;
            filter: blur(60px);
            opacity: 0.45;
            animation: floatBlob 14s infinite alternate ease-in-out;
        }

        .blob-1 { width: 320px; height: 320px; background: var(--accent-peach); top: -60px; left: -60px; }
        .blob-2 { width: 280px; height: 280px; background: var(--accent-lavender); bottom: 10%; right: -50px; animation-delay: -4s; }
        .blob-3 { width: 240px; height: 240px; background: var(--accent-sky); top: 45%; left: 10%; animation-delay: -8s; }

        @keyframes floatBlob {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(35px, 45px) scale(1.12); }
        }

        /* Sarkan Lamba İpi */
        .lamp-container {
            position: fixed;
            top: 0;
            right: 36px;
            z-index: 1001;
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            user-select: none;
        }

        .lamp-cord {
            width: 3px;
            height: 68px;
            background: var(--text-main);
            border-radius: 2px;
            transform-origin: top center;
            transition: height 0.2s ease;
        }

        .lamp-container:active .lamp-cord {
            height: 86px;
        }

        .lamp-bulb {
            width: 34px;
            height: 34px;
            background: var(--accent-yellow);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 15px rgba(255, 217, 61, 0.6);
            border: 2px solid var(--text-main);
            animation: swingLamp 3.5s infinite ease-in-out;
        }

        body.dark-mode .lamp-bulb {
            background: #3A364B;
            box-shadow: 0 0 25px #FFD93D;
        }

        .lamp-tooltip {
            margin-top: 6px;
            font-size: 11px;
            font-weight: 700;
            background: var(--bg-card);
            padding: 3px 8px;
            border-radius: 12px;
            border: 1px solid var(--border-color);
            box-shadow: var(--shadow-soft);
            white-space: nowrap;
        }

        @keyframes swingLamp {
            0%, 100% { transform: rotate(-4deg); }
            50% { transform: rotate(4deg); }
        }

        /* Üst Navigasyon */
        header {
            position: sticky;
            top: 16px;
            z-index: 900;
            max-width: 1060px;
            margin: 16px auto 0;
            padding: 0 20px;
        }

        nav {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(14px);
            border: 2px solid var(--border-color);
            border-radius: 50px;
            padding: 10px 24px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: var(--shadow-soft);
            flex-wrap: wrap;
            gap: 10px;
        }

        body.dark-mode nav {
            background: rgba(36, 33, 46, 0.88);
        }

        .logo {
            font-family: 'Fredoka', sans-serif;
            font-size: 1.35rem;
            font-weight: 700;
            color: var(--accent-coral);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .nav-links {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
            align-items: center;
        }

        .nav-links a {
            text-decoration: none;
            color: var(--text-main);
            font-weight: 600;
            font-size: 0.9rem;
            padding: 6px 14px;
            border-radius: 20px;
        }

        .nav-links a:hover {
            background: var(--accent-coral);
            color: #fff;
            transform: translateY(-2px);
        }

        .btn-pdf {
            background: linear-gradient(135deg, var(--accent-coral), var(--accent-lavender));
            color: #fff !important;
            border: none;
            padding: 8px 18px;
            border-radius: 25px;
            font-weight: 700;
            font-size: 0.88rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 6px 16px rgba(255, 123, 123, 0.3);
        }

        .btn-pdf:hover {
            transform: scale(1.05) translateY(-2px);
        }

        /* Ana Konteyner */
        main {
            max-width: 1060px;
            margin: 0 auto;
            padding: 32px 20px 80px;
        }

        section {
            margin-bottom: 56px;
        }

        .section-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 24px;
        }

        .section-badge {
            width: 44px;
            height: 44px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem;
            background: var(--accent-yellow);
            box-shadow: 0 6px 14px rgba(255, 217, 61, 0.35);
        }

        .section-header h2 {
            font-size: 1.85rem;
            color: var(--text-main);
        }

        /* Hero Bölümü */
        .hero-card {
            background: var(--bg-card);
            border: 2px solid var(--border-color);
            border-radius: 32px;
            padding: 40px;
            box-shadow: var(--shadow-soft);
            display: grid;
            grid-template-columns: 1.4fr 1fr;
            gap: 32px;
            align-items: center;
            position: relative;
            overflow: hidden;
        }

        .hero-pill {
            display: inline-block;
            background: rgba(157, 141, 241, 0.16);
            color: var(--accent-lavender);
            font-weight: 700;
            font-size: 0.85rem;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 14px;
        }

        .hero-card h1 {
            font-size: 2.8rem;
            line-height: 1.15;
            margin-bottom: 14px;
        }

        .hero-card h1 span {
            color: var(--accent-coral);
        }

        .typing-box {
            font-size: 1.1rem;
            font-weight: 600;
            color: var(--text-muted);
            min-height: 32px;
            margin-bottom: 20px;
        }

        .cursor {
            display: inline-block;
            width: 3px;
            background-color: var(--accent-coral);
            animation: blink 0.8s infinite;
        }

        @keyframes blink {
            0%, 49% { opacity: 1; }
            50%, 100% { opacity: 0; }
        }

        .hero-actions {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
        }

        .btn-secondary {
            background: var(--bg-primary);
            color: var(--text-main);
            border: 2px solid var(--border-color);
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: 700;
            text-decoration: none;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
        }

        .btn-secondary:hover {
            border-color: var(--accent-coral);
            transform: translateY(-3px);
        }

        /* Etkileşimli Kimlik Kartı */
        .profile-fun-card {
            background: linear-gradient(145deg, #FFE5EC, #E2ECE9);
            border-radius: 28px;
            padding: 28px;
            text-align: center;
            color: #2D2A32;
            position: relative;
            border: 2px solid #fff;
            box-shadow: 0 14px 28px rgba(0,0,0,0.06);
        }

        body.dark-mode .profile-fun-card {
            background: linear-gradient(145deg, #2E293D, #223034);
            color: #F4F1EA;
            border-color: #3D3752;
        }

        .avatar-circle {
            width: 104px;
            height: 104px;
            margin: 0 auto 14px;
            border-radius: 50%;
            background: #fff;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3.2rem;
            box-shadow: 0 8px 20px rgba(0,0,0,0.1);
            cursor: pointer;
        }

        .avatar-circle:hover {
            transform: rotate(12deg) scale(1.08);
        }

        .bjk-badge-btn {
            margin-top: 14px;
            background: #111;
            color: #fff;
            border: 2px solid #fff;
            padding: 8px 16px;
            border-radius: 20px;
            font-weight: 700;
            font-size: 0.85rem;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .bjk-badge-btn:hover {
            transform: scale(1.06);
            background: #D90429;
        }

        /* Kart Gridleri */
        .grid-2 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 24px;
        }

        .grid-3 {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 20px;
        }

        .card {
            background: var(--bg-card);
            border: 2px solid var(--border-color);
            border-radius: 24px;
            padding: 26px;
            box-shadow: var(--shadow-soft);
        }

        .card:hover {
            transform: translateY(-6px);
            box-shadow: var(--shadow-hover);
            border-color: var(--accent-lavender);
        }

        /* Eğitim & Yetkinlikler */
        .timeline-item {
            position: relative;
            padding-left: 24px;
            border-left: 3px dashed var(--accent-coral);
            margin-bottom: 22px;
        }

        .timeline-item:last-child {
            margin-bottom: 0;
        }

        .timeline-dot {
            position: absolute;
            left: -10px;
            top: 4px;
            width: 17px;
            height: 17px;
            border-radius: 50%;
            background: var(--accent-coral);
            border: 3px solid var(--bg-card);
        }

        .tag-row {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 12px;
        }

        .tag {
            padding: 6px 14px;
            border-radius: 16px;
            font-size: 0.82rem;
            font-weight: 700;
        }

        .tag-coral { background: rgba(255, 123, 123, 0.16); color: var(--accent-coral); }
        .tag-mint { background: rgba(107, 203, 119, 0.18); color: #2E8B57; }
        body.dark-mode .tag-mint { color: #6BCB77; }
        .tag-lavender { background: rgba(157, 141, 241, 0.18); color: var(--accent-lavender); }
        .tag-yellow { background: rgba(255, 217, 61, 0.25); color: #B58900; }
        body.dark-mode .tag-yellow { color: #FFD93D; }

        /* İlerleme Çubukları */
        .skill-bar-wrap {
            margin-bottom: 16px;
        }

        .skill-bar-top {
            display: flex;
            justify-content: space-between;
            font-weight: 700;
            font-size: 0.92rem;
            margin-bottom: 6px;
        }

        .progress-track {
            width: 100%;
            height: 12px;
            background: var(--bg-primary);
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid var(--border-color);
        }

        .progress-fill {
            height: 100%;
            border-radius: 10px;
            background: linear-gradient(90deg, var(--accent-coral), var(--accent-lavender));
        }

        /* Rus Klasikleri Kitaplığı */
        .book-card {
            cursor: pointer;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }

        .book-spine {
            height: 8px;
            width: 100%;
            border-radius: 8px;
            margin-bottom: 14px;
        }

        .book-quote {
            margin-top: 14px;
            padding: 12px;
            border-radius: 14px;
            background: var(--bg-primary);
            font-style: italic;
            font-size: 0.88rem;
            display: none;
            border-left: 4px solid var(--accent-coral);
        }

        .book-card.open .book-quote {
            display: block;
            animation: fadeIn 0.35s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-6px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* İnteraktif Mini Oyun / Quiz Bölümü */
        .quiz-box {
            background: linear-gradient(135deg, rgba(157, 141, 241, 0.14), rgba(255, 176, 133, 0.16));
            border: 2px dashed var(--accent-lavender);
            border-radius: 28px;
            padding: 30px;
        }

        .quiz-options {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 12px;
            margin-top: 16px;
        }

        .quiz-btn {
            background: var(--bg-card);
            color: var(--text-main);
            border: 2px solid var(--border-color);
            padding: 12px 16px;
            border-radius: 16px;
            font-weight: 600;
            cursor: pointer;
            text-align: left;
        }

        .quiz-btn:hover {
            border-color: var(--accent-coral);
            transform: scale(1.02);
        }

        .quiz-btn.correct {
            background: #6BCB77;
            color: #fff;
            border-color: #6BCB77;
        }

        .quiz-btn.wrong {
            background: #FF7B7B;
            color: #fff;
            border-color: #FF7B7B;
        }

        /* İşaret Dili Parmak Alfabesi İnteraktif Alanı */
        .sign-demo-box {
            display: flex;
            align-items: center;
            gap: 16px;
            flex-wrap: wrap;
            margin-top: 16px;
            padding: 16px;
            background: var(--bg-primary);
            border-radius: 20px;
        }

        .sign-hand {
            font-size: 2.6rem;
            background: var(--bg-card);
            width: 68px;
            height: 68px;
            border-radius: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: var(--shadow-soft);
            cursor: pointer;
        }

        .sign-hand:hover {
            transform: scale(1.15) rotate(-8deg);
        }

        /* İletişim Bölümü */
        .contact-grid {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: 24px;
        }

        .contact-item {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px;
            background: var(--bg-primary);
            border-radius: 18px;
            margin-bottom: 12px;
            text-decoration: none;
            color: var(--text-main);
            font-weight: 600;
        }

        .contact-item:hover {
            transform: translateX(6px);
            background: rgba(255, 123, 123, 0.14);
        }

        .form-group {
            margin-bottom: 14px;
        }

        .form-group input, .form-group textarea {
            width: 100%;
            padding: 12px 16px;
            border-radius: 16px;
            border: 2px solid var(--border-color);
            background: var(--bg-primary);
            color: var(--text-main);
            font-family: inherit;
            font-size: 0.95rem;
        }

        .form-group input:focus, .form-group textarea:focus {
            outline: none;
            border-color: var(--accent-lavender);
        }

        /* Yüzen Konfeti / Kartal Parçacıkları */
        .particle {
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            font-size: 22px;
            animation: flyUp 1.6s ease-out forwards;
        }

        @keyframes flyUp {
            0% { opacity: 1; transform: translateY(0) scale(0.8) rotate(0deg); }
            100% { opacity: 0; transform: translateY(-160px) scale(1.4) rotate(25deg); }
        }

        footer {
            text-align: center;
            padding: 28px;
            color: var(--text-muted);
            font-size: 0.9rem;
            border-top: 2px dashed var(--border-color);
        }

        /* Responsive */
        @media (max-width: 780px) {
            .hero-card, .contact-grid {
                grid-template-columns: 1fr;
            }
            .hero-card h1 {
                font-size: 2.2rem;
            }
            .lamp-container {
                right: 14px;
            }
        }

        /* PDF YAZDIRMA (PRINT) STİLLERİ - HOCALAR İÇİN KUSURSUZ A4 ÇIKTI */
        @media print {
            body {
                background: #FFFFFF !important;
                color: #111111 !important;
                font-size: 11pt;
            }
            .bg-blobs, .lamp-container, header, .quiz-box, .btn-pdf, .btn-secondary, .bjk-badge-btn, form, .sign-demo-box, footer {
                display: none !important;
            }
            main {
                padding: 0 !important;
                max-width: 100% !important;
            }
            section {
                margin-bottom: 18px !important;
                break-inside: avoid;
            }
            .hero-card, .card {
                box-shadow: none !important;
                border: 1px solid #CCCCCC !important;
                padding: 16px !important;
                border-radius: 12px !important;
                background: #FFFFFF !important;
            }
            .hero-card {
                grid-template-columns: 1fr !important;
            }
            .profile-fun-card {
                display: none !important;
            }
            .book-quote {
                display: block !important;
                background: #F7F7F7 !important;
            }
            h1 { font-size: 20pt !important; }
            h2 { font-size: 14pt !important; }
        }
    </style>
</head>
<body>

    <!-- Yüzen Pastel Arka Plan -->
    <div class="bg-blobs">
        <div class="blob blob-1"></div>
        <div class="blob blob-2"></div>
        <div class="blob blob-3"></div>
    </div>

    <!-- İnteraktif Okuma Lambası (Işık Aç/Kapat) -->
    <div class="lamp-container" id="lampSwitch" title="Işığı kapatmak veya açmak için ipi çek!">
        <div class="lamp-cord"></div>
        <div class="lamp-bulb" id="lampIcon">💡</div>
        <div class="lamp-tooltip" id="lampLabel">Işığı Kapat</div>
    </div>

    <!-- Navigasyon -->
    <header>
        <nav>
            <a href="#hakkimda" class="logo">✨ Gülşah Sevil</a>
            <div class="nav-links">
                <a href="#hakkimda">Hakkımda</a>
                <a href="#egitim">Eğitim & Dil</a>
                <a href="#kitaplik">Rus Klasikleri</a>
                <a href="#etkinlik">Mini Oyun</a>
                <a href="#iletisim">İletişim</a>
                <button class="btn-pdf" onclick="downloadPDF()">📄 PDF İndir</button>
            </div>
        </nav>
    </header>

    <main>
        <!-- HAKKIMDA / HERO BÖLÜMÜ -->
        <section id="hakkimda">
            <div class="hero-card">
                <div>
                    <span class="hero-pill">🌸 Sosyal Hizmet Uzman Adayı</span>
                    <h1>Merhaba, ben <span>Gülşah Sevil!</span></h1>
                    <div class="typing-box">
                        <span id="typingText"></span><span class="cursor">|</span>
                    </div>
                    <p style="color: var(--text-muted); margin-bottom: 22px;">
                        İstanbul Sabahattin Zaim Üniversitesi <strong>Sosyal Hizmet 2. sınıf</strong> öğrencisiyim. İnsan hikayelerine dokunmayı, empati kurmayı ve toplumsal fayda üretmeyi seviyorum. Boş zamanlarımda Dostoyevski ve Tolstoy'un derin dünyalarında kayboluyor, işaret diliyle engelsiz iletişim kurmaya hazırlanıyor ve Beşiktaş maçlarında sesim kısılana kadar takımımı destekliyorum!
                    </p>
                    <div class="hero-actions">
                        <button class="btn-pdf" onclick="downloadPDF()">⬇️ Özgeçmişi PDF Olarak Kaydet</button>
                        <a href="#iletisim" class="btn-secondary">💌 Bana Ulaş</a>
                    </div>
                </div>

                <div class="profile-fun-card">
                    <div class="avatar-circle" id="avatarEmoji" onclick="celebrate(event, ['🌸','📚','🦅','🤟','✨'])" title="Bana tıkla!">
                        👩‍🎓
                    </div>
                    <h3 style="font-size: 1.4rem; margin-bottom: 4px;">Gülşah Sevil</h3>
                    <p style="font-size: 0.9rem; opacity: 0.85;">İSÜ Sosyal Hizmet • 2. Sınıf</p>
                    <div class="tag-row" style="justify-content: center; margin-top: 12px;">
                        <span class="tag tag-coral">📚 Kitap Kurdu</span>
                        <span class="tag tag-mint">🤟 İşaret Dili</span>
                        <span class="tag tag-lavender">🇬🇧 İngilizce</span>
                    </div>
                    <button class="bjk-badge-btn" id="bjkToggleBtn" onclick="toggleBeşiktaşMode(event)">
                        🦅 Karakartal Modunu Aç
                    </button>
                </div>
            </div>
        </section>

        <!-- EĞİTİM VE YETKİNLİKLER BÖLÜMÜ -->
        <section id="egitim">
            <div class="section-header">
                <div class="section-badge">🎓</div>
                <h2>Eğitim & Kişisel Gelişim</h2>
            </div>

            <div class="grid-2">
                <!-- Eğitim Zaman Çizelgesi -->
                <div class="card">
                    <h3 style="margin-bottom: 18px; color: var(--accent-coral);">Akademik & Sertifika Yolculuğum</h3>
                    
                    <div class="timeline-item">
                        <div class="timeline-dot"></div>
                        <span class="tag tag-lavender">Devam Ediyor • 2. Sınıf</span>
                        <h4 style="margin-top: 6px; font-size: 1.1rem;">İstanbul Sabahattin Zaim Üniversitesi</h4>
                        <p style="font-size: 0.92rem; color: var(--text-muted);">Sosyal Hizmet Lisans Programı — İnsan hakları, sosyal politika, birey ve toplum odaklı vaka çalışmaları üzerine akademik eğitim.</p>
                    </div>

                    <div class="timeline-item">
                        <div class="timeline-dot" style="background: var(--accent-mint);"></div>
                        <span class="tag tag-mint">⏳ Sertifikaya Son 1 Ay!</span>
                        <h4 style="margin-top: 6px; font-size: 1.1rem;">Türk İşaret Dili (TİD) Eğitimi</h4>
                        <p style="font-size: 0.92rem; color: var(--text-muted);">İşitme engelli bireylerle aracısız, doğrudan ve empatik iletişim kurabilmek amacıyla aktif eğitim alıyorum. 1 ay içinde resmi sertifikamı almaya hak kazanacağım.</p>
                    </div>

                    <div class="timeline-item">
                        <div class="timeline-dot" style="background: var(--accent-yellow);"></div>
                        <span class="tag tag-yellow">Aktif Dil Eğitimi</span>
                        <h4 style="margin-top: 6px; font-size: 1.1rem;">İngilizce Dil Kursu</h4>
                        <p style="font-size: 0.92rem; color: var(--text-muted);">Uluslararası sosyal hizmet literatürünü takip etmek ve küresel projelerde yer alabilmek için İngilizce becerilerimi düzenli olarak geliştiriyorum.</p>
                    </div>
                </div>

                <!-- Yetkinlikler ve İnteraktif İşaret Dili Köşesi -->
                <div class="card">
                    <h3 style="margin-bottom: 18px; color: var(--accent-lavender);">Yetkinlik & İletişim Becerileri</h3>
                    
                    <div class="skill-bar-wrap">
                        <div class="skill-bar-top">
                            <span>Empati & Aktif Dinleme</span>
                            <span>%98</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width: 98%;"></div>
                        </div>
                    </div>

                    <div class="skill-bar-wrap">
                        <div class="skill-bar-top">
                            <span>Türk İşaret Dili (Sertifika Aşamasında)</span>
                            <span>%90</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width: 90%; background: linear-gradient(90deg, #6BCB77, #64DFDF);"></div>
                        </div>
                    </div>

                    <div class="skill-bar-wrap">
                        <div class="skill-bar-top">
                            <span>İngilizce (Kursta Gelişim)</span>
                            <span>%75</span>
                        </div>
                        <div class="progress-track">
                            <div class="progress-fill" style="width: 75%; background: linear-gradient(90deg, #9D8DF1, #FFB085);"></div>
                        </div>
                    </div>

                    <!-- Mini İşaret Dili Etkileşimi -->
                    <div class="sign-demo-box">
                        <div class="sign-hand" onclick="showSignMessage('Merhaba! Ben Gülşah 👋')">👋</div>
                        <div class="sign-hand" onclick="showSignMessage('Seni Seviyorum / Destekliyorum 🤟')">🤟</div>
                        <div class="sign-hand" onclick="showSignMessage('Teşekkür Ederim 🙏')">🙏</div>
                        <div style="flex: 1; min-width: 160px;">
                            <strong style="font-size: 0.9rem; display: block;">🤟 İşaret Dili Köşesi</strong>
                            <span id="signResultText" style="font-size: 0.85rem; color: var(--text-muted);">El işaretlerine tıklayarak anlamlarını gör!</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- RUS KLASİKLERİ KİTAPLIĞI BÖLÜMÜ -->
        <section id="kitaplik">
            <div class="section-header">
                <div class="section-badge">📚</div>
                <h2>Rus Klasikleri Başucu Kitaplığım</h2>
            </div>
            <p style="color: var(--text-muted); margin-bottom: 20px;">
                İnsan psikolojisini en derin katmanlarıyla anlamamı sağlayan favori eserlerim. <strong>Kitap kartlarının üzerine tıklayarak</strong> sevdiğim alıntıları okuyabilirsin!
            </p>

            <div class="grid-2">
                <div class="card book-card" onclick="toggleBook(this)">
                    <div>
                        <div class="book-spine" style="background: var(--accent-coral);"></div>
                        <span class="tag tag-coral">Fyodor Dostoyevski</span>
                        <h3 style="margin-top: 8px;">Suç ve Ceza</h3>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 6px;">Vicdan, adalet ve insan ruhunun karanlık dehlizlerinden aydınlığa çıkış mücadelesi.</p>
                    </div>
                    <div class="book-quote">
                        “Acı ve ıstırap, büyük bir bilinç ve derin bir yürek için her zaman kaçınılmazdır.”
                    </div>
                </div>

                <div class="card book-card" onclick="toggleBook(this)">
                    <div>
                        <div class="book-spine" style="background: var(--accent-lavender);"></div>
                        <span class="tag tag-lavender">Fyodor Dostoyevski</span>
                        <h3 style="margin-top: 8px;">Karamazov Kardeşler</h3>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 6px;">İnanç, şüphe, aile bağları ve insan doğasının en çarpıcı felsefi sorgulaması.</p>
                    </div>
                    <div class="book-quote">
                        “Her şeyden önce kendinize yalan söylemeyin. Kendine yalan söyleyen ve kendi yalanını dinleyen kişi, ne kendinde ne de çevresinde hiçbir gerçeği ayırt edemeyecek hale gelir.”
                    </div>
                </div>

                <div class="card book-card" onclick="toggleBook(this)">
                    <div>
                        <div class="book-spine" style="background: var(--accent-mint);"></div>
                        <span class="tag tag-mint">Lev Tolstoy</span>
                        <h3 style="margin-top: 8px;">Anna Karenina</h3>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 6px;">Toplum baskısı, tutku, aile ve bireyin içsel çatışmalarının muazzam bir portresi.</p>
                    </div>
                    <div class="book-quote">
                        “Bütün mutlu aileler birbirine benzer; her mutsuz aileninse kendine özgü bir mutsuzluğu vardır.”
                    </div>
                </div>

                <div class="card book-card" onclick="toggleBook(this)">
                    <div>
                        <div class="book-spine" style="background: var(--accent-sky);"></div>
                        <span class="tag tag-yellow">Fyodor Dostoyevski</span>
                        <h3 style="margin-top: 8px;">Beyaz Geceler</h3>
                        <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 6px;">Petersburg gecelerinde yalnızlık, hayalperestlik ve saf sevginin dört gecelik naif hikayesi.</p>
                    </div>
                    <div class="book-quote">
                        “Bir dakikalık mutluluk! Bir insanın bütün ömrüne yetmez mi bu?”
                    </div>
                </div>
            </div>
        </section>

        <!-- ZİYARETÇİ ETKİNLİK ALANI: GÜLŞAH'I NE KADAR TANIDIN? -->
        <section id="etkinlik">
            <div class="section-header">
                <div class="section-badge">🎯</div>
                <h2>Mini Etkinlik: Gülşah'ı Tanı!</h2>
            </div>

            <div class="quiz-box">
                <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
                    <h3 id="quizQuestion">Soru 1/3: Gülşah'ın tuttuğu ve rengiyle gurur duyduğu futbol takımı hangisidir?</h3>
                    <span class="tag tag-coral" id="quizScoreBadge">Skor: 0 / 3</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--text-muted);" id="quizSub">Bakalım sayfamı dikkatli incelemiş misin? Doğru şıkkı seç!</p>
                
                <div class="quiz-options" id="quizOptions"></div>
                <div id="quizFeedback" style="margin-top: 16px; font-weight: 700;"></div>
            </div>
        </section>

        <!-- İLETİŞİM BÖLÜMÜ -->
        <section id="iletisim">
            <div class="section-header">
                <div class="section-badge">💌</div>
                <h2>İletişim & Bağlantılar</h2>
            </div>

            <div class="contact-grid">
                <div class="card">
                    <h3 style="margin-bottom: 14px;">Birlikte Güzel İşler Yapalım!</h3>
                    <p style="font-size: 0.92rem; color: var(--text-muted); margin-bottom: 18px;">
                        Sosyal hizmet projeleri, gönüllülük çalışmaları, kitap önerileri veya staj imkanları için bana her zaman ulaşabilirsin.
                    </p>

                    <a href="mailto:gulsah.sevil@ornekmail.com" class="contact-item">
                        <span>📧</span>
                        <div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">E-Posta Adresim</div>
                            <div>gulsah.sevil@ornekmail.com</div>
                        </div>
                    </a>

                    <div class="contact-item">
                        <span>🏫</span>
                        <div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">Üniversite & Bölüm</div>
                            <div>İstanbul Sabahattin Zaim Üni. • Sosyal Hizmet</div>
                        </div>
                    </div>

                    <div class="contact-item">
                        <span>📍</span>
                        <div>
                            <div style="font-size: 0.8rem; color: var(--text-muted);">Konum</div>
                            <div>İstanbul, Türkiye</div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3 style="margin-bottom: 14px;">Hızlı Mesaj Bırak ✨</h3>
                    <form onsubmit="handleContactSubmit(event)">
                        <div class="form-group">
                            <input type="text" id="senderName" placeholder="Adınız / Kurumunuz" required>
                        </div>
                        <div class="form-group">
                            <input type="email" id="senderEmail" placeholder="E-posta adresiniz" required>
                        </div>
                        <div class="form-group">
                            <textarea rows="3" id="senderMsg" placeholder="Mesajınız veya kitap öneriniz..." required></textarea>
                        </div>
                        <button type="submit" class="btn-pdf" style="width: 100%; justify-content: center; padding: 12px;">
                            🚀 Mesajı Gönder
                        </button>
                    </form>
                    <div id="formSuccessMsg" style="display: none; margin-top: 12px; color: var(--accent-mint); font-weight: 700; text-align: center;">
                        🎉 Harika! Mesajın Gülşah'a iletilmek üzere hazırlandı!
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <p>✨ Gülşah Sevil tarafından sevgi, empati ve bolca Rus klasiği eşliğinde tasarlandı • 2026</p>
    </footer>

    <script>
        // 1. Daktilo Efekti (Hero Alt Başlığı)
        const phrases = [
            "Sosyal Hizmet 2. Sınıf Öğrencisi 🎓",
            "Rus Klasikleri Tutkunu 📚",
            "İşaret Dili Öğrencisi (Sertifikaya 1 Ay!) 🤟",
            "Koyu Bir Beşiktaşlı 🦅",
            "İngilizce Yolcusu 🌍"
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let isDeleting = false;
        const typingEl = document.getElementById("typingText");

        function typeLoop() {
            const current = phrases[phraseIdx];
            if (isDeleting) {
                typingEl.textContent = current.substring(0, charIdx - 1);
                charIdx--;
            } else {
                typingEl.textContent = current.substring(0, charIdx + 1);
                charIdx++;
            }

            let speed = isDeleting ? 45 : 85;
            if (!isDeleting && charIdx === current.length) {
                speed = 1600;
                isDeleting = true;
            } else if (isDeleting && charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                speed = 350;
            }
            setTimeout(typeLoop, speed);
        }
        typeLoop();

        // 2. Sarkan Lamba İpi ile Işık Açma / Kapatma
        const lampSwitch = document.getElementById("lampSwitch");
        const lampIcon = document.getElementById("lampIcon");
        const lampLabel = document.getElementById("lampLabel");

        lampSwitch.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            lampIcon.textContent = isDark ? "🌙" : "💡";
            lampLabel.textContent = isDark ? "Işığı Aç" : "Işığı Kapat";
        });

        // 3. Beşiktaş Modu ve Kartal Konfetisi
        function toggleBeşiktaşMode(e) {
            document.body.classList.toggle("bjk-theme");
            const btn = document.getElementById("bjkToggleBtn");
            const isBjk = document.body.classList.contains("bjk-theme");
            btn.textContent = isBjk ? "🌸 Pastel Renklere Dön" : "🦅 Karakartal Modunu Aç";
            celebrate(e, ["🦅", "⚫", "⚪", "🏆"]);
        }

        function celebrate(e, emojis) {
            const x = e.clientX || window.innerWidth / 2;
            const y = e.clientY || window.innerHeight / 2;
            for (let i = 0; i < 12; i++) {
                const p = document.createElement("div");
                p.className = "particle";
                p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                p.style.left = (x + (Math.random() - 0.5) * 140) + "px";
                p.style.top = (y + (Math.random() - 0.5) * 60) + "px";
                document.body.appendChild(p);
                setTimeout(() => p.remove(), 1600);
            }
        }

        // 4. Kitap Kartı Alıntı Aç/Kapat
        function toggleBook(card) {
            card.classList.toggle("open");
        }

        // 5. İşaret Dili Etkileşimi
        function showSignMessage(msg) {
            document.getElementById("signResultText").textContent = msg;
        }

        // 6. PDF Olarak İndirme / Yazdırma
        function downloadPDF() {
            // Yazdırmadan önce tüm kitap alıntılarını görünür yapalım
            document.querySelectorAll(".book-card").forEach(c => c.classList.add("open"));
            window.print();
        }

        // 7. İnteraktif Mini Quiz (Gülşah'ı Tanı)
        const quizData = [
            {
                q: "Soru 1/3: Gülşah'ın tuttuğu ve rengiyle gurur duyduğu futbol takımı hangisidir?",
                options: ["Beşiktaş 🦅", "Galatasaray", "Fenerbahçe", "Trabzonspor"],
                answer: 0
            },
            {
                q: "Soru 2/3: Gülşah hangi eğitimin sertifikasını 1 ay içinde alacak?",
                options: ["Rusça", "Türk İşaret Dili 🤟", "Gitar Kursu", "Fotoğrafçılık"],
                answer: 1
            },
            {
                q: "Soru 3/3: Aşağıdakilerden hangisi Gülşah'ın favori kitap türlerinden biridir?",
                options: ["Bilim Kurgu", "Rus Klasikleri 📚", "Yemek Tarifleri", "Gezi Rehberleri"],
                answer: 1
            }
        ];

        let currentQ = 0;
        let score = 0;

        function renderQuiz() {
            const qObj = quizData[currentQ];
            document.getElementById("quizQuestion").textContent = qObj.q;
            const optionsDiv = document.getElementById("quizOptions");
            optionsDiv.innerHTML = "";
            document.getElementById("quizFeedback").textContent = "";

            qObj.options.forEach((opt, idx) => {
                const btn = document.createElement("button");
                btn.className = "quiz-btn";
                btn.textContent = opt;
                btn.onclick = (e) => checkAnswer(idx, btn, e);
                optionsDiv.appendChild(btn);
            });
        }

        function checkAnswer(selectedIdx, btn, e) {
            const qObj = quizData[currentQ];
            const allBtns = document.querySelectorAll(".quiz-btn");
            allBtns.forEach(b => b.disabled = true);

            if (selectedIdx === qObj.answer) {
                btn.classList.add("correct");
                score++;
                document.getElementById("quizScoreBadge").textContent = `Skor: ${score} / 3`;
                document.getElementById("quizFeedback").textContent = "🎉 Harikasın! Tam isabet!";
                celebrate(e, ["🎉", "✨", "🌸"]);
            } else {
                btn.classList.add("wrong");
                allBtns[qObj.answer].classList.add("correct");
                document.getElementById("quizFeedback").textContent = "😅 Küçük bir ipucu: Yukarıdaki bölümlerde gizli!";
            }

            setTimeout(() => {
                currentQ++;
                if (currentQ < quizData.length) {
                    renderQuiz();
                } else {
                    document.getElementById("quizQuestion").textContent = `🏆 Tebrikler! Testi ${score}/3 skorla tamamladın!`;
                    document.getElementById("quizSub").textContent = "Gülşah'ı yakından tanıdığın için teşekkürler.";
                    document.getElementById("quizOptions").innerHTML = `<button class="btn-secondary" onclick="resetQuiz()">🔄 Tekrar Oyna</button>`;
                    document.getElementById("quizFeedback").textContent = "";
                }
            }, 1400);
        }

        function resetQuiz() {
            currentQ = 0;
            score = 0;
            document.getElementById("quizScoreBadge").textContent = "Skor: 0 / 3";
            document.getElementById("quizSub").textContent = "Bakalım sayfamı dikkatli incelemiş misin? Doğru şıkkı seç!";
            renderQuiz();
        }
        renderQuiz();

        // 8. İletişim Formu Gönderimi
        function handleContactSubmit(e) {
            e.preventDefault();
            document.getElementById("formSuccessMsg").style.display = "block";
            celebrate(e, ["💌", "🌸", "✨"]);
            e.target.reset();
        }
    </script>
</body>
</html>
