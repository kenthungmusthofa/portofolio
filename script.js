/* ==========================================================================
   PORTOFOLIO HAIKAL FADHILI — INTERAKTIVITAS & SISTEM LIQUID GLASS
   ========================================================================== */

/**
 * KONFIGURASI UTAMA PORTOFOLIO (MUDAH DIEDIT)
 * Ubah alamat email, nomor WhatsApp (opsional), dan daftar proyek tambahan
 * langsung pada objek PORTFOLIO_CONFIG di bawah ini.
 */
const PORTFOLIO_CONFIG = {
  profile: {
    name: "Haikal Fadhili",
    roles: [
      "Web Developer & UI Designer",
      "Frontend Developer",
      "Pembuat Aplikasi Web",
    ],
    email: "haikalfadhili86@gmail.com", // Ganti dengan alamat email aktif Anda
    whatsappNumber: "", // Isi format internasional tanpa '+' (contoh: "6281234567890") jika ingin kirim form via WA
    githubUrl: "https://github.com/kenthungmusthofa",
    photoUrl: "./assets/haikal-photo.jpg", // Foto utama Haikal
    alterPhotoUrl: "./assets/haikal-perubahan.jpg", // Foto perubahan (Alter Ego)
  },

  featuredProject: {
    id: "pencatat-keuangan",
    badge: "Proyek Utama · Aplikasi Web (PWA)",
    title: "Pencatat Keuangan",
    logoUrl: "./assets/logos/pencatat-keuangan.svg",
    domain: "pencatatkeuangan.pages.dev",
    desc:
      "Aplikasi pencatat pemasukan dan pengeluaran harian dalam Rupiah yang saya bangun agar ringan dan praktis dipakai sehari-hari. Tidak membutuhkan registrasi akun, seluruh data tersimpan langsung di perangkat pengguna, bisa dipasang ke layar utama HP layaknya aplikasi native, dan tetap berjalan penuh saat offline.",
    features: [
      "Ringkasan Hari Ini: melihat saldo terkini secara langsung, grafik pengeluaran 7 hari terakhir, pembagian kategori bulanan, serta indikator sisa jatah belanja harian.",
      "Riwayat & Pencarian Cepat: mencari transaksi berdasarkan catatan, menyaring pemasukan atau pengeluaran per bulan dan tahun, lengkap dengan subtotal harian.",
      "Kustomisasi Tampilan: mendukung mode terang/gelap, 3 pilihan gaya kaca (Clear, Frosted, Blur), serta 4 suasana warna latar (Lautan, Hutan, Senja, Malam).",
      "Penyimpanan Aman & Cadangan Data: aman dibuka di beberapa tab sekaligus berkat Web Locks API, mendukung mode offline lewat Service Worker, serta dilengkapi fitur ekspor/impor file cadangan JSON.",
    ],
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript ES Modules",
      "PWA & Service Worker",
      "Web Locks API",
    ],
    liveUrl: "https://pencatatkeuangan.pages.dev/#/hari-ini",
    liveLabel: "Buka Aplikasi",
    repoUrl: "https://github.com/kenthungmusthofa/pencatatkeuangan",
  },

  // Daftar proyek lainnya
  additionalProjects: [
    {
      id: "hapus-latar",
      category: "foto",
      slotLabel: "01 · FOTO & AI",
      codeHint: "AI di browser · tanpa upload · PNG transparan",
      badge: "Foto & Desain · Penghapus Latar",
      title: "HapusLatar — Penghapus Latar Foto",
      logoUrl: "./assets/logos/hapus-latar.svg",
      domain: "hapuslatar.pages.dev",
      tintA: "#6e5ff6",
      tintB: "#251e5e",
      summary:
        "Menghapus background foto langsung di browser dengan pilihan mode AI otomatis untuk foto kompleks dan mode warna polos untuk pas foto atau foto produk.",
      desc:
        "Aplikasi web sederhana untuk menghapus latar belakang gambar tanpa perlu mengunggah foto ke server mana pun. Tersedia dua mode: Hapus Cerdas menggunakan model AI RMBG-1.4 yang dijalankan langsung di browser, serta Latar Warna Polos yang cepat untuk pas foto atau foto produk berlatar satu warna.",
      features: [
        "Mode Hapus Cerdas (AI): menggunakan model segmentasi RMBG-1.4 di browser untuk memisahkan objek orang, produk, atau hewan dari latar yang ramai.",
        "Mode Latar Warna Polos: mendeteksi warna tepi gambar secara otomatis dengan pengaturan toleransi dan penghalus tepi agar potongan tetap rapi.",
        "Aman untuk Warna Serupa: penghapusan warna polos bekerja dari tepi luar sehingga warna senada di bagian dalam objek tidak ikut hilang.",
        "Pratinjau Sebelum/Sesudah: dilengkapi penggeser perbandingan, tempel gambar langsung (Ctrl+V), drag & drop, dan unduh hasil PNG transparan.",
        "Privasi Terjaga: seluruh pemrosesan dilakukan di perangkat pengguna sehingga foto pribadi tidak pernah dikirim ke server luar.",
      ],
      tech: ["Transformers.js", "ONNX Runtime Web", "Canvas API", "Vanilla JS"],
      liveUrl: "https://hapuslatar.pages.dev/",
      liveLabel: "Buka HapusLatar",
      repoUrl: "https://github.com/kenthungmusthofa/remove-bg",
    },
    {
      id: "kaca-carousel",
      category: "foto",
      slotLabel: "02 · STUDIO DESAIN",
      codeHint: "8 template · geser & zoom · ekspor PNG 1080p",
      badge: "Foto & Desain · Studio Carousel",
      title: "KacaCarousel — Studio Carousel Foto",
      logoUrl: "./assets/logos/kaca-carousel.svg",
      domain: "kacacarousel.pages.dev",
      tintA: "#e84c7c",
      tintB: "#5c0e2c",
      summary:
        "Alat pembuat slide carousel Instagram dengan 8 pilihan tata letak (4, 5, dan 6 foto), lengkap dengan pengaturan posisi foto, warna, teks, dan unduh PNG 1080p.",
      desc:
        "Studio desain carousel foto berbasis Canvas 2D untuk menyusun postingan multi-slide yang menyambung rapi. Pengguna cukup memilih satu dari 8 template, memasukkan foto, menggeser atau memperbesar fokus langsung di kanvas, menyesuaikan warna dan judul, lalu mengunduh hasilnya dalam resolusi 1080p.",
      features: [
        "8 Pilihan Tata Letak: mencakup 3 template 4 foto, 2 template 5 foto, dan 3 template 6 foto—mulai dari gaya panorama menyambung, bingkai polaroid, pita film, hingga grid Bento.",
        "Edit Langsung di Kanvas: unggah banyak foto sekaligus, geser posisi foto dengan mouse atau sentuhan, zoom, putar, cerminkan, dan tukar urutan foto dengan mudah.",
        "Pengaturan Warna & Tipografi: tersedia preset filter foto, pilihan warna latar kanvas, gaya huruf, serta ukuran Potret 4:5 (1080×1350) atau Persegi 1:1 (1080×1080).",
        "Unduh Fleksibel: lihat pratinjau per slide atau utuh menyambung, lalu unduh semua slide sekaligus, satu slide saja, atau gambar panorama utuh.",
      ],
      tech: ["HTML5 Canvas 2D", "Custom Layout Engine", "Drag & Zoom UI", "Vanilla JS"],
      liveUrl: "https://kacacarousel.pages.dev/",
      liveLabel: "Buka KacaCarousel",
      repoUrl: "https://github.com/kenthungmusthofa/Carousel",
    },
    {
      id: "pindai-kaca",
      category: "dokumen",
      slotLabel: "03 · PEMINDAI DOKUMEN",
      codeHint: "pelurus 4 sudut · pembersih bayangan · PDF",
      badge: "Dokumen & Acara · Scanner PDF",
      title: "PindaiKaca — Pemindai Dokumen & PDF",
      logoUrl: "./assets/logos/pindai-kaca.svg",
      domain: "pindaikaca.pages.dev",
      tintA: "#1fa2e0",
      tintB: "#0a3659",
      summary:
        "Mengubah foto kertas, KTP, atau struk yang miring dan berbayang menjadi dokumen rata dan bersih, lengkap dengan fitur tanda tangan dan ekspor PDF multi-halaman.",
      desc:
        "Aplikasi pemindai dokumen yang bekerja langsung dari browser HP atau laptop. Foto dokumen yang diambil miring akan dideteksi sudutnya, diluruskan perspektifnya, dan dibersihkan bayangannya agar tampak tajam seperti hasil scan, lalu bisa digabung menjadi satu file PDF.",
      features: [
        "Pelurusan Perspektif 4 Sudut: mendeteksi tepi kertas otomatis dengan 4 titik sudut yang bisa digeser manual menggunakan bantuan kaca pembesar presisi.",
        "Pembersih Bayangan Kertas: tersedia filter Magic Color (latar putih bersih dengan tulisan/stempel tetap berwarna), Hitam-Putih tajam, Abu-abu, dan Warna Asli.",
        "Kamera Langsung & Banyak Halaman: memotret langsung dari kamera perangkat atau mengunggah beberapa foto sekaligus untuk disusun berurutan.",
        "Tanda Tangan & Ekspor PDF: membubuhkan tanda tangan langsung di atas halaman, memilih ukuran kertas (A4, F4, Letter, KTP, Struk), dan mengunduh PDF tanpa watermark.",
      ],
      tech: [
        "Perspective Transform",
        "Image Filtering",
        "PDF Generator",
        "WebRTC Camera",
      ],
      liveUrl: "https://pindaikaca.pages.dev/",
      liveLabel: "Buka PindaiKaca",
      repoUrl: "https://github.com/kenthungmusthofa/document-scanner",
    },
    {
      id: "kaca-rundown",
      category: "dokumen",
      slotLabel: "04 · PRODUKTIVITAS ACARA",
      codeHint: "hitung jam otomatis · 3 template · salin ke Word",
      badge: "Dokumen & Acara · Pembuat Rundown",
      title: "KacaRundown — Pembuat Rundown Acara",
      logoUrl: "./assets/logos/kaca-rundown.svg",
      domain: "kacarundown.pages.dev",
      tintA: "#df880b",
      tintB: "#562307",
      summary:
        "Membuat tabel susunan acara dengan hitung jam otomatis, 3 gaya template, pengaturan kolom fleksibel, dan salin-tempel rapi langsung ke Microsoft Word.",
      desc:
        "Aplikasi untuk menyusun rundown kepanitiaan, seminar, atau acara EO tanpa repot merapikan garis dan gabung sel manual di Word. Cukup isi jam mulai dan durasi tiap sesi, pilih gaya tabel serta ukuran kertas, lalu salin tabelnya langsung ke Microsoft Word atau unduh sebagai file .doc.",
      features: [
        "3 Gaya Template: format Resmi Kepanitiaan & Kampus, Seminar & Korporat, serta Cue Sheet Panggung EO.",
        "Hitung Waktu Otomatis: rentang jam setiap kegiatan terhitung otomatis dari durasi menitnya, dan rincian sub-kegiatan bisa dipecah rapi cukup dengan menekan Enter.",
        "Kolom & Multi-Hari Fleksibel: bebas menambah atau mengurutkan kolom (PIC, Lokasi, Perlengkapan, Pemateri) serta membagi acara ke beberapa sesi atau hari.",
        "Siap Tempel ke Word & Cetak: mendukung ukuran A4, F4, dan Letter dengan pilihan margin standar kampus/kantor, salin 1 klik ke Word, unduh .doc, atau cetak PDF.",
      ],
      tech: [
        "Word Clipboard HTML",
        "Auto-Time Calculator",
        "Dynamic Table UI",
        "Vanilla JS",
      ],
      liveUrl: "https://kacarundown.pages.dev/",
      liveLabel: "Buka KacaRundown",
      repoUrl: "https://github.com/kenthungmusthofa/rundown-template",
    },
    {
      id: "cari-preset",
      category: "foto",
      slotLabel: "05 · PRESET & XML",
      codeHint: "TikTok & YouTube · caption, bio, komentar",
      badge: "Media & Desain · Pencari Preset Video",
      title: "CariPreset — Pencari Preset 5 MB & XML",
      logoUrl: "./assets/logos/cari-preset.svg",
      domain: "caripreset.pages.dev",
      tintA: "#11acc8",
      tintB: "#291d66",
      summary:
        "Mencari tautan preset Alight Motion (di bawah 5 MB) dan file XML otomatis dari caption, bio kreator, serta komentar pada video TikTok atau YouTube.",
      desc:
        "Aplikasi web untuk mempermudah editor video menemukan tautan preset Alight Motion (5 MB) maupun file XML dari video TikTok atau YouTube tanpa perlu menyalin manual satu per satu. Cukup tempel link video, lalu sistem memindai caption, bio, dan komentar serta menyajikannya dalam daftar kartu siap salin atau buka.",
      features: [
        "Tempel Cepat dari Clipboard: tersedia kolom link dengan deteksi otomatis platform (TikTok / YouTube) serta tombol Tempel sekali klik.",
        "Pemindaian 3 Sumber Video: mengekstrak tautan dari caption/deskripsi video, bio profil/channel kreator (termasuk halaman Link-in-Bio publik), serta komentar kreator yang di-pin.",
        "Klasifikasi Cerdas Preset vs XML: menormalisasi huruf bergaya Unicode, membuka tautan pemendek (shortener), dan memberi label jelas antara Preset (5 MB) dan file XML.",
        "Kartu Hasil & Umpan Balik Lengkap: dilengkapi filter kategori hasil, tombol Salin & Buka di setiap kartu, indikator pemindaian (loading state), pesan preset tidak ditemukan, serta validasi link tidak valid.",
      ],
      tech: [
        "Cloudflare Pages Functions",
        "PHP cURL Multi",
        "Unicode Link Parser",
        "Liquid Glass UI",
      ],
      liveUrl: "https://caripreset.pages.dev/",
      localUrl: "../caripreset/",
      localTestHost: "caripreset.test",
      liveLabel: "Buka CariPreset",
      repoUrl: "https://github.com/kenthungmusthofa/caripreset",
    },
    {
      id: "sang-vibecoder",
      category: "dokumen",
      cardStyle: "variant-soft-3d",
      slotLabel: "06 · AI PRD STUDIO · 3D SOFT",
      codeHint: "Robot Vibo AI · 7 bagian berantai · PRD.md",
      badge: "3D Soft Realism · AI PRD & Vibe-Coding Studio",
      title: "Sang VIBEcoder — Pembuat PRD.md Dipandu Robot AI",
      logoUrl: "./assets/logos/sang-vibecoder.svg",
      domain: "sangvibecoder.pages.dev",
      tintA: "#3B2BD9",
      tintB: "#F2A93B",
      summary:
        "Studio pembuat dokumen PRD.md berdesain 3D Soft Realism untuk orang awam: dipandu Robot Kecil AI Vibo yang mendetailkan ketikan singkat & memberi saran berantai antar langkah hingga siap untuk vibe coding.",
      desc:
        "Berbeda gaya visual dari seri Liquid Glass, Sang VIBEcoder mengusung estetika 3D Soft Realism (permukaan taktil krem hangat, bola 3D indigo-madu, dan tombol pil timbul). Dirancang agar pengguna non-teknis cukup menceritakan ide aplikasi dengan bahasa sehari-hari dalam 7 langkah, dibimbing langsung oleh Robot Kecil AI bernama Vibo hingga menjadi file PRD.md matang siap bangun.",
      features: [
        "Robot Kecil Pemandu AI (Vibo): mendampingi pengguna awam di setiap langkah dengan penjelasan bahasa santai, 3 inspirasi ide kontekstual, dan kotak tanya-jawab langsung.",
        "Analisis & Detailkan Ketikan Singkat: pengguna cukup mengetik 1 kalimat kasar, lalu AI menganalisis dan mengembangkannya menjadi spesifikasi produk yang tajam.",
        "Saran Otomatis Berantai (Langkah 1 → 7): saat berpindah langkah, Vibo otomatis membaca jawaban sebelumnya dan menyodorkan saran yang langsung nyambung.",
        "Markdown Siap Vibe Coding: menghasilkan dokumen PRD.md lengkap dengan User Stories, Functional Requirements, Scope, serta Panduan Eksekusi Vibe Coding + revisi AI live streaming.",
      ],
      tech: [
        "3D Soft Realism UI",
        "Gemini 3.5 SSE Stream",
        "Cloudflare Pages Functions",
        "Zero-XSS Markdown",
      ],
      liveUrl: "https://sangvibecoder.pages.dev/",
      localUrl: "../sang-vibecoder/public/",
      localTestHost: "sang-vibecoder.test",
      liveLabel: "Buka Sang VIBEcoder",
      repoUrl: "https://github.com/kenthungmusthofa/sang-vibecoder",
    },
    {
      id: "instagram-grid",
      category: "foto",
      slotLabel: "07 · PEMOTONG GRID & HD",
      codeHint: "grid 3, 6, 9 · rasio 4:5 & 1:1 · Enhance HD",
      badge: "Foto & Desain · Pemotong Grid Instagram",
      title: "Instagram-Grid — Pemotong Foto Grid & Enhance HD",
      logoUrl: "./assets/logos/instagram-grid.svg",
      domain: "instagram-grid.pages.dev",
      tintA: "#1496ad",
      tintB: "#072733",
      summary:
        "Memotong satu foto besar menjadi 3, 6, atau 9 bagian yang menyambung rapi di profil Instagram (rasio 4:5 terbaru & 1:1), lengkap dengan penjaga resolusi asli dan pilihan Enhance to HD.",
      desc:
        "Studio pemotong foto grid profil Instagram yang berjalan 100% lokal di browser. Pengguna cukup mengunggah satu foto besar, memilih susunan 3 (3x1), 6 (3x2), atau 9 (3x3) bagian pada rasio profil 4:5 maupun 1:1, menjaga resolusi piksel aslinya tetap utuh, serta mengaktifkan Enhance HD bila foto kurang tajam sebelum mengunduh paket .ZIP lengkap dengan urutan unggah anti-terbalik.",
      features: [
        "Grid 3, 6, & 9 Bagian Menyambung: mendukung rasio keping 4:5 potret profil Instagram terbaru maupun 1:1 persegi klasik, dilengkapi simulasi tampilan kisi profil 3 kolom.",
        "Jaga Resolusi Tetap Utuh: memotong langsung dari piksel asli foto tanpa penurunan kualitas (PNG lossless atau JPG 95%), disertai opsi kunci standar tajam Instagram 1080 px dan Ultra HD 1440 px.",
        "Dua Mesin Enhance to HD Opsional: tersedia Smart HD Filter Cepat (Web Worker lokal untuk denoise permukaan, unsharp mask luminansi, & mikro-kontras) serta AI Super-Resolution 2x (WebGL RDN DIV2K) dengan penggeser perbandingan Before/After 200%.",
        "Urutan Unggah Anti-Terbalik & Arsip .ZIP Luring: setiap potongan diberi nomor giliran posting (#1 dari kanan-bawah hingga terakhir di kiri-atas) dan dikemas ke .ZIP bersama panduan teks urutan unggah.",
      ],
      tech: [
        "WebGL RDN 2x AI",
        "Web Worker HD Filter",
        "Canvas 2D Slicer",
        "Offline ZIP Builder",
      ],
      liveUrl: "https://instagram-grid.pages.dev/",
      localUrl: "../ig_grid/",
      localTestHost: "ig_grid.test",
      liveLabel: "Buka Instagram-Grid",
      repoUrl: "https://github.com/kenthungmusthofa/instagram-grid",
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const STORAGE_KEY = "hf-tampilan";
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mediaReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mediaFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const mediaMobileGpu = window.matchMedia("(hover: none), (pointer: coarse), (max-width: 900px)");

  // Tahun otomatis pada footer
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sinkronisasi sumber foto utama & foto perubahan dari PORTFOLIO_CONFIG
  if (PORTFOLIO_CONFIG.profile.photoUrl) {
    document.querySelectorAll("[data-profile-photo]").forEach((img) => {
      img.setAttribute("src", PORTFOLIO_CONFIG.profile.photoUrl);
    });
  }
  if (PORTFOLIO_CONFIG.profile.alterPhotoUrl) {
    document.querySelectorAll("[data-alter-photo]").forEach((img) => {
      img.setAttribute("src", PORTFOLIO_CONFIG.profile.alterPhotoUrl);
    });
  }

  // =========================================================================
  // 1. TOAST NOTIFIKASI KAPSUL
  // =========================================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  // =========================================================================
  // 2. MESIN TAMPILAN LIQUID GLASS (TEMA, GAYA KACA, ATMOSFER, & GERAK)
  // =========================================================================
  const dukungRefraksi = () => {
    if (mediaMobileGpu.matches) return false;
    if (typeof CSS === "undefined" || !CSS.supports?.("backdrop-filter", "url(#refraksi)")) {
      return false;
    }
    const ua = navigator.userAgent || "";
    if (/Firefox\/|FxiOS\//.test(ua)) return false;
    return Boolean(window.chrome) || /Chrome\/|Chromium\/|CriOS\/|Edg\//.test(ua);
  };

  const perangkatLemah = () => {
    if (mediaMobileGpu.matches) return true;
    const cores = navigator.hardwareConcurrency;
    const mem = navigator.deviceMemory;
    return (typeof cores === "number" && cores <= 4) || (typeof mem === "number" && mem <= 4);
  };

  const loadPrefs = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        tema: ["otomatis", "terang", "gelap"].includes(parsed.tema) ? parsed.tema : "otomatis",
        kaca: ["otomatis", "clear", "frosted", "blur"].includes(parsed.kaca) ? parsed.kaca : "otomatis",
        latar: ["lautan", "hutan", "senja", "malam"].includes(parsed.latar) ? parsed.latar : "lautan",
        gerak: parsed.gerak === "jeda" ? "jeda" : "aktif",
      };
    } catch {
      return { tema: "otomatis", kaca: "otomatis", latar: "lautan", gerak: "aktif" };
    }
  };

  let prefs = loadPrefs();
  let previewThemeManual = false;
  let previewTheme = root.dataset.tema === "terang" ? "terang" : "gelap";

  const savePrefs = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Abaikan jika penyimpanan dibatasi browser
    }
  };

  const formatInfoKaca = (pilihan, aktif, refraksi, lemah) => {
    if (pilihan === "otomatis") {
      if (lemah) return "Mode hemat daya: memakai kaca Blur ringan.";
      return refraksi
        ? "Aktif: Clear bening dengan refraksi cahaya di tepi kaca."
        : "Aktif: Blur lembut (refraksi SVG khusus browser Chromium).";
    }
    if (pilihan === "clear" && !refraksi) {
      return "Browser non-Chromium: Clear memakai kaca bening blur halus.";
    }
    if (aktif === "clear") return "Aktif: Clear bening dengan refraksi optik tepi.";
    if (aktif === "frosted") return "Aktif: Frosted buram pekat berbutir halus.";
    return "Aktif: Blur lembut bernuansa hangat.";
  };

  const syncStudioInputs = () => {
    document.querySelectorAll('input[name="hf-tema"]').forEach((el) => {
      el.checked = el.value === prefs.tema;
    });
    document.querySelectorAll('input[name="hf-kaca"]').forEach((el) => {
      el.checked = el.value === prefs.kaca;
    });
    document.querySelectorAll('input[name="hf-latar"]').forEach((el) => {
      el.checked = el.value === prefs.latar;
    });
    const motionBtn = document.getElementById("toggleMotionBtn");
    if (motionBtn) {
      motionBtn.textContent = prefs.gerak === "jeda" ? "Lanjutkan animasi latar" : "Jeda animasi latar";
    }
  };

  const applyAppearance = () => {
    const isManualTheme = prefs.tema === "terang" || prefs.tema === "gelap";
    const resolvedTema = isManualTheme ? prefs.tema : mediaDark.matches ? "gelap" : "terang";
    const lemah = perangkatLemah();
    const refraksi = dukungRefraksi();

    root.dataset.tema = resolvedTema;
    root.dataset.latar = prefs.latar;

    if (lemah) root.dataset.ringan = "ya";
    else delete root.dataset.ringan;

    const kacaAktif =
      prefs.kaca === "otomatis"
        ? lemah
          ? "blur"
          : refraksi
            ? "clear"
            : "blur"
        : prefs.kaca;

    root.dataset.kaca = kacaAktif;
    root.dataset.refraksi = refraksi && !(lemah && prefs.kaca === "otomatis") ? "ya" : "tidak";

    if (prefs.gerak === "jeda") root.dataset.gerak = "jeda";
    else delete root.dataset.gerak;

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      const bgVal = getComputedStyle(root).getPropertyValue("--bg").trim();
      if (bgVal) metaTheme.content = bgVal;
    }

    const infoEl = document.getElementById("info-kaca");
    if (infoEl) {
      infoEl.textContent = formatInfoKaca(prefs.kaca, kacaAktif, refraksi, lemah);
    }

    if (!previewThemeManual) {
      previewTheme = resolvedTema;
      updateFeaturedPreview(false);
    }

    syncStudioInputs();
  };

  mediaDark.addEventListener?.("change", () => {
    if (prefs.tema === "otomatis") applyAppearance();
  });

  // Tombol cepat Matahari / Bulan di navbar
  const themeQuickBtn = document.getElementById("themeQuickBtn");
  themeQuickBtn?.addEventListener("click", () => {
    const currentResolved = root.dataset.tema === "gelap" ? "gelap" : "terang";
    prefs.tema = currentResolved === "gelap" ? "terang" : "gelap";
    savePrefs();
    applyAppearance();
    showToast(`Mode ${prefs.tema === "gelap" ? "Gelap" : "Terang"} diaktifkan`);
  });

  // Popover Studio Liquid Glass
  const studioToggleBtn = document.getElementById("studioToggleBtn");
  const heroStudioTrigger = document.getElementById("heroStudioTrigger");
  const studioPopover = document.getElementById("studioPopover");
  const studioCloseBtn = document.getElementById("studioCloseBtn");

  const setStudioOpen = (open) => {
    if (!studioPopover || !studioToggleBtn) return;
    studioPopover.hidden = !open;
    studioToggleBtn.setAttribute("aria-expanded", String(open));
  };

  studioToggleBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    setStudioOpen(studioPopover.hidden);
  });

  heroStudioTrigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStudioOpen(true);
  });

  studioCloseBtn?.addEventListener("click", () => setStudioOpen(false));

  document.addEventListener("click", (e) => {
    if (!studioPopover || studioPopover.hidden) return;
    if (!studioPopover.contains(e.target) && !studioToggleBtn?.contains(e.target)) {
      setStudioOpen(false);
    }
  });

  document.querySelectorAll('input[name="hf-tema"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.tema = input.value;
      savePrefs();
      applyAppearance();
    });
  });

  document.querySelectorAll('input[name="hf-kaca"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.kaca = input.value;
      savePrefs();
      applyAppearance();
    });
  });

  document.querySelectorAll('input[name="hf-latar"]').forEach((input) => {
    input.addEventListener("change", () => {
      prefs.latar = input.value;
      savePrefs();
      applyAppearance();
    });
  });

  // Jeda / lanjutkan animasi latar
  const toggleMotionBtn = document.getElementById("toggleMotionBtn");
  toggleMotionBtn?.addEventListener("click", () => {
    prefs.gerak = prefs.gerak === "jeda" ? "aktif" : "jeda";
    savePrefs();
    applyAppearance();
    showToast(prefs.gerak === "jeda" ? "Animasi latar dijeda" : "Animasi latar dilanjutkan");
  });

  // =========================================================================
  // 3. SOROTAN CAHAYA SPEKULAR MENGIKUTI POINTER PADA PANEL .glass
  // =========================================================================
  if (mediaFinePointer.matches) {
    let activeGlass = null;
    let rafPointer = 0;
    let px = 0;
    let py = 0;

    document.addEventListener(
      "pointermove",
      (e) => {
        const panel = e.target.closest?.(".glass");
        if (!panel) return;
        activeGlass = panel;
        px = e.clientX;
        py = e.clientY;
        if (rafPointer) return;
        rafPointer = requestAnimationFrame(() => {
          rafPointer = 0;
          if (!activeGlass) return;
          const r = activeGlass.getBoundingClientRect();
          activeGlass.style.setProperty("--mx", `${(px - r.left).toFixed(1)}px`);
          activeGlass.style.setProperty("--my", `${(py - r.top).toFixed(1)}px`);
        });
      },
      { passive: true }
    );
  }

  // =========================================================================
  // 4. PROGRES SCROLL, PARALLAX BENTUK REFRAKSI, & INDIKATOR NAV MELUNCUR
  //    (Bebas layout thrashing: metrik di-cache & di-throttle requestAnimationFrame)
  // =========================================================================
  const scrollProgressEl = document.getElementById("scrollProgress");
  const parallaxLayers = document.querySelectorAll(".parallax-layer");
  const trackedSections = ["tentang", "karya", "keahlian", "kontak"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navContainers = [
    document.getElementById("desktopNav"),
    document.getElementById("mobileNav"),
  ].filter(Boolean);

  let cachedMaxScroll = 1;
  let cachedViewportH = window.innerHeight || 760;
  let cachedSectionOffsets = [];
  let lastActiveSecId = null;

  const refreshScrollMetrics = () => {
    cachedViewportH = window.innerHeight || 760;
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedViewportH);
    cachedSectionOffsets = trackedSections.map((sec) => ({ id: sec.id, top: sec.offsetTop }));
  };

  const applyScrollFrame = () => {
    const scrollY = window.scrollY;
    const ratio = Math.min(1, Math.max(0, scrollY / cachedMaxScroll));

    if (scrollProgressEl) {
      scrollProgressEl.style.setProperty("--scroll-p", ratio.toFixed(4));
    }

    if (mediaFinePointer.matches && !mediaReduceMotion.matches && prefs.gerak !== "jeda") {
      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0");
        layer.style.transform = `translate3d(0, ${(scrollY * depth).toFixed(1)}px, 0)`;
      });
    }

    let activeSecId = "";
    const probeY = scrollY + cachedViewportH * 0.34;
    for (let i = 0; i < cachedSectionOffsets.length; i++) {
      if (probeY >= cachedSectionOffsets[i].top) {
        activeSecId = cachedSectionOffsets[i].id;
      }
    }

    if (activeSecId !== lastActiveSecId) {
      lastActiveSecId = activeSecId;
      navContainers.forEach((nav) => {
        const links = [...nav.querySelectorAll("a[data-sec]")];
        const idx = links.findIndex((a) => a.dataset.sec === activeSecId);
        links.forEach((a, i) => {
          if (i === idx) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
        if (idx >= 0) {
          nav.style.setProperty("--indeks", String(idx));
          nav.dataset.aktif = "ya";
        } else {
          delete nav.dataset.aktif;
        }
      });
    }
  };

  let scrollRaf = 0;
  const updateScrollState = () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      applyScrollFrame();
    });
  };

  refreshScrollMetrics();
  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    refreshScrollMetrics();
    updateScrollState();
  });
  if ("ResizeObserver" in window) {
    new ResizeObserver(() => {
      refreshScrollMetrics();
    }).observe(document.body);
  }

  // =========================================================================
  // 5. EFEK KETIK PERAN DINAMIS PADA HERO
  // =========================================================================
  const typingEl = document.getElementById("typingRole");
  const roles = PORTFOLIO_CONFIG.profile.roles;

  if (typingEl && roles.length > 0 && !mediaReduceMotion.matches) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tickTyping = () => {
      const current = roles[roleIdx];
      if (deleting) {
        charIdx--;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          window.setTimeout(tickTyping, 340);
          return;
        }
        window.setTimeout(tickTyping, 36);
      } else {
        charIdx++;
        typingEl.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          window.setTimeout(tickTyping, 2100);
          return;
        }
        window.setTimeout(tickTyping, 68);
      }
    };

    window.setTimeout(tickTyping, 2200);
  }

  // =========================================================================
  // 6. KARTU CREATOR PASS 3D DENGAN SIMULASI FISIKA TALI VERLET
  // =========================================================================
  const heroSection = document.getElementById("beranda");
  const lanyardStage = document.getElementById("lanyardStage");
  const lanyardRig = document.getElementById("lanyardRig");
  const idCard = document.getElementById("idCard");
  const idCardPhotoWrap = document.getElementById("idCardPhotoWrap");
  const idPassLabel = document.getElementById("idPassLabel");
  const idSerialLabel = document.getElementById("idSerialLabel");
  const idPhotoHintText = document.getElementById("idPhotoHintText");
  const pathShadow = document.getElementById("lanyardPathShadow");
  const pathBody = document.getElementById("lanyardPathBody");
  const pathAccent = document.getElementById("lanyardPathAccent");
  let toggleCardAlterMode = null;

  if (heroSection && lanyardStage && lanyardRig && idCard && pathBody) {
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    const NODE_COUNT = 9;
    const SEG_LEN = 15;
    const GRAVITY = 0.66;
    const AIR_DRAG = 0.986;

    const idLens = {
      x: 118,
      y: 94,
      tx: 118,
      ty: 94,
      r: 0,
      tr: 0,
      hovering: false,
      full: false,
    };

    const syncIdCardModeUi = () => {
      idCard.classList.toggle("is-transformed", idLens.full);
      idCard.setAttribute("aria-pressed", String(idLens.full));
      if (idPassLabel) idPassLabel.textContent = idLens.full ? "SYMBIOTE PASS" : "CREATOR PASS";
      if (idSerialLabel) idSerialLabel.textContent = idLens.full ? "SP // 02" : "HF // 01";
      const actWord = mediaFinePointer.matches ? "Klik" : "Ketuk";
      if (idPhotoHintText) idPhotoHintText.textContent = idLens.full ? `${actWord}: Asli` : `${actWord}: Ubah`;
    };

    const stageCaptionEl = document.getElementById("stageCaption");
    const syncTouchCopy = () => {
      syncIdCardModeUi();
      if (stageCaptionEl) {
        stageCaptionEl.textContent = mediaFinePointer.matches
          ? "Tarik kartu untuk mengayunkannya · klik foto untuk melihat versi lainnya."
          : "Scroll untuk efek ayunan kaca · geser ke samping untuk menarik kartu · ketuk untuk ubah foto.";
      }
    };
    syncTouchCopy();
    mediaFinePointer.addEventListener?.("change", syncTouchCopy);

    toggleCardAlterMode = (clientX, clientY) => {
      if (idCardPhotoWrap && typeof clientX === "number" && typeof clientY === "number") {
        const pRect = idCardPhotoWrap.getBoundingClientRect();
        idLens.tx = clamp(clientX - pRect.left, 0, pRect.width || 236);
        idLens.ty = clamp(clientY - pRect.top, 0, pRect.height || 188);
        if (!idLens.hovering && !idLens.full) {
          idLens.x = idLens.tx;
          idLens.y = idLens.ty;
        }
      } else if (idCardPhotoWrap) {
        const pRect = idCardPhotoWrap.getBoundingClientRect();
        idLens.tx = (pRect.width || 236) / 2;
        idLens.ty = (pRect.height || 188) / 2;
      }
      idLens.full = !idLens.full;
      idLens.tr = idLens.full ? 320 : idLens.hovering ? 58 : 0;
      syncIdCardModeUi();
    };

    let verletRaf = 0;
    let heroVisible = true;
    let cachedStageWidth = lanyardStage.getBoundingClientRect().width || 340;
    let prevAppliedIdR = -1;
    let prevPathD = "";

    const wakeVerlet = () => {
      if (!verletRaf && heroVisible && !document.hidden) {
        verletRaf = requestAnimationFrame(stepVerlet);
      }
    };

    const origToggleCardAlter = toggleCardAlterMode;
    toggleCardAlterMode = (cx, cy) => {
      origToggleCardAlter?.(cx, cy);
      wakeVerlet();
    };

    const getAnchor = () => ({
      x: cachedStageWidth / 2,
      y: -26,
    });

    const startAnchor = getAnchor();
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: startAnchor.x,
      y: startAnchor.y + i * SEG_LEN,
      oldX: startAnchor.x,
      oldY: startAnchor.y + i * SEG_LEN,
    }));

    if (!mediaReduceMotion.matches) {
      nodes[NODE_COUNT - 1].oldX -= 11;
    }

    const phys = {
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      vRotX: 0,
      vRotY: 0,
      vRotZ: 0,
      hoverRotX: 0,
      hoverRotY: 0,
      isDragging: false,
      touchPending: false,
      pointerType: "",
      pointerId: null,
      grabOffsetX: 0,
      grabOffsetY: 0,
      dragX: startAnchor.x,
      dragY: startAnchor.y + (NODE_COUNT - 1) * SEG_LEN,
      lastX: 0,
      lastY: 0,
      downX: 0,
      downY: 0,
      downTime: 0,
      movedDist: 0,
      throwVx: 0,
      throwVy: 0,
      cursorX: null,
      cursorY: null,
    };

    const recenter = () => {
      cachedStageWidth = lanyardStage.getBoundingClientRect().width || 340;
      const next = getAnchor();
      const dx = next.x - nodes[0].x;
      const dy = next.y - nodes[0].y;
      nodes[0].x = next.x;
      nodes[0].y = next.y;
      for (let i = 1; i < NODE_COUNT; i++) {
        nodes[i].x += dx;
        nodes[i].oldX += dx;
        nodes[i].y += dy;
        nodes[i].oldY += dy;
      }
      wakeVerlet();
    };

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          heroVisible = Boolean(entries[0]?.isIntersecting);
          if (heroVisible) wakeVerlet();
        },
        { rootMargin: "120px 0px" }
      ).observe(heroSection);
    }
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && heroVisible) wakeVerlet();
    });

    if ("ResizeObserver" in window) {
      new ResizeObserver(recenter).observe(lanyardStage);
    } else {
      window.addEventListener("resize", recenter);
    }

    heroSection.addEventListener("pointermove", (e) => {
      if (phys.isDragging || e.pointerType === "touch") return;
      const rect = idCard.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      const moveDx = phys.cursorX !== null ? e.clientX - phys.cursorX : 0;
      const moveDy = phys.cursorY !== null ? e.clientY - phys.cursorY : 0;
      phys.cursorX = e.clientX;
      phys.cursorY = e.clientY;

      const radius = 330;
      if (dist < radius) {
        wakeVerlet();
        const inf = 1 - dist / radius;
        phys.hoverRotY = clamp(dx / (rect.width * 0.65), -1.3, 1.3) * 24 * inf;
        phys.hoverRotX = -clamp(dy / (rect.height * 0.65), -1.3, 1.3) * 18 * inf;

        if (dist < 185 && !mediaReduceMotion.matches && prefs.gerak !== "jeda") {
          const tip = nodes[NODE_COUNT - 1];
          tip.oldX -= clamp(moveDx * 0.15 * inf, -5, 5);
          tip.oldY -= clamp(moveDy * 0.11 * inf, -4, 4);
        }

        const gx = clamp(((e.clientX - rect.left) / rect.width) * 100, 0, 100);
        const gy = clamp(((e.clientY - rect.top) / rect.height) * 100, 0, 100);
        idCard.style.setProperty("--glare-x", `${gx.toFixed(1)}%`);
        idCard.style.setProperty("--glare-y", `${gy.toFixed(1)}%`);
        idCard.style.setProperty("--glare-opacity", `${(0.2 + 0.42 * inf).toFixed(2)}`);
      } else {
        phys.hoverRotX = 0;
        phys.hoverRotY = 0;
        idCard.style.setProperty("--glare-opacity", "0.2");
      }
    });

    heroSection.addEventListener("pointerleave", () => {
      phys.cursorX = null;
      phys.cursorY = null;
      if (!phys.isDragging) {
        phys.hoverRotX = 0;
        phys.hoverRotY = 0;
        idCard.style.setProperty("--glare-opacity", "0.2");
      }
    });

      if (idCardPhotoWrap) {
      idCardPhotoWrap.addEventListener("pointerenter", (e) => {
        if (phys.isDragging || e.pointerType === "touch") return;
        const pRect = idCardPhotoWrap.getBoundingClientRect();
        idLens.tx = e.clientX - pRect.left;
        idLens.ty = e.clientY - pRect.top;
        if (!idLens.full) {
          idLens.x = idLens.tx;
          idLens.y = idLens.ty;
          idLens.tr = 58;
        }
        idLens.hovering = true;
        wakeVerlet();
      });

      idCardPhotoWrap.addEventListener("pointermove", (e) => {
        if (phys.isDragging || e.pointerType === "touch") return;
        const pRect = idCardPhotoWrap.getBoundingClientRect();
        idLens.tx = e.clientX - pRect.left;
        idLens.ty = e.clientY - pRect.top;
        idLens.hovering = true;
        if (!idLens.full) idLens.tr = 58;
        wakeVerlet();
      });

      idCardPhotoWrap.addEventListener("pointerleave", () => {
        idLens.hovering = false;
        if (!idLens.full) idLens.tr = 0;
        wakeVerlet();
      });
    }

    idCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCardAlterMode?.();
      }
    });

    idCard.addEventListener("pointerdown", (e) => {
      const isTouch = e.pointerType === "touch";
      if (!isTouch) {
        e.preventDefault();
      }
      const sRect = lanyardStage.getBoundingClientRect();
      const tip = nodes[NODE_COUNT - 1];
      const pxStage = e.clientX - sRect.left;
      const pyStage = e.clientY - sRect.top;

      phys.pointerType = e.pointerType || "mouse";
      phys.pointerId = e.pointerId;
      phys.grabOffsetX = tip.x - pxStage;
      phys.grabOffsetY = tip.y - pyStage;
      phys.dragX = tip.x;
      phys.dragY = tip.y;
      phys.lastX = e.clientX;
      phys.lastY = e.clientY;
      phys.downX = e.clientX;
      phys.downY = e.clientY;
      phys.downTime = performance.now();
      phys.movedDist = 0;
      phys.throwVx = 0;
      phys.throwVy = 0;

      if (isTouch) {
        // Biarkan scroll vertikal HP tetap mulus; baru kunci drag jika jari digeser mendatar
        phys.touchPending = true;
        phys.isDragging = false;
      } else {
        phys.touchPending = false;
        phys.isDragging = true;
        idCard.classList.add("dragging");
        idCard.setPointerCapture?.(e.pointerId);
      }
      wakeVerlet();
    });

    window.addEventListener("pointermove", (e) => {
      if (e.pointerId !== phys.pointerId) return;

      if (phys.touchPending) {
        const dxTotal = e.clientX - phys.downX;
        const dyTotal = e.clientY - phys.downY;
        const distTotal = Math.hypot(dxTotal, dyTotal);
        phys.movedDist = Math.max(phys.movedDist, distTotal);
        if (distTotal < 8) return;

        // Jika arah dominan vertikal -> lepaskan agar halaman HP bisa di-scroll tanpa hambatan
        if (Math.abs(dyTotal) > Math.abs(dxTotal) * 1.05) {
          phys.touchPending = false;
          phys.pointerId = null;
          return;
        }

        // Jika arah dominan mendatar -> aktifkan ayunan tarik kartu
        phys.touchPending = false;
        phys.isDragging = true;
        idCard.classList.add("dragging");
        try {
          idCard.setPointerCapture?.(e.pointerId);
        } catch (_) {}
      }

      if (!phys.isDragging) return;
      const sRect = lanyardStage.getBoundingClientRect();
      const rawX = e.clientX - sRect.left + phys.grabOffsetX;
      const rawY = e.clientY - sRect.top + phys.grabOffsetY;

      phys.dragX = clamp(rawX, -sRect.left + 32, window.innerWidth - sRect.left - 32);
      phys.dragY = clamp(rawY, -sRect.top + 12, window.innerHeight - sRect.top - 70);

      const mdx = e.clientX - phys.lastX;
      const mdy = e.clientY - phys.lastY;
      phys.movedDist = Math.max(phys.movedDist, Math.hypot(e.clientX - phys.downX, e.clientY - phys.downY));
      phys.lastX = e.clientX;
      phys.lastY = e.clientY;

      phys.throwVx = phys.throwVx * 0.45 + mdx * 0.55;
      phys.throwVy = phys.throwVy * 0.45 + mdy * 0.55;

      idCard.style.setProperty("--glare-x", `${clamp(50 + mdx * 2.4, 10, 90)}%`);
      idCard.style.setProperty("--glare-y", `${clamp(45 + mdy * 2.4, 10, 90)}%`);
      idCard.style.setProperty("--glare-opacity", "0.52");
    });

    const releaseCard = (e) => {
      if (e && e.pointerId !== undefined && e.pointerId !== phys.pointerId) return;

      if (phys.touchPending) {
        const wasTouchTap =
          e?.type === "pointerup" &&
          phys.movedDist < 11 &&
          performance.now() - phys.downTime < 520;
        phys.touchPending = false;
        phys.pointerId = null;
        if (wasTouchTap) {
          toggleCardAlterMode?.(e.clientX, e.clientY);
        }
        return;
      }

      if (!phys.isDragging) return;
      phys.isDragging = false;
      phys.pointerId = null;
      idCard.classList.remove("dragging");

      const wasTap =
        e?.type === "pointerup" &&
        phys.movedDist < 8 &&
        performance.now() - phys.downTime < 480;

      if (wasTap) {
        toggleCardAlterMode?.(e.clientX, e.clientY);
      } else {
        const tip = nodes[NODE_COUNT - 1];
        tip.oldX = tip.x - clamp(phys.throwVx * 1.15, -34, 34);
        tip.oldY = tip.y - clamp(phys.throwVy * 1.15, -34, 34);
      }
      idCard.style.setProperty("--glare-opacity", "0.22");
    };

    window.addEventListener("pointerup", releaseCard);
    window.addEventListener("pointercancel", releaseCard);

    // Efek ayunan tali ringan saat hero terlihat tanpa memanggil getBoundingClientRect di tiap event scroll
    let lastCardScrollY = window.scrollY;
    let cardScrollRaf = 0;
    const onCardScroll = () => {
      if (cardScrollRaf) return;
      cardScrollRaf = requestAnimationFrame(() => {
        cardScrollRaf = 0;
        const sy = window.scrollY;
        const dy = sy - lastCardScrollY;
        lastCardScrollY = sy;
        if (!heroVisible || phys.isDragging || mediaReduceMotion.matches || prefs.gerak === "jeda") return;
        if (Math.abs(dy) < 1.5) return;

        const tip = nodes[NODE_COUNT - 1];
        tip.oldY += clamp(dy * 0.09, -3.2, 3.2);
        tip.oldX -= clamp(dy * 0.06 * Math.cos(sy * 0.014), -2.4, 2.4);
        wakeVerlet();
      });
    };
    window.addEventListener("scroll", onCardScroll, { passive: true });

    const buildPath = () => {
      let d = `M ${nodes[0].x.toFixed(1)} ${nodes[0].y.toFixed(1)}`;
      for (let i = 1; i < NODE_COUNT - 1; i++) {
        const mx = (nodes[i].x + nodes[i + 1].x) * 0.5;
        const my = (nodes[i].y + nodes[i + 1].y) * 0.5;
        d += ` Q ${nodes[i].x.toFixed(1)} ${nodes[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
      }
      const last = nodes[NODE_COUNT - 1];
      d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
      return d;
    };

    const stepVerlet = (now) => {
      verletRaf = 0;
      if (!heroVisible || document.hidden) return;

      const a = getAnchor();
      nodes[0].x = a.x;
      nodes[0].y = a.y;

      const tipIdx = NODE_COUNT - 1;
      const prevTipX = nodes[tipIdx].x;
      const prevTipY = nodes[tipIdx].y;
      const motionPaused = mediaReduceMotion.matches || prefs.gerak === "jeda" || mediaMobileGpu.matches;

      for (let i = 1; i < NODE_COUNT; i++) {
        const n = nodes[i];
        if (phys.isDragging && i === tipIdx) {
          n.x += (phys.dragX - n.x) * 0.46;
          n.y += (phys.dragY - n.y) * 0.46;
          n.oldX = n.x;
          n.oldY = n.y;
          continue;
        }
        const vx = (n.x - n.oldX) * AIR_DRAG;
        const vy = (n.y - n.oldY) * AIR_DRAG;
        n.oldX = n.x;
        n.oldY = n.y;
        const breeze = !motionPaused && i === tipIdx ? Math.sin(now * 0.0014) * 0.032 : 0;
        n.x += vx + breeze;
        n.y += vy + GRAVITY;
      }

      for (let iter = 0; iter < 14; iter++) {
        nodes[0].x = a.x;
        nodes[0].y = a.y;
        for (let i = 0; i < NODE_COUNT - 1; i++) {
          const p1 = nodes[i];
          const p2 = nodes[i + 1];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          if (dist > SEG_LEN) {
            const diff = (dist - SEG_LEN) / dist;
            const p1Pin = i === 0;
            const p2Pin = phys.isDragging && i + 1 === tipIdx;
            if (p1Pin && !p2Pin) {
              p2.x -= dx * diff;
              p2.y -= dy * diff;
            } else if (p2Pin && !p1Pin) {
              p1.x += dx * diff;
              p1.y += dy * diff;
            } else if (!p1Pin && !p2Pin) {
              const w1 = 0.5;
              const w2 = i + 1 === tipIdx ? 0.25 : 0.5;
              const sum = w1 + w2;
              p1.x += dx * diff * (w1 / sum);
              p1.y += dy * diff * (w1 / sum);
              p2.x -= dx * diff * (w2 / sum);
              p2.y -= dy * diff * (w2 / sum);
            }
          }
        }
      }

      const tip = nodes[tipIdx];
      const prev = nodes[tipIdx - 1];
      const tipVx = tip.x - prevTipX;
      const tipVy = tip.y - prevTipY;

      const angleRad = Math.atan2(tip.x - prev.x, Math.max(12, tip.y - prev.y));
      const angleDeg = clamp((-angleRad * 180) / Math.PI, -64, 64);

      const targetRotZ = phys.isDragging
        ? clamp(-tipVx * 1.4, -52, 52)
        : clamp(angleDeg * 0.72 - tipVx * 1.08, -65, 65);
      const targetRotY = phys.isDragging
        ? clamp(tipVx * 2.3, -50, 50)
        : clamp(phys.hoverRotY + tipVx * 2.0, -54, 54);
      const targetRotX = phys.isDragging
        ? clamp(-tipVy * 1.7, -38, 38)
        : clamp(phys.hoverRotX - tipVy * 1.25, -40, 40);

      phys.vRotZ = (phys.vRotZ + (targetRotZ - phys.rotZ) * 0.14) * 0.8;
      phys.vRotY = (phys.vRotY + (targetRotY - phys.rotY) * 0.14) * 0.82;
      phys.vRotX = (phys.vRotX + (targetRotX - phys.rotX) * 0.14) * 0.82;

      phys.rotZ += phys.vRotZ;
      phys.rotY += phys.vRotY;
      phys.rotX += phys.vRotX;

      const d = buildPath();
      if (d !== prevPathD) {
        prevPathD = d;
        pathBody.setAttribute("d", d);
        pathShadow?.setAttribute("d", d);
        pathAccent?.setAttribute("d", d);
      }

      lanyardRig.style.transform = `translate3d(${tip.x.toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotateZ(${phys.rotZ.toFixed(2)}deg)`;
      idCard.style.transform = `rotateX(${phys.rotX.toFixed(2)}deg) rotateY(${phys.rotY.toFixed(2)}deg)`;

      let lensActive = false;
      if (idCardPhotoWrap) {
        idLens.x += (idLens.tx - idLens.x) * 0.24;
        idLens.y += (idLens.ty - idLens.y) * 0.24;
        idLens.r += (idLens.tr - idLens.r) * 0.16;
        const nextR = Math.max(0, idLens.r);
        if (Math.abs(nextR - prevAppliedIdR) > 0.08 || idLens.hovering) {
          prevAppliedIdR = nextR;
          idCardPhotoWrap.style.setProperty("--id-mx", `${idLens.x.toFixed(1)}px`);
          idCardPhotoWrap.style.setProperty("--id-my", `${idLens.y.toFixed(1)}px`);
          idCardPhotoWrap.style.setProperty("--id-mr", `${nextR.toFixed(1)}px`);
        }
        lensActive = Math.abs(idLens.tr - idLens.r) > 0.15;
      }

      const kineticEnergy =
        Math.abs(tipVx) +
        Math.abs(tipVy) +
        Math.abs(phys.vRotX) +
        Math.abs(phys.vRotY) +
        Math.abs(phys.vRotZ);

      // Tidurkan loop rAF saat kartu sudah tenang di perangkat mobile/jeda agar 0 beban CPU & baterai
      if (phys.isDragging || lensActive || !motionPaused || kineticEnergy > 0.025) {
        verletRaf = requestAnimationFrame(stepVerlet);
      }
    };

    wakeVerlet();
  }

  // =========================================================================
  // 7. LENSA PERUBAHAN FOTO OPTIK INTERAKTIF PADA BAGIAN TENTANG (#lensStage)
  // =========================================================================
  const lensStage = document.getElementById("lensStage");
  const lensToggleBtn = document.getElementById("lensToggleBtn");
  const lensToggleLabel = document.getElementById("lensToggleLabel");
  let triggerAboutTransform = null;

  if (lensStage) {
    const clampLens = (v, min, max) => Math.max(min, Math.min(max, v));
    const lens = {
      x: 170,
      y: 210,
      tx: 170,
      ty: 210,
      r: 0,
      tr: 0,
      hovering: false,
      full: false,
    };

    const touchLens = {
      active: false,
      scrubbing: false,
      pointerId: null,
      downX: 0,
      downY: 0,
      downTime: 0,
      movedDist: 0,
      suppressClickUntil: 0,
    };

    let lensRaf = 0;
    const animateLens = () => {
      lensRaf = 0;
      const dx = lens.tx - lens.x;
      const dy = lens.ty - lens.y;
      const dr = lens.tr - lens.r;

      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15 || Math.abs(dr) > 0.15) {
        lens.x += dx * 0.24;
        lens.y += dy * 0.24;
        lens.r += dr * 0.18;
        lensStage.style.setProperty("--mx", `${lens.x.toFixed(1)}px`);
        lensStage.style.setProperty("--my", `${lens.y.toFixed(1)}px`);
        lensStage.style.setProperty("--mr", `${Math.max(0, lens.r).toFixed(1)}px`);
        lensRaf = requestAnimationFrame(animateLens);
      } else {
        lens.x = lens.tx;
        lens.y = lens.ty;
        lens.r = lens.tr;
        lensStage.style.setProperty("--mx", `${lens.x.toFixed(1)}px`);
        lensStage.style.setProperty("--my", `${lens.y.toFixed(1)}px`);
        lensStage.style.setProperty("--mr", `${Math.max(0, lens.r).toFixed(1)}px`);
      }
    };

    const wakeLens = () => {
      if (!lensRaf) lensRaf = requestAnimationFrame(animateLens);
    };

    const setLensTarget = (e, liftForFinger = false) => {
      const rect = lensStage.getBoundingClientRect();
      const rawX = e.clientX - rect.left;
      const rawY = e.clientY - rect.top - (liftForFinger ? 26 : 0);
      lens.tx = clampLens(rawX, 0, rect.width || 340);
      lens.ty = clampLens(rawY, 0, rect.height || 430);
      wakeLens();
    };

    lensStage.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "touch") return;
      setLensTarget(e);
      lens.x = lens.tx;
      lens.y = lens.ty;
      lens.hovering = true;
      lensStage.classList.add("is-hovering");
      if (!lens.full) lens.tr = 116;
    });

    lensStage.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      setLensTarget(e);
      if (!lens.hovering) {
        lens.hovering = true;
        lensStage.classList.add("is-hovering");
      }
      if (!lens.full) lens.tr = 116;
    });

    lensStage.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "touch") return;
      lens.hovering = false;
      lensStage.classList.remove("is-hovering");
      if (!lens.full) {
        lens.tr = 0;
        wakeLens();
      }
    });

    const toggleFullLens = (e) => {
      if (e && typeof e.clientX === "number" && (e.clientX !== 0 || e.clientY !== 0)) {
        setLensTarget(e);
        if (!lens.hovering && !lens.full) {
          lens.x = lens.tx;
          lens.y = lens.ty;
        }
      } else {
        const rect = lensStage.getBoundingClientRect();
        lens.tx = rect.width / 2;
        lens.ty = rect.height / 2;
        if (!lens.hovering && !lens.full) {
          lens.x = lens.tx;
          lens.y = lens.ty;
        }
      }
      lens.full = !lens.full;
      lensStage.classList.toggle("is-full", lens.full);
      lensStage.setAttribute("aria-pressed", String(lens.full));
      if (lensToggleLabel) {
        lensToggleLabel.textContent = lens.full ? "Foto Asli" : "Ubah Wujud";
      }
      if (lens.full) {
        const rect = lensStage.getBoundingClientRect();
        lens.tr = Math.hypot(rect.width, rect.height) + 40;
      } else {
        lens.tr = lens.hovering ? 116 : 0;
      }
      wakeLens();
    };

    // Interaksi Sentuh (Touch Scrubbing & Tap) khusus perangkat layar sentuh pada kartu foto besar
    lensStage.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "touch") return;
      if (e.target.closest?.("#lensToggleBtn")) return;

      touchLens.active = true;
      touchLens.scrubbing = false;
      touchLens.pointerId = e.pointerId;
      touchLens.downX = e.clientX;
      touchLens.downY = e.clientY;
      touchLens.downTime = performance.now();
      touchLens.movedDist = 0;

      // Tampilkan pratinjau lensa langsung di titik sentuhan jari bila belum mode penuh
      if (!lens.full) {
        setLensTarget(e, true);
        lens.x = lens.tx;
        lens.y = lens.ty;
        lens.hovering = true;
        lensStage.classList.add("is-hovering");
        lens.tr = 96;
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (!touchLens.active || e.pointerId !== touchLens.pointerId) return;
      const dx = e.clientX - touchLens.downX;
      const dy = e.clientY - touchLens.downY;
      const dist = Math.hypot(dx, dy);
      touchLens.movedDist = Math.max(touchLens.movedDist, dist);

      if (!touchLens.scrubbing) {
        if (dist < 8) return;
        // Jika geseran dominan vertikal, lepaskan agar scroll halaman tetap mulus
        if (Math.abs(dy) > Math.abs(dx) * 1.15) {
          touchLens.active = false;
          touchLens.pointerId = null;
          if (!lens.full) {
            lens.hovering = false;
            lensStage.classList.remove("is-hovering");
            lens.tr = 0;
            wakeLens();
          }
          return;
        }
        // Geseran mendatar/bebas di dalam kartu -> kunci lensa mengikuti jari
        touchLens.scrubbing = true;
        try {
          lensStage.setPointerCapture?.(e.pointerId);
        } catch (_) {}
      }

      setLensTarget(e, true);
      if (!lens.full) {
        lens.hovering = true;
        lensStage.classList.add("is-hovering");
        lens.tr = 104;
      }
    });

    const endTouchLens = (e) => {
      if (!touchLens.active || (e && e.pointerId !== undefined && e.pointerId !== touchLens.pointerId)) return;

      const wasTap =
        e?.type === "pointerup" &&
        !touchLens.scrubbing &&
        touchLens.movedDist < 12 &&
        performance.now() - touchLens.downTime < 520;

      const wasScrubbing = touchLens.scrubbing;
      touchLens.active = false;
      touchLens.scrubbing = false;
      touchLens.pointerId = null;
      lens.hovering = false;
      lensStage.classList.remove("is-hovering");

      if (wasTap) {
        touchLens.suppressClickUntil = performance.now() + 450;
        toggleFullLens(e);
      } else {
        if (wasScrubbing) {
          touchLens.suppressClickUntil = performance.now() + 450;
        }
        if (!lens.full) {
          lens.tr = 0;
          wakeLens();
        }
      }
    };

    window.addEventListener("pointerup", endTouchLens);
    window.addEventListener("pointercancel", endTouchLens);

    triggerAboutTransform = () => toggleFullLens();

    lensToggleBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const rect = lensStage.getBoundingClientRect();
      lens.tx = rect.width * 0.56;
      lens.ty = rect.height * 0.5;
      if (!lens.hovering && !lens.full) {
        lens.x = lens.tx;
        lens.y = lens.ty;
      }
      toggleFullLens();
    });

    lensStage.addEventListener("click", (e) => {
      if (performance.now() < touchLens.suppressClickUntil) return;
      toggleFullLens(e);
    });
    lensStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFullLens();
      }
    });

    const lensSurfaceHint = document.getElementById("lensSurfaceHint");
    const lensAlterHint = document.getElementById("lensAlterHint");
    const syncLensHints = () => {
      if (lensSurfaceHint) {
        lensSurfaceHint.textContent = mediaFinePointer.matches
          ? "Sorot kursor / klik untuk perubahan →"
          : "Sentuh & geser atau ketuk untuk ubah wujud →";
      }
      if (lensAlterHint) {
        lensAlterHint.textContent = mediaFinePointer.matches
          ? "Klik lagi untuk kembali ke foto asli"
          : "Ketuk lagi untuk kembali ke foto asli";
      }
    };
    syncLensHints();
    mediaFinePointer.addEventListener?.("change", syncLensHints);
  }

  // =========================================================================
  // 8. PANGGUNG PRATINJAU INTERAKTIF PENCATAT KEUANGAN (MOCKUP ASLI)
  // =========================================================================
  const featuredDesktopImg = document.getElementById("featuredDesktopImg");
  const featuredMobileImg = document.getElementById("featuredMobileImg");
  const mockupFloatWrap = document.getElementById("mockupFloatWrap");
  const mockupUrlLink = document.getElementById("mockupUrlLink");
  const mockupUrlText = document.getElementById("mockupUrlText");
  const mockupCaption = document.getElementById("mockupCaption");
  const previewThemeBtn = document.getElementById("previewThemeBtn");
  const previewThemeLabel = document.getElementById("previewThemeLabel");
  const previewZoomBtn = document.getElementById("previewZoomBtn");
  const browserScreen = document.getElementById("browserScreen");
  const phoneMockup = document.getElementById("phoneMockup");
  const mockupTiltStage = document.getElementById("mockupTiltStage");

  if (mockupFloatWrap && mockupTiltStage && mediaFinePointer.matches) {
    mockupFloatWrap.addEventListener("pointermove", (e) => {
      if (mediaReduceMotion.matches || prefs.gerak === "jeda") return;
      const r = mockupFloatWrap.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / (r.width || 1) - 0.5) * 2;
      const ny = ((e.clientY - r.top) / (r.height || 1) - 0.5) * 2;
      const rx = (-ny * 4.2).toFixed(2);
      const ry = (nx * 5.2).toFixed(2);
      mockupTiltStage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    mockupFloatWrap.addEventListener("pointerleave", () => {
      mockupTiltStage.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  const previewTabsWrap = document.querySelector(".preview-tabs");
  const previewTabBtns = [...document.querySelectorAll(".preview-tabs .seg-btn")];
  const capabilityBtns = [...document.querySelectorAll(".capability-list .cap-item")];

  let currentView = "hari-ini"; // 'hari-ini' | 'riwayat' | 'pengaturan' | 'mobile'

  const PREVIEW_ROUTES = {
    "hari-ini": {
      tabIndex: 0,
      url: "https://pencatatkeuangan.pages.dev/#/hari-ini",
      shortUrl: "pencatatkeuangan.pages.dev/#/hari-ini",
      getSrc: (tema) =>
        tema === "terang"
          ? "./assets/previews/pencatat-keuangan-light.png"
          : "./assets/previews/pencatat-keuangan-dark.png",
      caption: "Tampilan Hari Ini (#/hari-ini) — saldo saat ini, grafik 7 hari, jatah harian, & ringkasan bulan.",
    },
    riwayat: {
      tabIndex: 1,
      url: "https://pencatatkeuangan.pages.dev/#/riwayat",
      shortUrl: "pencatatkeuangan.pages.dev/#/riwayat",
      getSrc: () => "./assets/previews/pencatat-keuangan-riwayat.png",
      caption: "Tampilan Riwayat (#/riwayat) — filter jenis transaksi, pencarian keterangan, bulan, & tahun.",
    },
    pengaturan: {
      tabIndex: 2,
      url: "https://pencatatkeuangan.pages.dev/#/pengaturan",
      shortUrl: "pencatatkeuangan.pages.dev/#/pengaturan",
      getSrc: () => "./assets/previews/pencatat-keuangan-pengaturan.png",
      caption: "Tampilan Pengaturan (#/pengaturan) — kustomisasi 3 gaya kaca, 4 tema latar, & cadangan JSON.",
    },
    mobile: {
      tabIndex: 3,
      url: "https://pencatatkeuangan.pages.dev/#/hari-ini",
      shortUrl: "pencatatkeuangan.pages.dev/#/hari-ini",
      getSrc: (tema) =>
        tema === "terang"
          ? "./assets/previews/pencatat-keuangan-mobile-light.png"
          : "./assets/previews/pencatat-keuangan-mobile-dark.png",
      caption: "Tampilan Responsif Seluler — navigasi kapsul melayang di bawah layar dengan tombol cepat (+).",
    },
  };

  function updateFeaturedPreview(animate = true) {
    const cfg = PREVIEW_ROUTES[currentView] || PREVIEW_ROUTES["hari-ini"];
    const mobileSrc = PREVIEW_ROUTES.mobile.getSrc(previewTheme);
    const desktopSrc =
      currentView === "mobile"
        ? PREVIEW_ROUTES["hari-ini"].getSrc(previewTheme)
        : cfg.getSrc(previewTheme);

    previewTabsWrap?.style.setProperty("--indeks", String(cfg.tabIndex));
    previewTabBtns.forEach((btn) => {
      const active = btn.dataset.view === currentView;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    capabilityBtns.forEach((btn) => {
      const active = btn.dataset.previewView === currentView;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const isMobileMode = currentView === "mobile";
    mockupFloatWrap?.classList.toggle("is-mobile-focus", isMobileMode);
    phoneMockup?.classList.toggle("is-companion", !isMobileMode);

    if (mockupUrlLink) mockupUrlLink.href = cfg.url;
    if (mockupUrlText) mockupUrlText.textContent = cfg.shortUrl;
    if (mockupCaption) mockupCaption.textContent = cfg.caption;
    if (previewThemeLabel) {
      previewThemeLabel.textContent = previewTheme === "terang" ? "Terang" : "Gelap";
    }

    const swapImg = (imgEl, nextSrc) => {
      if (!imgEl || imgEl.getAttribute("src") === nextSrc) return;
      if (!animate || mediaReduceMotion.matches) {
        imgEl.setAttribute("src", nextSrc);
        return;
      }
      imgEl.classList.add("is-switching");
      window.setTimeout(() => {
        imgEl.setAttribute("src", nextSrc);
        imgEl.onload = () => imgEl.classList.remove("is-switching");
        window.setTimeout(() => imgEl.classList.remove("is-switching"), 160);
      }, 110);
    };

    swapImg(featuredDesktopImg, desktopSrc);
    swapImg(featuredMobileImg, mobileSrc);
  }

  previewTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.view || "hari-ini";
      updateFeaturedPreview(true);
    });
  });

  capabilityBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentView = btn.dataset.previewView || "hari-ini";
      updateFeaturedPreview(true);
    });
  });

  previewThemeBtn?.addEventListener("click", () => {
    previewThemeManual = true;
    previewTheme = previewTheme === "gelap" ? "terang" : "gelap";
    if (currentView === "riwayat" || currentView === "pengaturan") {
      currentView = "hari-ini";
    }
    updateFeaturedPreview(true);
  });

  phoneMockup?.addEventListener("click", () => {
    if (currentView !== "mobile") {
      currentView = "mobile";
      updateFeaturedPreview(true);
    } else {
      openLightbox();
    }
  });

  // Gestur geser kiri/kanan (swipe) pada pratinjau aplikasi untuk berpindah tab di HP
  if (mockupFloatWrap) {
    const viewOrder = ["hari-ini", "riwayat", "pengaturan", "mobile"];
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swiping = false;
    mockupFloatWrap.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        swiping = true;
      },
      { passive: true }
    );
    mockupFloatWrap.addEventListener(
      "touchend",
      (e) => {
        if (!swiping || e.changedTouches.length !== 1) return;
        swiping = false;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.35) {
          const idx = viewOrder.indexOf(currentView);
          const nextIdx = dx < 0 ? (idx + 1) % viewOrder.length : (idx - 1 + viewOrder.length) % viewOrder.length;
          currentView = viewOrder[nextIdx];
          updateFeaturedPreview(true);
        }
      },
      { passive: true }
    );
  }

  // Lightbox pratinjau penuh
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  const openLightbox = () => {
    if (!lightboxModal || !lightboxImg) return;
    const cfg = PREVIEW_ROUTES[currentView] || PREVIEW_ROUTES["hari-ini"];
    const activeSrc =
      currentView === "mobile"
        ? featuredMobileImg?.getAttribute("src")
        : featuredDesktopImg?.getAttribute("src");
    if (activeSrc) lightboxImg.setAttribute("src", activeSrc);
    if (lightboxCaption) lightboxCaption.textContent = `Pencatat Keuangan — ${cfg.caption}`;
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightboxModal) return;
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  browserScreen?.addEventListener("click", openLightbox);
  previewZoomBtn?.addEventListener("click", openLightbox);
  lightboxCloseBtn?.addEventListener("click", closeLightbox);
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // =========================================================================
  // 9. RENDER SLOT PROYEK TAMBAHAN, FILTER KATEGORI, & MODAL DETAIL PROYEK
  // =========================================================================
  const additionalGrid = document.getElementById("additionalProjectsGrid");
  const isLocalPortfolioHost =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname.endsWith(".test");

  const resolveProjectLiveUrl = (item) => {
    if (!item) return "";
    if (isLocalPortfolioHost && item.localUrl) {
      if (window.location.hostname.endsWith(".test") && item.localTestHost) {
        return `${window.location.protocol}//${item.localTestHost}/`;
      }
      return item.localUrl;
    }
    return item.liveUrl || "";
  };

  const allProjectsMap = new Map();
  allProjectsMap.set(PORTFOLIO_CONFIG.featuredProject.id, PORTFOLIO_CONFIG.featuredProject);
  PORTFOLIO_CONFIG.additionalProjects.forEach((p) => allProjectsMap.set(p.id, p));

  const renderAdditionalProjects = (filter = "all") => {
    if (!additionalGrid) return;
    additionalGrid.textContent = "";

    const items = PORTFOLIO_CONFIG.additionalProjects.filter(
      (p) => filter === "all" || p.category === filter
    );

    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = `project-card glass reveal visible${item.cardStyle ? ` ${item.cardStyle}` : ""}`;
      card.dataset.category = item.category;

      const visual = document.createElement("div");
      visual.className = "project-visual";
      if (item.tintA) visual.style.setProperty("--proj-tint-a", item.tintA);
      if (item.tintB) visual.style.setProperty("--proj-tint-b", item.tintB);

      const orb = document.createElement("div");
      orb.className = "project-visual-orb";

      const topRow = document.createElement("div");
      topRow.className = "project-visual-top";
      const tag = document.createElement("span");
      tag.className = "project-slot-tag";
      tag.textContent = item.slotLabel;
      topRow.appendChild(tag);

      if (item.domain) {
        const dom = document.createElement("span");
        dom.className = "project-domain-pill";
        dom.textContent = item.domain;
        topRow.appendChild(dom);
      }

      const centerBrand = document.createElement("div");
      centerBrand.className = "project-logo-stage";
      if (item.logoUrl) {
        const pedestal = document.createElement("span");
        pedestal.className = "project-logo-pedestal";
        const logoImg = document.createElement("img");
        logoImg.src = item.logoUrl;
        logoImg.width = 56;
        logoImg.height = 56;
        logoImg.alt = `Logo website ${item.title.split("—")[0].trim()}`;
        logoImg.className = "project-logo-img";
        logoImg.loading = "lazy";
        pedestal.appendChild(logoImg);
        centerBrand.appendChild(pedestal);
      }

      const code = document.createElement("code");
      code.className = "project-visual-code";
      code.textContent = item.codeHint;
      visual.append(orb, topRow, centerBrand, code);

      const body = document.createElement("div");
      body.className = "project-body";
      const h4 = document.createElement("h4");
      h4.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.summary;

      const pills = document.createElement("div");
      pills.className = "tech-pills";
      item.tech.forEach((t) => {
        const sp = document.createElement("span");
        sp.textContent = t;
        pills.appendChild(sp);
      });

      const foot = document.createElement("div");
      foot.className = "project-card-foot";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn btn-compact";
      detailBtn.textContent = "Lihat Detail";
      detailBtn.addEventListener("click", () => openProjectModal(item.id));
      foot.appendChild(detailBtn);

      const resolvedUrl = resolveProjectLiveUrl(item);
      if (resolvedUrl) {
        const liveLink = document.createElement("a");
        liveLink.href = resolvedUrl;
        liveLink.target = "_blank";
        liveLink.rel = "noopener noreferrer";
        liveLink.className = "btn primary btn-compact";
        liveLink.textContent = "Buka Proyek ↗";
        foot.appendChild(liveLink);
      } else if (item.repoUrl) {
        const repoLink = document.createElement("a");
        repoLink.href = item.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        repoLink.className = "btn btn-compact";
        repoLink.textContent = "GitHub ↗";
        foot.appendChild(repoLink);
      }

      body.append(h4, p, pills, foot);
      card.append(visual, body);
      additionalGrid.appendChild(card);
    });
  };

  renderAdditionalProjects("all");

  // Filter Segmented Control Proyek Tambahan
  const projectFilterWrap = document.querySelector(".project-filter");
  const filterBtns = [...document.querySelectorAll(".project-filter .filter-btn")];

  filterBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      projectFilterWrap?.style.setProperty("--indeks", String(idx));
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderAdditionalProjects(btn.dataset.filter || "all");
    });
  });

  // Modal Detail Proyek
  const projectModal = document.getElementById("projectModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalLogo = document.getElementById("modalLogo");
  const modalTitle = document.getElementById("modalTitle");
  const modalDomain = document.getElementById("modalDomain");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalTech = document.getElementById("modalTech");
  const modalPrimaryLink = document.getElementById("modalPrimaryLink");
  const modalPrimaryLabel = document.getElementById("modalPrimaryLabel");
  const modalRepoLink = document.getElementById("modalRepoLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCloseSecondary = document.getElementById("modalCloseSecondary");

  const openProjectModal = (id) => {
    const item = allProjectsMap.get(id);
    if (!item || !projectModal) return;

    if (modalBadge) modalBadge.textContent = item.badge;
    if (modalTitle) modalTitle.textContent = item.title;
    if (modalLogo) {
      if (item.logoUrl) {
        modalLogo.src = item.logoUrl;
        modalLogo.alt = `Logo ${item.title}`;
        modalLogo.hidden = false;
      } else {
        modalLogo.hidden = true;
      }
    }
    if (modalDomain) {
      if (item.domain) {
        modalDomain.textContent = item.domain;
        modalDomain.hidden = false;
      } else {
        modalDomain.hidden = true;
      }
    }
    if (modalDesc) modalDesc.textContent = item.desc || item.summary || "";

    if (modalFeatures) {
      modalFeatures.textContent = "";
      (item.features || []).forEach((feat) => {
        const li = document.createElement("li");
        li.textContent = feat;
        modalFeatures.appendChild(li);
      });
    }

    if (modalTech) {
      modalTech.textContent = "";
      (item.tech || []).forEach((t) => {
        const sp = document.createElement("span");
        sp.textContent = t;
        modalTech.appendChild(sp);
      });
    }

    if (modalPrimaryLink && modalPrimaryLabel) {
      const resolvedModalUrl = resolveProjectLiveUrl(item);
      if (resolvedModalUrl) {
        modalPrimaryLink.href = resolvedModalUrl;
        modalPrimaryLabel.textContent = item.liveLabel || "Buka Aplikasi";
        modalPrimaryLink.hidden = false;
      } else {
        modalPrimaryLink.hidden = true;
      }
    }

    if (modalRepoLink) {
      if (item.repoUrl) {
        modalRepoLink.href = item.repoUrl;
        modalRepoLink.hidden = false;
      } else {
        modalRepoLink.hidden = true;
      }
    }

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject));
  });

  modalCloseBtn?.addEventListener("click", closeProjectModal);
  modalCloseSecondary?.addEventListener("click", closeProjectModal);
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // =========================================================================
  // 10. KONTAK, SALIN EMAIL 1-KLIK, & FORMULIR PESAN CEPAT
  // =========================================================================
  const contactEmailText = document.getElementById("contactEmailText");
  const directMailLink = document.getElementById("directMailLink");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailLabel = document.getElementById("copyEmailLabel");
  const quickContactForm = document.getElementById("quickContactForm");
  const contactSubmitLabel = document.getElementById("contactSubmitLabel");

  if (contactEmailText) contactEmailText.textContent = PORTFOLIO_CONFIG.profile.email;
  if (directMailLink) directMailLink.href = `mailto:${PORTFOLIO_CONFIG.profile.email}`;
  if (contactSubmitLabel && PORTFOLIO_CONFIG.profile.whatsappNumber) {
    contactSubmitLabel.textContent = "Kirim Pesan via WhatsApp";
  }

  const copyEmailAction = async () => {
    const email = PORTFOLIO_CONFIG.profile.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        tmp.remove();
      }
      if (copyEmailLabel) copyEmailLabel.textContent = "Tersalin";
      showToast(`Alamat email disalin: ${email}`);
      window.setTimeout(() => {
        if (copyEmailLabel) copyEmailLabel.textContent = "Salin Email";
      }, 2000);
    } catch {
      showToast("Gagal menyalin email secara otomatis");
    }
  };

  copyEmailBtn?.addEventListener("click", copyEmailAction);

  quickContactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName")?.value.trim() || "";
    const msg = document.getElementById("senderMessage")?.value.trim() || "";
    if (!name || !msg) return;

    const wa = PORTFOLIO_CONFIG.profile.whatsappNumber.replace(/\D/g, "");
    if (wa) {
      const text = encodeURIComponent(`Halo Haikal, saya ${name} (dari portofolio web).\n\n${msg}`);
      window.open(`https://wa.me/${wa}?text=${text}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(`Kolaborasi / Pesan dari ${name}`);
      const body = encodeURIComponent(`Halo Haikal,\n\nSaya ${name}.\n\n${msg}\n\nSalam,\n${name}`);
      window.location.href = `mailto:${PORTFOLIO_CONFIG.profile.email}?subject=${subject}&body=${body}`;
      showToast("Membuka aplikasi email Anda...");
    }
  });

  // =========================================================================
  // 11. COMMAND PALETTE (CTRL + K / CMD + K)
  // =========================================================================
  const cmdTriggerBtn = document.getElementById("cmdTriggerBtn");
  const cmdBackdrop = document.getElementById("cmdBackdrop");
  const cmdInput = document.getElementById("cmdInput");
  const cmdList = document.getElementById("cmdList");
  let cmdIndex = 0;
  let filteredCommands = [];

  const getCommands = () => [
    {
      icon: "↗",
      logoUrl: "./assets/logos/pencatat-keuangan.svg",
      title: "Buka Aplikasi: Pencatat Keuangan",
      sub: "pencatatkeuangan.pages.dev/#/hari-ini (Tab Baru)",
      tag: "Live App",
      kw: "pencatat keuangan buka aplikasi live demo pwa rupiah",
      run: () => window.open(PORTFOLIO_CONFIG.featuredProject.liveUrl, "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/pencatat-keuangan.svg",
      title: "Detail Arsitektur: Pencatat Keuangan",
      sub: "Lihat kapabilitas lengkap & arsitektur Liquid Glass",
      tag: "Karya",
      kw: "detail arsitektur pencatat keuangan fitur",
      run: () => openProjectModal("pencatat-keuangan"),
    },
    {
      icon: "✂",
      logoUrl: "./assets/logos/hapus-latar.svg",
      title: "Buka Aplikasi: HapusLatar (Remove BG)",
      sub: "Hapus latar gambar — mode Cerdas (AI) & Warna Polos",
      tag: "Live App",
      kw: "hapus latar remove bg background foto gambar transparan png ai polos",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "hapus-latar")?.liveUrl || "https://hapuslatar.pages.dev/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/hapus-latar.svg",
      title: "Detail Proyek: HapusLatar",
      sub: "Lihat fitur & teknologi penghapus latar",
      tag: "Karya",
      kw: "detail hapus latar remove bg",
      run: () => openProjectModal("hapus-latar"),
    },
    {
      icon: "▣",
      logoUrl: "./assets/logos/kaca-carousel.svg",
      title: "Buka Aplikasi: KacaCarousel (8 Template Carousel)",
      sub: "Studio carousel 4, 5, & 6 foto — edit langsung & ekspor PNG",
      tag: "Live App",
      kw: "carousel template foto kolase instagram slide 4 5 6 foto kacacarousel",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-carousel")?.liveUrl || "https://kacacarousel.pages.dev/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/kaca-carousel.svg",
      title: "Detail Proyek: KacaCarousel",
      sub: "Lihat daftar 8 template & kapabilitas editor carousel",
      tag: "Karya",
      kw: "detail kacacarousel template carousel foto",
      run: () => openProjectModal("kaca-carousel"),
    },
    {
      icon: "⎙",
      logoUrl: "./assets/logos/pindai-kaca.svg",
      title: "Buka Aplikasi: PindaiKaca (Document Scanner & PDF)",
      sub: "Pemindai dokumen 4-titik perspektif, Magic Color, & ekspor PDF",
      tag: "Live App",
      kw: "pindaikaca scanner document pindai scan dokumen pdf kertas ktp struk tanda tangan",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "pindai-kaca")?.liveUrl || "https://pindaikaca.pages.dev/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/pindai-kaca.svg",
      title: "Detail Proyek: PindaiKaca",
      sub: "Lihat arsitektur homografi 4-titik, pembersih bayangan, & PDF",
      tag: "Karya",
      kw: "detail pindaikaca scanner document pindai dokumen pdf",
      run: () => openProjectModal("pindai-kaca"),
    },
    {
      icon: "☰",
      logoUrl: "./assets/logos/kaca-rundown.svg",
      title: "Buka Aplikasi: KacaRundown (Pembuat Rundown Word)",
      sub: "3 template rundown, hitung jam otomatis, margin, & salin ke Word",
      tag: "Live App",
      kw: "kacarundown rundown jadwal acara template word kepanitiaan seminar cue sheet margin",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-rundown")?.liveUrl || "https://kacarundown.pages.dev/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/kaca-rundown.svg",
      title: "Detail Proyek: KacaRundown",
      sub: "Lihat fitur 3 template rundown, sub-baris rowspan, & ekspor Word",
      tag: "Karya",
      kw: "detail kacarundown pembuat rundown jadwal acara word",
      run: () => openProjectModal("kaca-rundown"),
    },
    {
      icon: "◇",
      logoUrl: "./assets/logos/cari-preset.svg",
      title: "Buka Aplikasi: CariPreset (Preset 5 MB & XML)",
      sub: "Cari link preset Alight Motion & XML dari video TikTok / YouTube",
      tag: "Live App",
      kw: "caripreset preset xml 5mb 5 mb alight motion tiktok youtube caption bio komentar",
      run: () =>
        window.open(
          resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "cari-preset")) ||
            "https://caripreset.pages.dev/",
          "_blank",
          "noopener,noreferrer"
        ),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/cari-preset.svg",
      title: "Detail Proyek: CariPreset",
      sub: "Lihat alur ekstraksi preset 5 MB & XML dari caption, bio, dan komentar",
      tag: "Karya",
      kw: "detail caripreset preset xml 5mb tiktok youtube",
      run: () => openProjectModal("cari-preset"),
    },
    {
      icon: "✦",
      logoUrl: "./assets/logos/sang-vibecoder.svg",
      title: "Buka Aplikasi: Sang VIBEcoder (Pembuat PRD.md + Robot AI Vibo)",
      sub: "Studio 3D Soft Realism — ubah ide awam jadi PRD.md siap vibe coding",
      tag: "Live App",
      kw: "sang vibecoder prd markdown vibo robot ai vibe coding 3d soft realism dokumen aplikasi",
      run: () =>
        window.open(
          resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "sang-vibecoder")) ||
            "https://sangvibecoder.pages.dev/",
          "_blank",
          "noopener,noreferrer"
        ),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/sang-vibecoder.svg",
      title: "Detail Proyek: Sang VIBEcoder",
      sub: "Lihat gaya 3D Soft Realism, alur saran berantai Vibo AI, & generator PRD.md",
      tag: "Karya",
      kw: "detail sang vibecoder prd vibo robot ai 3d soft realism",
      run: () => openProjectModal("sang-vibecoder"),
    },
    {
      icon: "⊞",
      logoUrl: "./assets/logos/instagram-grid.svg",
      title: "Buka Aplikasi: Instagram-Grid (Pemotong Grid & Enhance HD)",
      sub: "Potong 1 foto besar jadi 3, 6, atau 9 bagian profil IG + Enhance HD",
      tag: "Live App",
      kw: "instagram grid pemotong foto feed profil 3 6 9 bagian 4:5 1:1 enhance hd upscale zip",
      run: () =>
        window.open(
          resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "instagram-grid")) ||
            "https://instagram-grid.pages.dev/",
          "_blank",
          "noopener,noreferrer"
        ),
    },
    {
      icon: "◈",
      logoUrl: "./assets/logos/instagram-grid.svg",
      title: "Detail Proyek: Instagram-Grid",
      sub: "Lihat fitur potong grid 3/6/9, jaga resolusi asli, & dua mesin Enhance HD",
      tag: "Karya",
      kw: "detail instagram grid pemotong foto feed profil enhance hd",
      run: () => openProjectModal("instagram-grid"),
    },
    {
      icon: "✦",
      title: "Tanya Kentus AI",
      sub: "Ngobrol dengan panda robot asisten Haikal",
      tag: "AI",
      kw: "ai chat asisten tanya kentus panda robot bot haikal",
      run: () => openAiPanel(),
    },
    {
      icon: "◐",
      title: "Ganti Mode Cahaya (Terang / Gelap)",
      sub: `Saat ini: ${root.dataset.tema === "gelap" ? "Gelap" : "Terang"}`,
      tag: "Tampilan",
      kw: "tema terang gelap dark light mode",
      run: () => themeQuickBtn?.click(),
    },
    {
      icon: "◇",
      title: "Gaya Kaca: Clear (Refraksi Optik Tepi)",
      sub: "Kaca bening dengan bias cahaya SVG feDisplacementMap",
      tag: "Liquid Glass",
      kw: "kaca clear bening refraksi optik glass",
      run: () => {
        prefs.kaca = "clear";
        savePrefs();
        applyAppearance();
        showToast("Karakter kaca: Clear");
      },
    },
    {
      icon: "▒",
      title: "Gaya Kaca: Frosted (Buram Berbutir)",
      sub: "Blur pekat 30px dengan lapisan butiran noise halus",
      tag: "Liquid Glass",
      kw: "kaca frosted buram noise butir glass",
      run: () => {
        prefs.kaca = "frosted";
        savePrefs();
        applyAppearance();
        showToast("Karakter kaca: Frosted");
      },
    },
    {
      icon: "○",
      title: "Gaya Kaca: Blur (Lembut Hangat)",
      sub: "Blur sedang dengan rona hangat yang nyaman",
      tag: "Liquid Glass",
      kw: "kaca blur lembut hangat one ui",
      run: () => {
        prefs.kaca = "blur";
        savePrefs();
        applyAppearance();
        showToast("Karakter kaca: Blur");
      },
    },
    {
      icon: "🌊",
      title: "Atmosfer Latar: Lautan",
      sub: "Nuansa biru-toska samudra jernih",
      tag: "Atmosfer",
      kw: "atmosfer latar lautan biru toska",
      run: () => {
        prefs.latar = "lautan";
        savePrefs();
        applyAppearance();
        showToast("Atmosfer latar: Lautan");
      },
    },
    {
      icon: "🌿",
      title: "Atmosfer Latar: Hutan",
      sub: "Nuansa hijau rimbun yang teduh",
      tag: "Atmosfer",
      kw: "atmosfer latar hutan hijau",
      run: () => {
        prefs.latar = "hutan";
        savePrefs();
        applyAppearance();
        showToast("Atmosfer latar: Hutan");
      },
    },
    {
      icon: "🌅",
      title: "Atmosfer Latar: Senja",
      sub: "Nuansa terakota & lembayung hangat",
      tag: "Atmosfer",
      kw: "atmosfer latar senja hangat jingga",
      run: () => {
        prefs.latar = "senja";
        savePrefs();
        applyAppearance();
        showToast("Atmosfer latar: Senja");
      },
    },
    {
      icon: "🌌",
      title: "Atmosfer Latar: Malam",
      sub: "Nuansa nila & kosmik mendalam",
      tag: "Atmosfer",
      kw: "atmosfer latar malam nila ungu",
      run: () => {
        prefs.latar = "malam";
        savePrefs();
        applyAppearance();
        showToast("Atmosfer latar: Malam");
      },
    },
    {
      icon: "01",
      title: "Lompat ke Tentang & Lensa Perubahan Foto",
      sub: "Filosofi desain & potret interaktif Alter Ego",
      tag: "Navigasi",
      kw: "tentang profil haikal fadhili filosofi foto perubahan spiderman alter ego",
      run: () => document.getElementById("tentang")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: "🕸",
      title: "Ubah Wujud Foto (Mode Alter Ego)",
      sub: "Aktifkan efek perubahan foto pada Kartu 3D & Lensa Tentang",
      tag: "Interaktif",
      kw: "foto perubahan alter ego spiderman symbiote ubah wujud",
      run: () => {
        toggleCardAlterMode?.();
        triggerAboutTransform?.();
        showToast("Mode perubahan foto dialihkan");
      },
    },
    {
      icon: "02",
      title: "Lompat ke Proyek Pilihan",
      sub: "Pencatat Keuangan, HapusLatar, KacaCarousel, PindaiKaca & KacaRundown",
      tag: "Navigasi",
      kw: "karya proyek portofolio pencatat keuangan",
      run: () => document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: "03",
      title: "Lompat ke Keahlian",
      sub: "Desain antarmuka, pengembangan web, & tools",
      tag: "Navigasi",
      kw: "keahlian skill teknologi stack",
      run: () => document.getElementById("keahlian")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: "✉",
      title: "Salin Alamat Email Haikal",
      sub: PORTFOLIO_CONFIG.profile.email,
      tag: "Kontak",
      kw: "salin copy email kontak hubungi",
      run: () => copyEmailAction(),
    },
    {
      icon: "⌘",
      title: "Buka GitHub (@kenthungmusthofa)",
      sub: "github.com/kenthungmusthofa",
      tag: "Profil",
      kw: "github kode sumber repo kenthungmusthofa",
      run: () => window.open(PORTFOLIO_CONFIG.profile.githubUrl, "_blank", "noopener,noreferrer"),
    },
  ];

  const renderCmdList = (query = "") => {
    if (!cmdList) return;
    const q = query.trim().toLowerCase();
    const all = getCommands();
    filteredCommands = q
      ? all.filter((c) => `${c.title} ${c.sub} ${c.kw}`.toLowerCase().includes(q))
      : all;

    cmdIndex = 0;
    cmdList.textContent = "";

    if (filteredCommands.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cmd-empty";
      empty.textContent = "Tidak ada perintah yang cocok dengan pencarian tersebut.";
      cmdList.appendChild(empty);
      return;
    }

    filteredCommands.forEach((cmd, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cmd-item${idx === cmdIndex ? " active" : ""}`;
      btn.setAttribute("role", "option");

      const left = document.createElement("div");
      left.className = "cmd-item-left";

      const ic = document.createElement("span");
      ic.className = cmd.logoUrl ? "cmd-icon has-logo" : "cmd-icon";
      if (cmd.logoUrl) {
        const img = document.createElement("img");
        img.src = cmd.logoUrl;
        img.width = 26;
        img.height = 26;
        img.alt = "";
        img.className = "cmd-logo-img";
        ic.appendChild(img);
      } else {
        ic.textContent = cmd.icon;
      }

      const txt = document.createElement("div");
      txt.className = "cmd-text";
      const st = document.createElement("strong");
      st.textContent = cmd.title;
      const sm = document.createElement("small");
      sm.textContent = cmd.sub;
      txt.append(st, sm);

      left.append(ic, txt);

      const tag = document.createElement("span");
      tag.className = "cmd-tag";
      tag.textContent = cmd.tag;

      btn.append(left, tag);
      btn.addEventListener("click", () => {
        closeCmd();
        cmd.run();
      });
      cmdList.appendChild(btn);
    });
  };

  const openCmd = () => {
    if (!cmdBackdrop) return;
    setStudioOpen(false);
    renderCmdList("");
    if (cmdInput) cmdInput.value = "";
    cmdBackdrop.classList.add("open");
    cmdBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    window.setTimeout(() => cmdInput?.focus(), 60);
  };

  const closeCmd = () => {
    if (!cmdBackdrop) return;
    cmdBackdrop.classList.remove("open");
    cmdBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  cmdTriggerBtn?.addEventListener("click", openCmd);
  cmdBackdrop?.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });

  cmdInput?.addEventListener("input", () => renderCmdList(cmdInput.value));
  cmdInput?.addEventListener("keydown", (e) => {
    if (filteredCommands.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % filteredCommands.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + filteredCommands.length) % filteredCommands.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      const picked = filteredCommands[cmdIndex];
      if (picked) {
        closeCmd();
        picked.run();
      }
      return;
    } else {
      return;
    }
    [...(cmdList?.querySelectorAll(".cmd-item") || [])].forEach((el, i) => {
      el.classList.toggle("active", i === cmdIndex);
      if (i === cmdIndex) el.scrollIntoView({ block: "nearest" });
    });
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop?.classList.contains("open")) closeCmd();
      else openCmd();
      return;
    }
    if (e.key === "Escape") {
      if (cmdBackdrop?.classList.contains("open")) closeCmd();
      if (projectModal?.classList.contains("open")) closeProjectModal();
      if (lightboxModal?.classList.contains("open")) closeLightbox();
      if (studioPopover && !studioPopover.hidden) setStudioOpen(false);
    }
  });

  // =========================================================================
  // 12. KENTUS AI — ASISTEN PANDA ROBOT (WORKERS AI + CADANGAN LOKAL)
  // =========================================================================
  const aiLauncher = document.getElementById("aiLauncher");
  const aiPanel = document.getElementById("aiPanel");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiMessages = document.getElementById("aiMessages");
  const aiChips = document.getElementById("aiChips");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");
  const aiSendBtn = aiForm?.querySelector(".ai-send-btn");
  const aiStatusText = document.getElementById("aiStatusText");
  const KENTUS_ENDPOINTS = ["/api/chat", "https://haikalfadhili.pages.dev/api/chat"];

  // Kepala panda robot beranimasi (SVG inline agar animasi CSS bisa menjangkau setiap bagian)
  const pandaSvg = (uid) => `
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pbKepala${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#d7e2ea" />
        </linearGradient>
        <radialGradient id="pbMata${uid}" cx="45%" cy="40%" r="65%">
          <stop offset="0" stop-color="#cffafe" />
          <stop offset="0.55" stop-color="#22d3ee" />
          <stop offset="1" stop-color="#0891b2" />
        </radialGradient>
      </defs>
      <line x1="32" y1="13" x2="32" y2="6" stroke="#475569" stroke-width="2" stroke-linecap="round" />
      <circle class="pb-antena-lampu" cx="32" cy="4.6" r="3" fill="#22d3ee" />
      <g class="pb-telinga-kiri">
        <circle cx="14" cy="17" r="8.5" fill="#1e293b" />
        <circle cx="14" cy="17" r="4.2" fill="#334155" />
        <circle cx="14" cy="17" r="1.7" fill="#22d3ee" />
      </g>
      <g class="pb-telinga-kanan">
        <circle cx="50" cy="17" r="8.5" fill="#1e293b" />
        <circle cx="50" cy="17" r="4.2" fill="#334155" />
        <circle cx="50" cy="17" r="1.7" fill="#22d3ee" />
      </g>
      <rect x="3.5" y="31" width="5" height="11" rx="2.2" fill="#94a3b8" />
      <rect x="55.5" y="31" width="5" height="11" rx="2.2" fill="#94a3b8" />
      <rect x="7" y="12" width="50" height="46" rx="19" fill="url(#pbKepala${uid})" stroke="#94a3b8" stroke-width="1.2" />
      <path d="M20 19.8 Q32 15.6 44 19.8" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="32" cy="17.4" r="1.2" fill="#94a3b8" />
      <ellipse cx="22" cy="33.5" rx="8.2" ry="9.8" transform="rotate(-18 22 33.5)" fill="#1e293b" />
      <ellipse cx="42" cy="33.5" rx="8.2" ry="9.8" transform="rotate(18 42 33.5)" fill="#1e293b" />
      <g class="pb-mata">
        <circle cx="22.6" cy="33.2" r="4.7" fill="url(#pbMata${uid})" />
        <circle class="pb-pupil" cx="23.6" cy="32.2" r="1.7" fill="#ffffff" />
      </g>
      <g class="pb-mata">
        <circle cx="41.4" cy="33.2" r="4.7" fill="url(#pbMata${uid})" />
        <circle class="pb-pupil" cx="42.4" cy="32.2" r="1.7" fill="#ffffff" />
      </g>
      <ellipse class="pb-pipi" cx="14.6" cy="45" rx="3.6" ry="2.2" fill="#fb7185" />
      <ellipse class="pb-pipi" cx="49.4" cy="45" rx="3.6" ry="2.2" fill="#fb7185" />
      <path d="M28.6 41.6h6.8a1 1 0 0 1 .7 1.7l-3.4 3a1 1 0 0 1-1.4 0l-3.4-3a1 1 0 0 1 .7-1.7z" fill="#1e293b" />
      <path class="pb-mulut" d="M26.8 49.2 Q32 53.4 37.2 49.2" fill="none" stroke="#06b6d4" stroke-width="2.2" stroke-linecap="round" />
    </svg>`;

  document.querySelectorAll("[data-panda]").forEach((el, i) => {
    el.innerHTML = pandaSvg(`-${i}`);
  });

  let aiBooted = false;
  let aiBusy = false;
  const aiMemory = { visitorName: "" };
  const aiHistory = [];

  const slangDict = {
    gmn: "gimana",
    bgmn: "bagaimana",
    projek: "proyek",
    project: "proyek",
    skil: "skill",
    kontk: "kontak",
    hub: "hubungi",
    yg: "yang",
    dgn: "dengan",
    utk: "untuk",
    bgt: "banget",
    apk: "aplikasi",
    app: "aplikasi",
  };

  const normalizeText = (raw) => {
    const clean = raw
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
    const tokens = clean.split(" ").filter(Boolean).map((t) => slangDict[t] || t);
    return { text: tokens.join(" "), tokens };
  };

  const isCloseWord = (a, b) => {
    if (a === b) return true;
    if (a.length < 4 || b.length < 4 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    let j = 0;
    let edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) {
        i++;
        j++;
      } else {
        edits++;
        if (edits > 1) return false;
        if (a.length > b.length) i++;
        else if (b.length > a.length) j++;
        else {
          i++;
          j++;
        }
      }
    }
    return edits + (a.length - i) + (b.length - j) <= 1;
  };

  // Markdown ringan yang aman: escape HTML dulu, lalu tebal, kode, tautan, paragraf, dan daftar
  const escapeHtml = (s) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const formatInline = (line) =>
    escapeHtml(line)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/(^|[\s(])(https?:\/\/[^\s<)]+[^\s<.,;:!?)])/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>')
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");

  const renderRichText = (text) => {
    const blocks = [];
    let list = null;
    text.split(/\r?\n/).forEach((rawLine) => {
      const line = rawLine.trim();
      const bullet = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (bullet) {
        if (!list) {
          list = [];
          blocks.push({ type: "ul", items: list });
        }
        list.push(formatInline(bullet[1]));
        return;
      }
      list = null;
      if (!line) return;
      blocks.push({ type: "p", html: formatInline(line.replace(/^#{1,6}\s+/, "")) });
    });
    return blocks
      .map((b) => (b.type === "ul" ? `<ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>` : `<p>${b.html}</p>`))
      .join("");
  };

  const appendChatBubble = (role, text, actions = [], rich = false) => {
    if (!aiMessages) return null;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role === "user" ? "ai-msg-user" : "ai-msg-bot"}`;
    if (rich) msg.innerHTML = renderRichText(text);
    else msg.textContent = text;

    if (actions.length > 0) {
      const wrap = document.createElement("div");
      wrap.className = "ai-msg-actions";
      actions.forEach((act) => {
        if (act.href) {
          const a = document.createElement("a");
          a.className = "ai-act-btn";
          a.href = act.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = act.label;
          wrap.appendChild(a);
        } else if (act.onClick) {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "ai-act-btn";
          b.textContent = act.label;
          b.addEventListener("click", act.onClick);
          wrap.appendChild(b);
        }
      });
      msg.appendChild(wrap);
    }

    aiMessages.appendChild(msg);
    aiMessages.scrollTop = aiMessages.scrollHeight;
    return msg;
  };

  const syncAiViewport = () => {
    if (!aiPanel || !window.visualViewport || window.innerWidth > 859) {
      aiPanel?.style.removeProperty("bottom");
      aiPanel?.style.removeProperty("max-height");
      return;
    }
    const vv = window.visualViewport;
    const kbHeight = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    if (kbHeight > 80) {
      aiPanel.style.bottom = `${kbHeight + 10}px`;
      aiPanel.style.maxHeight = `${Math.max(240, vv.height - 86)}px`;
    } else {
      aiPanel.style.removeProperty("bottom");
      aiPanel.style.removeProperty("max-height");
    }
  };

  window.visualViewport?.addEventListener("resize", syncAiViewport);
  window.visualViewport?.addEventListener("scroll", syncAiViewport);

  const openAiPanel = () => {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.classList.add("open");
    aiPanel.setAttribute("aria-hidden", "false");
    aiLauncher.setAttribute("aria-expanded", "true");
    document.body.classList.add("ai-chat-open");
    syncAiViewport();

    if (!aiBooted) {
      aiBooted = true;
      appendChatBubble(
        "bot",
        "Halo! Aku **Kentus AI**, panda robot asisten Haikal Fadhili. Tanyakan apa saja—tentang Haikal, proyek-proyeknya, keahliannya, cara bekerja sama, atau pertanyaan umum lainnya. Aku siap bantu!",
        [
          {
            label: "Buka Pencatat Keuangan ↗",
            href: PORTFOLIO_CONFIG.featuredProject.liveUrl,
          },
          {
            label: "Lihat Semua Proyek",
            onClick: () => {
              document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
              closeAiPanel();
            },
          },
        ],
        true
      );
    }
    if (mediaFinePointer.matches) {
      window.setTimeout(() => aiInput?.focus(), 140);
    }
  };

  const closeAiPanel = () => {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.classList.remove("open");
    aiPanel.setAttribute("aria-hidden", "true");
    aiLauncher.setAttribute("aria-expanded", "false");
    document.body.classList.remove("ai-chat-open");
    aiPanel.style.removeProperty("bottom");
    aiPanel.style.removeProperty("max-height");
  };

  document.querySelectorAll("#mobileNav a").forEach((navLink) => {
    navLink.addEventListener("click", () => {
      if (aiPanel?.classList.contains("open")) closeAiPanel();
    });
  });

  const buildLocalAiReply = (raw) => {
    const { text, tokens } = normalizeText(raw);

    const nameMatch = raw.match(/(?:nama\s+(?:saya|aku)|panggil\s+(?:saya|aku))\s+([A-Za-z]{2,18})/i);
    if (nameMatch) aiMemory.visitorName = nameMatch[1];
    const greetName = aiMemory.visitorName ? ` ${aiMemory.visitorName}` : "";

    const intents = [
      {
        keywords: ["pencatat", "keuangan", "uang", "rupiah", "transaksi", "saldo", "jatah", "donat"],
        reply: () => ({
          text: `Pencatat Keuangan adalah aplikasi web progresif (PWA) karya Haikal Fadhili untuk mencatat pemasukan & pengeluaran Rupiah harian. Aplikasi ini berjalan 100% lokal di browser tanpa server eksternal, punya grafik pengeluaran 7 hari, ringkasan donat bulanan, meter batas harian, filter riwayat instan, dan cadangan JSON tervalidasi.`,
          actions: [
            { label: "Buka Aplikasi ↗", href: PORTFOLIO_CONFIG.featuredProject.liveUrl },
            {
              label: "Lihat Pratinjau",
              onClick: () => {
                document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" });
                closeAiPanel();
              },
            },
          ],
        }),
      },
      {
        keywords: ["liquid", "glass", "kaca", "refraksi", "frosted", "clear", "blur", "tema", "atmosfer", "svg"],
        reply: () => ({
          text: `Sistem Liquid Glass di portofolio ini sekeluarga dengan Pencatat Keuangan: setiap panel hanya memakai satu lapis backdrop-filter, bingkai spekular terarah 1px, dan filter SVG feDisplacementMap (#refraksi) yang membiaskan cahaya tepat di tepi kaca pada browser Chromium. Mau coba ganti karakternya sekarang?`,
          actions: [
            {
              label: "Kaca Frosted",
              onClick: () => {
                prefs.kaca = "frosted";
                savePrefs();
                applyAppearance();
              },
            },
            {
              label: "Kaca Clear",
              onClick: () => {
                prefs.kaca = "clear";
                savePrefs();
                applyAppearance();
              },
            },
            {
              label: "Atmosfer Malam",
              onClick: () => {
                prefs.latar = "malam";
                savePrefs();
                applyAppearance();
              },
            },
          ],
        }),
      },
      {
        keywords: ["lanyard", "kartu", "tali", "gantung", "xray", "lensa", "interaktif", "foto", "perubahan", "spiderman", "symbiote", "alter"],
        reply: () => ({
          text: `Ada efek perubahan foto tersembunyi di dua tempat: sorot atau klik Kartu Creator Pass 3D di atas, atau arahkan kursor melintasi potret Haikal di bagian Tentang untuk melihat lensa optik yang menyingkap wujud perubahan Alter Ego (Black Suit Spider-Man) secara presisi!`,
          actions: [
            {
              label: "Ubah Wujud Kartu 3D ↑",
              onClick: () => {
                document.getElementById("beranda")?.scrollIntoView({ behavior: "smooth" });
                toggleCardAlterMode?.();
                closeAiPanel();
              },
            },
            {
              label: "Coba Lensa Perubahan",
              onClick: () => {
                document.getElementById("tentang")?.scrollIntoView({ behavior: "smooth" });
                triggerAboutTransform?.();
                closeAiPanel();
              },
            },
          ],
        }),
      },
      {
        keywords: ["hapus", "latar", "remove", "background", "bg", "transparan", "hapuslatar"],
        reply: () => ({
          text: `HapusLatar adalah aplikasi web karya Haikal untuk menghapus latar belakang gambar dengan dua opsi: Hapus Cerdas (AI RMBG-1.4 yang berjalan lokal di browser) dan Latar Warna Polos (deteksi warna otomatis + toleransi). Gambar tidak pernah diunggah ke server, dan hasilnya bisa diunduh sebagai PNG transparan.`,
          actions: [
            { label: "Buka HapusLatar ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "hapus-latar")?.liveUrl || "https://hapuslatar.pages.dev/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("hapus-latar"); } },
          ],
        }),
      },
      {
        keywords: ["carousel", "template", "slide", "kolase", "instagram", "kacacarousel", "polaroid", "bento"],
        reply: () => ({
          text: `KacaCarousel adalah studio template carousel foto karya Haikal dalam ekosistem Liquid Glass. Tersedia 8 template siap pakai (3 template 4 foto, 2 template 5 foto, dan 3 template 6 foto). Pengguna bisa memasukkan foto, menggeser/zoom langsung di kanvas, mengedit teks & filter warna, lalu mengunduh slide PNG resolusi tinggi 1080p.`,
          actions: [
            { label: "Buka KacaCarousel ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-carousel")?.liveUrl || "https://kacacarousel.pages.dev/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("kaca-carousel"); } },
          ],
        }),
      },
      {
        keywords: ["scanner", "scan", "pindai", "pindaikaca", "dokumen", "document", "pdf", "kertas", "ktp", "struk", "perspektif"],
        reply: () => ({
          text: `PindaiKaca adalah aplikasi pemindai dokumen cerdas karya Haikal dalam ekosistem Liquid Glass. Mendukung deteksi tepi otomatis, pelurusan perspektif 4-titik dengan kaca pembesar, pembersih bayangan kertas (Magic Color & Dokumen B&W), pembubuhan tanda tangan digital, serta ekspor PDF multi-halaman 100% lokal di browser tanpa server.`,
          actions: [
            { label: "Buka PindaiKaca ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "pindai-kaca")?.liveUrl || "https://pindaikaca.pages.dev/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("pindai-kaca"); } },
          ],
        }),
      },
      {
        keywords: ["rundown", "kacarundown", "jadwal", "acara", "susunan", "word", "kepanitiaan", "margin", "cuesheet"],
        reply: () => ({
          text: `KacaRundown adalah studio template pembuat rundown acara karya Haikal yang dirancang agar jauh lebih cepat daripada membuat tabel manual di Word. Tersedia 3 template (Resmi Kepanitiaan & Kampus, Korporat Eksekutif, dan Cue Sheet EO), hitung jam & durasi otomatis, kustomisasi kolom & sub-baris rowspan, pilihan ukuran/margin kertas, serta tombol Salin & Tempel langsung ke Microsoft Word.`,
          actions: [
            { label: "Buka KacaRundown ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-rundown")?.liveUrl || "https://kacarundown.pages.dev/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("kaca-rundown"); } },
          ],
        }),
      },
      {
        keywords: ["preset", "caripreset", "xml", "5mb", "alight", "motion", "tiktok", "youtube", "caption", "komentar"],
        reply: () => ({
          text: `CariPreset adalah aplikasi web karya Haikal untuk mencari tautan preset Alight Motion (di bawah 5 MB) dan file XML dari video TikTok atau YouTube. Pengguna cukup menempel link video, lalu sistem memindai caption, bio kreator, serta komentar dan menampilkannya sebagai kartu berlabel Preset atau XML lengkap dengan tombol Salin dan Buka.`,
          actions: [
            {
              label: "Buka CariPreset ↗",
              href:
                resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "cari-preset")) ||
                "https://caripreset.pages.dev/",
            },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("cari-preset"); } },
          ],
        }),
      },
      {
        keywords: ["vibecoder", "vibe", "prd", "vibo", "markdown", "spesifikasi", "soft", "realism"],
        reply: () => ({
          text: `Sang VIBEcoder adalah studio pembuat dokumen PRD.md karya Haikal dengan gaya visual 3D Soft Realism (berbeda dari seri Liquid Glass). Pengunjung awam cukup menjawab 7 pertanyaan santai dibimbing Robot Kecil AI Vibo yang otomatis mendetailkan ketikan singkat dan menyambungkan saran dari langkah 1 sampai 7 hingga menjadi file PRD.md siap pakai untuk vibe coding!`,
          actions: [
            {
              label: "Buka Sang VIBEcoder ↗",
              href:
                resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "sang-vibecoder")) ||
                "https://sangvibecoder.pages.dev/",
            },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("sang-vibecoder"); } },
          ],
        }),
      },
      {
        keywords: ["grid", "potong", "pemotong", "feed", "enhance", "hd", "upscale", "pecah", "instagram-grid"],
        reply: () => ({
          text: `Instagram-Grid adalah studio pemotong satu foto besar menjadi 3 (3x1), 6 (3x2), atau 9 (3x3) bagian yang menyambung rapi di halaman profil Instagram (mendukung rasio 4:5 terbaru maupun 1:1). Dilengkapi penjaga resolusi piksel asli, dua mesin Enhance to HD (Smart HD Filter Web Worker & AI Super-Resolution 2x WebGL), serta unduhan .ZIP lengkap dengan urutan unggah anti-terbalik!`,
          actions: [
            {
              label: "Buka Instagram-Grid ↗",
              href:
                resolveProjectLiveUrl(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "instagram-grid")) ||
                "https://instagram-grid.pages.dev/",
            },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("instagram-grid"); } },
          ],
        }),
      },
      {
        keywords: ["skill", "keahlian", "teknologi", "stack", "bahasa", "kode", "pwa", "javascript", "css"],
        reply: () => ({
          text: `Haikal berfokus pada rekayasa antarmuka & aplikasi web modern: Semantic HTML5, CSS3 tingkat lanjut (Liquid Glass, SVG optical filters, kurva pegas linear, fluid grid), JavaScript ES Modules & TypeScript, arsitektur Offline-First PWA (Service Worker, Web Locks API), serta optimasi performa lintas perangkat.`,
          actions: [
            {
              label: "Lihat Bagian Keahlian",
              onClick: () => {
                document.getElementById("keahlian")?.scrollIntoView({ behavior: "smooth" });
                closeAiPanel();
              },
            },
          ],
        }),
      },
      {
        keywords: ["siapa", "haikal", "fadhili", "profil", "tentang", "identitas", "kentus"],
        reply: () => ({
          text: `Haikal Fadhili adalah Web Developer & UI Designer yang sedang menempuh studi di Yogyakarta. Ia fokus membangun website dan aplikasi web yang cepat, rapi, mudah digunakan, serta menghargai privasi pengguna—sementara aku Kentus AI, asisten panda robotnya!`,
          actions: [
            {
              label: "Tentang Haikal",
              onClick: () => {
                document.getElementById("tentang")?.scrollIntoView({ behavior: "smooth" });
                closeAiPanel();
              },
            },
            { label: "GitHub ↗", href: PORTFOLIO_CONFIG.profile.githubUrl },
          ],
        }),
      },
      {
        keywords: ["kontak", "hubungi", "email", "kolaborasi", "kerja", "diskusi", "github", "pesan"],
        reply: () => ({
          text: `Senang sekali${greetName}! Anda bisa menghubungi Haikal Fadhili melalui formulir pesan cepat di bagian Kontak, menyalin alamat email secara instan, atau mengunjungi profil GitHub @kenthungmusthofa.`,
          actions: [
            {
              label: "Salin Email",
              onClick: () => copyEmailAction(),
            },
            {
              label: "Buka Bagian Kontak",
              onClick: () => {
                document.getElementById("kontak")?.scrollIntoView({ behavior: "smooth" });
                closeAiPanel();
              },
            },
          ],
        }),
      },
      {
        keywords: ["halo", "hai", "hi", "pagi", "siang", "sore", "malam", "assalamualaikum", "salam"],
        reply: () => ({
          text: `Halo${greetName}! Selamat datang di portofolio Haikal Fadhili. Mau menjelajahi aplikasi Pencatat Keuangan, menguji gaya kaca, atau melihat keahlian teknisnya?`,
          actions: [
            { label: "Buka Pencatat Keuangan ↗", href: PORTFOLIO_CONFIG.featuredProject.liveUrl },
            {
              label: "Cari Cepat (Ctrl+K)",
              onClick: () => {
                closeAiPanel();
                openCmd();
              },
            },
          ],
        }),
      },
    ];

    let best = null;
    let maxScore = 0;

    intents.forEach((intent) => {
      let score = 0;
      intent.keywords.forEach((kw) => {
        if (text.includes(kw)) score += 2.6;
        else if (tokens.some((tok) => isCloseWord(tok, kw))) score += 1.4;
      });
      if (score > maxScore) {
        maxScore = score;
        best = intent;
      }
    });

    if (best && maxScore > 0) return { ...best.reply(), score: maxScore };

    return {
      score: 0,
      text: `Maaf${greetName}, koneksi ke otak AI-ku sedang terganggu, jadi untuk sementara aku hanya bisa menjawab seputar Haikal: proyek-proyeknya (Pencatat Keuangan, HapusLatar, KacaCarousel, PindaiKaca, KacaRundown, CariPreset, Sang VIBEcoder), keahlian, dan cara menghubunginya. Coba tanyakan lagi sebentar lagi ya!`,
      actions: [
        {
          label: "Buka Command Palette (Ctrl+K)",
          onClick: () => {
            closeAiPanel();
            openCmd();
          },
        },
        { label: "Buka Pencatat Keuangan ↗", href: PORTFOLIO_CONFIG.featuredProject.liveUrl },
      ],
    };
  };

  const setAiBusy = (busy) => {
    aiBusy = busy;
    aiPanel?.classList.toggle("is-thinking", busy);
    aiLauncher?.classList.toggle("is-thinking", busy);
    if (aiInput) aiInput.disabled = busy;
    if (aiSendBtn) aiSendBtn.disabled = busy;
    if (aiStatusText) aiStatusText.textContent = busy ? "Sedang mengetik..." : "Online · siap menjawab";
  };

  const fetchKentusReply = async () => {
    const endpoints =
      window.location.protocol === "file:"
        ? ["https://haikalfadhili.pages.dev/api/chat"]
        : window.location.hostname === "haikalfadhili.pages.dev"
          ? ["/api/chat"]
          : KENTUS_ENDPOINTS;

    let lastErr = null;
    for (const url of endpoints) {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 28000);
      try {
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: aiHistory.slice(-12) }),
          signal: controller.signal,
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && typeof data.reply === "string" && data.reply.trim()) {
          return data.reply.trim();
        }
        lastErr = new Error(data.error || `HTTP ${res.status}`);
        // Jika 404/405 (misalnya dibuka di GitHub Pages atau localhost Laragon), lanjut ke endpoint Cloudflare utama
        if (res.status !== 404 && res.status !== 405) break;
      } catch (err) {
        lastErr = err;
      } finally {
        window.clearTimeout(timer);
      }
    }
    throw lastErr || new Error("Gagal menghubungi Kentus AI");
  };

  const askKentus = async (question) => {
    const clean = question.trim().slice(0, 500);
    if (!clean || aiBusy) return;
    appendChatBubble("user", clean);
    aiHistory.push({ role: "user", content: clean });

    const typing = document.createElement("div");
    typing.className = "ai-msg ai-msg-bot";
    typing.setAttribute("aria-label", "Kentus AI sedang mengetik");
    typing.innerHTML = '<span class="ai-typing"><span></span><span></span><span></span></span>';
    aiMessages?.appendChild(typing);
    if (aiMessages) aiMessages.scrollTop = aiMessages.scrollHeight;
    setAiBusy(true);

    // Tombol aksi cepat tetap diambil dari pencocokan lokal agar jawaban AI punya pintasan yang relevan
    const local = buildLocalAiReply(clean);
    const actions = local.score > 0 ? local.actions || [] : [];

    try {
      const reply = await fetchKentusReply();
      aiHistory.push({ role: "assistant", content: reply });
      typing.remove();
      appendChatBubble("bot", reply, actions, true);
    } catch (err) {
      console.warn("Kentus AI memakai jawaban cadangan lokal:", err);
      aiHistory.push({ role: "assistant", content: local.text });
      typing.remove();
      appendChatBubble("bot", local.text, local.actions || [], true);
    } finally {
      setAiBusy(false);
      window.setTimeout(() => aiInput?.focus(), 60);
    }
  };

  aiLauncher?.addEventListener("click", () => {
    if (aiPanel?.classList.contains("open")) closeAiPanel();
    else openAiPanel();
  });

  aiCloseBtn?.addEventListener("click", closeAiPanel);

  aiChips?.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      askKentus(chip.dataset.q || chip.textContent || "");
    });
  });

  aiForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!aiInput) return;
    const q = aiInput.value;
    aiInput.value = "";
    askKentus(q);
  });

  // =========================================================================
  // 13. INTERSECTION OBSERVER UNTUK ANIMASI REVEAL HALUS
  // =========================================================================
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !mediaReduceMotion.matches) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  // Inisialisasi awal
  applyAppearance();
  updateFeaturedPreview(false);
  updateScrollState();
});
