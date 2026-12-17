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
      "Web Developer & UI Crafter",
      "Perancang Antarmuka Liquid Glass",
      "Pembuat Aplikasi Web Offline-First",
    ],
    email: "halo@haikalfadhili.dev", // Ganti dengan alamat email aktif Anda
    whatsappNumber: "", // Isi format internasional tanpa '+' (contoh: "6281234567890") jika ingin kirim form via WA
    githubUrl: "https://github.com/kenthungmusthofa",
    photoUrl: "./assets/haikal-photo.jpg", // Foto utama Haikal
    alterPhotoUrl: "./assets/haikal-perubahan.jpg", // Foto perubahan (Alter Ego)
  },

  featuredProject: {
    id: "pencatat-keuangan",
    badge: "Aplikasi Web Unggulan · Offline-First PWA",
    title: "Pencatat Keuangan",
    desc:
      "Aplikasi web progresif (PWA) pencatat pemasukan dan pengeluaran Rupiah harian dengan sistem desain Liquid Glass. Dirancang tanpa ketergantungan library eksternal menggunakan Vanilla ES Modules, menyimpan buku transaksi v2 secara aman di perangkat pengguna sendiri, dan bekerja penuh secara offline.",
    features: [
      "Dashboard Hari Ini (#/hari-ini): menampilkan saldo saat ini secara real-time, grafik batang pengeluaran 7 hari terakhir, metrik pemasukan & pengeluaran harian, meter sisa jatah harian berwarna adaptif, serta grafik donat ringkasan kategori bulanan.",
      "Riwayat & Penyaringan Instan (#/riwayat): pencarian keterangan transaksi langsung di sisi klien, filter kapsul Semua/Pemasukan/Pengeluaran, filter bulan & tahun, serta pengelompokan kronologis lengkap dengan subtotal bersih harian.",
      "Sistem Desain Liquid Glass (#/pengaturan): mendukung 3 karakter kaca (Clear dengan refraksi tepi SVG feDisplacementMap, Frosted bertekstur butiran halus, dan Blur bernuansa hangat) serta 4 atmosfer latar (Lautan, Hutan, Senja, Malam) dalam mode terang dan gelap.",
      "Keandalan Penyimpanan Lokal & Cadangan JSON: dilindungi Web Locks API dan pemeriksaan revisi terhadap konflik multi-tab, Service Worker cache-first untuk pemakaian offline, serta ekspor/impor cadangan JSON tervalidasi hingga 5 MiB.",
    ],
    tech: [
      "HTML5",
      "CSS3 Liquid Glass",
      "SVG Optical Refraction",
      "Vanilla ES Modules",
      "Offline Service Worker",
      "Web Locks API",
    ],
    liveUrl: "https://pencatatkeuangan.pages.dev/#/hari-ini",
    liveLabel: "Buka Aplikasi",
    repoUrl: "https://github.com/kenthungmusthofa/pencatatkeuangan",
  },

  // SLOT PROYEK TAMBAHAN — Silakan ubah atau tambahkan proyek baru Anda di sini
  additionalProjects: [
    {
      id: "hapus-latar",
      category: "webapp",
      slotLabel: "PROYEK 01 · APLIKASI WEB",
      codeHint: "AI lokal · flood fill · PNG transparan",
      badge: "Aplikasi Web · Hapus Latar Gambar",
      title: "HapusLatar — Remove Background",
      summary:
        "Penghapus latar belakang foto yang minimalis dengan dua opsi: Hapus Cerdas berbasis AI dan Latar Warna Polos. Semua proses berjalan 100% di browser tanpa unggah ke server.",
      desc:
        "Aplikasi web minimalis untuk menghapus latar belakang gambar dengan dua opsi saja: Hapus Cerdas (AI segmentasi RMBG-1.4 yang dijalankan lokal via Transformers.js/ONNX) untuk latar kompleks, dan Latar Warna Polos (flood fill dari tepi dengan toleransi) untuk foto produk atau pas foto. Antarmuka sengaja dibuat sangat ringkas: hanya sakelar mode, Ganti Gambar, dan Unduh PNG.",
      features: [
        "Hapus Cerdas: model AI RMBG-1.4 (versi terkuantisasi ±44 MB) diunduh sekali lalu di-cache browser, memisahkan orang, produk, maupun hewan dari latar kompleks secara otomatis.",
        "Latar Warna Polos: warna latar terdeteksi otomatis dari tepi gambar, bisa dipilih ulang dengan sekali klik, dan dilengkapi slider toleransi plus tepi halus anti-halo.",
        "Flood fill dimulai dari tepi gambar sehingga warna serupa di dalam objek tetap aman tidak ikut terhapus.",
        "Pembanding sebelum/sesudah dengan garis geser, pola papan catur transparan, tempel gambar langsung (Ctrl+V), seret & lepas, serta unduh PNG transparan.",
        "Privasi penuh: gambar tidak pernah meninggalkan perangkat pengguna; tema dan atmosfer otomatis mengikuti pengaturan Liquid Glass di portofolio.",
      ],
      tech: ["Transformers.js", "ONNX Runtime Web", "Canvas API", "Vanilla JS", "Liquid Glass UI"],
      liveUrl: "https://kenthungmusthofa.github.io/remove-bg/",
      liveLabel: "Buka HapusLatar",
      repoUrl: "https://github.com/kenthungmusthofa/remove-bg",
    },
    {
      id: "kaca-carousel",
      category: "webapp",
      slotLabel: "PROYEK 02 · APLIKASI WEB",
      codeHint: "8 template · seamless split · Canvas PNG",
      badge: "Aplikasi Web · Studio Template Carousel",
      title: "KacaCarousel — Studio Template Carousel",
      summary:
        "Studio pembuat carousel foto interaktif dengan 8 template siap pakai (3 template 4 foto, 2 template 5 foto, dan 3 template 6 foto), lengkap dengan editor geser/zoom foto, filter warna, tipografi, dan ekspor PNG 1080p.",
      desc:
        "Aplikasi web studio desain carousel foto berbasis Canvas 2D dalam ekosistem Liquid Glass. Menyediakan total 8 tata letak terkurasi—mulai dari sambungan panorama lintas slide (seamless split), bingkai polaroid kaca, pita sinematik 35mm, hingga grid Bento—di mana pengguna cukup memasukkan foto, menggeser fokus langsung di kanvas, menyunting teks maupun warna, lalu mengunduh slide PNG resolusi tinggi tanpa unggah ke server.",
      features: [
        "8 Template Terkurasi: 3 template 4 foto (Editorial Panorama, Kaca Polaroid, Majalah Minimalis), 2 template 5 foto (Pita Sinematik, Mosaik Asimetris), dan 3 template 6 foto (Bento Kaca, Galeri Menyambung, Lookbook Editorial).",
        "Pengeditan Langsung di Kanvas: unggah foto sekaligus (batch), seret & lepas per slot, tempel Ctrl+V, geser posisi foto langsung dengan mouse/sentuhan (drag-to-pan), scroll untuk zoom, putar 90°, cerminkan, serta tukar urutan foto.",
        "Kontrol Warna, Tipografi & Tema Kanvas: 5 preset rona foto + slider kecerahan/kontras/saturasi, 6 palet latar kanvas + pemilih warna kustom, 3 karakter tipografi, serta opsi rasio Potret 4:5 (1080×1350) dan Persegi 1:1 (1080×1080).",
        "Mode Pratinjau Ganda & Ekspor Fleksibel: beralih instan antara mode Geser Slide dan Panorama Utuh Menyambung; unduh seluruh slide otomatis, per slide aktif, atau satu gambar panorama panjang.",
        "100% Lokal & Selaras Ekosistem: diproses murni di browser perangkat pengguna dan tersinkronisasi penuh dengan pengaturan tema, atmosfer, serta karakter Liquid Glass portofolio.",
      ],
      tech: ["HTML5 Canvas 2D", "8 Layout Engine", "Pointer Drag & Zoom", "Vanilla JS", "Liquid Glass UI"],
      liveUrl: "https://kenthungmusthofa.github.io/Carousel/",
      liveLabel: "Buka KacaCarousel",
      repoUrl: "https://github.com/kenthungmusthofa/Carousel",
    },
    {
      id: "pindai-kaca",
      category: "webapp",
      slotLabel: "PROYEK 03 · APLIKASI WEB",
      codeHint: "4-point perspective · Magic Color · PDF",
      badge: "Aplikasi Web · Pemindai Dokumen & PDF",
      title: "PindaiKaca — Document Scanner & PDF",
      summary:
        "Pemindai dokumen cerdas 100% lokal di browser dengan deteksi tepi otomatis, pelurusan perspektif 4 titik berlensa pembesar, pembersih bayangan Magic Color & B&W, tanda tangan digital, serta ekspor PDF multi-halaman.",
      desc:
        "Aplikasi web pemindai dokumen optik dalam ekosistem Liquid Glass yang mengubah foto kertas, struk, KTP, atau kontrak yang miring dan berbayang menjadi dokumen rata setajam hasil scanner meja. Seluruh komputasi mulai dari deteksi sudut, homografi perspektif 4-titik bilinear, normalisasi iluminasi Integral Image, hingga penyusunan berkas biner PDF 1.4 multi-halaman berjalan murni di perangkat pengguna tanpa server eksternal.",
      features: [
        "Deteksi Tepi & Koreksi Perspektif 4-Titik: mengenali sudut kertas di atas meja secara otomatis dan menyediakan 4 titik pegangan interaktif lengkap dengan kaca pembesar (loupe) presisi serta rotasi 90°.",
        "Pembersih Bayangan & 4 Filter Optik: menggunakan Integral Image (Summed-Area Table) & Unsharp Masking untuk mode Magic Color (latar putih bersih dengan tinta/stempel tetap berwarna), Dokumen B&W tajam bebas bayangan, Abu-abu Halus, dan Warna Asli.",
        "Pemindaian Kamera Langsung & Multi-Halaman: ambil foto langsung dari kamera HP/laptop berbingkai pemandu, unggah banyak foto sekaligus, tempel Ctrl+V, atau uji instan lewat generator Contoh Dokumen miring.",
        "Tanda Tangan Digital & Format Kertas Lengkap: goreskan tanda tangan/paraf langsung di pad tinta lalu geser dan ubah ukurannya di atas dokumen; mendukung format Otomatis, A4, F4/Folio, US Letter, KTP/Kartu, dan Struk.",
        "Generator PDF Multi-Halaman Murni & Privasi 100%: menyusun berkas PDF multi-halaman bebas watermark maupun gambar PNG/JPG dan cetak langsung tanpa ketergantungan library eksternal, tersinkronisasi penuh dengan tema Liquid Glass portofolio.",
      ],
      tech: [
        "4-Point Homography",
        "Integral Image Filter",
        "Native PDF 1.4 Engine",
        "WebRTC Camera",
        "Liquid Glass UI",
      ],
      liveUrl: "https://kenthungmusthofa.github.io/document-scanner/",
      liveLabel: "Buka PindaiKaca",
      repoUrl: "https://github.com/kenthungmusthofa/document-scanner",
    },
    {
      id: "kaca-rundown",
      category: "webapp",
      slotLabel: "PROYEK 04 · APLIKASI WEB",
      codeHint: "3 template · auto-time · Copy to Word",
      badge: "Aplikasi Web · Studio Pembuat Rundown Word",
      title: "KacaRundown — Pembuat Rundown Word",
      summary:
        "Studio pembuat rundown acara interaktif dengan 3 template siap pakai, hitung jam & durasi otomatis, kustomisasi kolom & sub-baris bertingkat, pilihan ukuran kertas/margin, serta salin-tempel 1 klik ke Microsoft Word.",
      desc:
        "Aplikasi web penyusun rundown acara dalam ekosistem Liquid Glass yang menggantikan kerumitan menggabung sel tabel manual di Microsoft Word. Pengguna cukup mengetik nama sesi, durasi menit, dan rincian sub-baris, memilih dari 3 template (Resmi Kepanitiaan & Kampus, Seminar & Korporat Eksekutif, serta Cue Sheet Panggung EO), mengatur kolom maupun margin kertas A4/F4/Letter, lalu menyalin tabel MSO berformat penuh langsung ke Microsoft Word.",
      features: [
        "3 Template Rundown Siap Pakai: Resmi Kepanitiaan & Kampus (pita sesi berwarna pekat, header Waktu -> Jam & Durasi bertingkat, dan garis sub-baris rowspan terpisah), Seminar & Korporat Eksekutif, serta Produksi EO & Cue Sheet Panggung.",
        "Hitung Jam & Durasi Otomatis + Sub-baris Pintar: cukup isi jam mulai sesi dan durasi menit tiap kegiatan agar rentang waktu menyambung otomatis; tekan Enter di kolom Keterangan untuk memecah sub-baris tabel bergaris pisah secara instan.",
        "Kolom & Baris Dinamis Sepenuhnya: tambah kolom kustom atau preset (+ PIC, + Lokasi, + Perlengkapan, + Pemateri), atur persentase lebar, perataan teks, urutan kolom, serta multi-sesi/multi-hari.",
        "Ukuran Kertas & 6 Preset Margin Word: mendukung A4, F4/Folio, dan Letter (Potret/Lanskap) dengan preset margin Sempit 1,27 cm, Normal 2,54 cm, Sedang, Resmi Kampus 4-3-3-3, Lebar, hingga input margin cm kustom.",
        "Salin & Tempel 1-Klik ke Microsoft Word + Unduh .DOC: menghasilkan HTML MSO inline bebas spasi berlebih sehingga tabel langsung rapi saat ditempel (Ctrl+V) di Word, dilengkapi unduhan berkas .doc dan cetak PDF.",
      ],
      tech: [
        "MSO Word Clipboard HTML",
        "Auto-Time & Rowspan Engine",
        "Dynamic Table Schema",
        "Vanilla JS",
        "Liquid Glass UI",
      ],
      liveUrl: "https://kenthungmusthofa.github.io/rundown-template/",
      liveLabel: "Buka KacaRundown",
      repoUrl: "https://github.com/kenthungmusthofa/rundown-template",
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const STORAGE_KEY = "hf-tampilan";
  const mediaDark = window.matchMedia("(prefers-color-scheme: dark)");
  const mediaReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mediaFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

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
    if (typeof CSS === "undefined" || !CSS.supports?.("backdrop-filter", "url(#refraksi)")) {
      return false;
    }
    const ua = navigator.userAgent || "";
    if (/Firefox\/|FxiOS\//.test(ua)) return false;
    return Boolean(window.chrome) || /Chrome\/|Chromium\/|CriOS\/|Edg\//.test(ua);
  };

  const perangkatLemah = () => {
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

  const updateScrollState = () => {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

    if (scrollProgressEl) {
      scrollProgressEl.style.width = `${pct.toFixed(1)}%`;
    }

    if (!mediaReduceMotion.matches && prefs.gerak !== "jeda") {
      parallaxLayers.forEach((layer) => {
        const depth = parseFloat(layer.dataset.depth || "0");
        layer.style.transform = `translate3d(0, ${(scrollY * depth).toFixed(1)}px, 0)`;
      });
    }

    let activeSecId = "";
    const probeY = scrollY + window.innerHeight * 0.34;
    trackedSections.forEach((sec) => {
      if (probeY >= sec.offsetTop) {
        activeSecId = sec.id;
      }
    });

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
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState);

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
      if (idPhotoHintText) idPhotoHintText.textContent = idLens.full ? "Klik: Asli" : "Klik: Ubah";
    };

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

    const getAnchor = () => ({
      x: (lanyardStage.getBoundingClientRect().width || 340) / 2,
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
    };

    if ("ResizeObserver" in window) {
      new ResizeObserver(recenter).observe(lanyardStage);
    } else {
      window.addEventListener("resize", recenter);
    }

    heroSection.addEventListener("pointermove", (e) => {
      if (phys.isDragging) return;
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
      });

      idCardPhotoWrap.addEventListener("pointermove", (e) => {
        if (phys.isDragging || e.pointerType === "touch") return;
        const pRect = idCardPhotoWrap.getBoundingClientRect();
        idLens.tx = e.clientX - pRect.left;
        idLens.ty = e.clientY - pRect.top;
        idLens.hovering = true;
        if (!idLens.full) idLens.tr = 58;
      });

      idCardPhotoWrap.addEventListener("pointerleave", () => {
        idLens.hovering = false;
        if (!idLens.full) idLens.tr = 0;
      });
    }

    idCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleCardAlterMode?.();
      }
    });

    idCard.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      const sRect = lanyardStage.getBoundingClientRect();
      const tip = nodes[NODE_COUNT - 1];
      const pxStage = e.clientX - sRect.left;
      const pyStage = e.clientY - sRect.top;

      phys.isDragging = true;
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

      idCard.classList.add("dragging");
      idCard.setPointerCapture?.(e.pointerId);
    });

    window.addEventListener("pointermove", (e) => {
      if (!phys.isDragging || e.pointerId !== phys.pointerId) return;
      const sRect = lanyardStage.getBoundingClientRect();
      const rawX = e.clientX - sRect.left + phys.grabOffsetX;
      const rawY = e.clientY - sRect.top + phys.grabOffsetY;

      phys.dragX = clamp(rawX, -sRect.left + 44, window.innerWidth - sRect.left - 44);
      phys.dragY = clamp(rawY, -sRect.top + 12, window.innerHeight - sRect.top - 90);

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
      if (!phys.isDragging) return;
      if (e && e.pointerId !== undefined && e.pointerId !== phys.pointerId) return;
      phys.isDragging = false;
      idCard.classList.remove("dragging");

      const wasTap =
        e?.type === "pointerup" &&
        phys.movedDist < 7 &&
        performance.now() - phys.downTime < 480;

      if (wasTap) {
        toggleCardAlterMode?.(e.clientX, e.clientY);
      } else {
        const tip = nodes[NODE_COUNT - 1];
        tip.oldX = tip.x - clamp(phys.throwVx * 1.15, -34, 34);
        tip.oldY = tip.y - clamp(phys.throwVy * 1.15, -34, 34);
      }
      idCard.style.setProperty("--glare-opacity", "0.2");
    };

    window.addEventListener("pointerup", releaseCard);
    window.addEventListener("pointercancel", releaseCard);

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
      const a = getAnchor();
      nodes[0].x = a.x;
      nodes[0].y = a.y;

      const tipIdx = NODE_COUNT - 1;
      const prevTipX = nodes[tipIdx].x;
      const prevTipY = nodes[tipIdx].y;
      const motionPaused = mediaReduceMotion.matches || prefs.gerak === "jeda";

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
      pathBody.setAttribute("d", d);
      pathShadow?.setAttribute("d", d);
      pathAccent?.setAttribute("d", d);

      lanyardRig.style.transform = `translate3d(${tip.x.toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotateZ(${phys.rotZ.toFixed(2)}deg)`;
      idCard.style.transform = `rotateX(${phys.rotX.toFixed(2)}deg) rotateY(${phys.rotY.toFixed(2)}deg)`;

      if (idCardPhotoWrap) {
        idLens.x += (idLens.tx - idLens.x) * 0.24;
        idLens.y += (idLens.ty - idLens.y) * 0.24;
        idLens.r += (idLens.tr - idLens.r) * 0.16;
        idCardPhotoWrap.style.setProperty("--id-mx", `${idLens.x.toFixed(1)}px`);
        idCardPhotoWrap.style.setProperty("--id-my", `${idLens.y.toFixed(1)}px`);
        idCardPhotoWrap.style.setProperty("--id-mr", `${Math.max(0, idLens.r).toFixed(1)}px`);
      }

      requestAnimationFrame(stepVerlet);
    };

    requestAnimationFrame(stepVerlet);
  }

  // =========================================================================
  // 7. LENSA PERUBAHAN FOTO OPTIK INTERAKTIF PADA BAGIAN TENTANG (#lensStage)
  // =========================================================================
  const lensStage = document.getElementById("lensStage");
  const lensToggleBtn = document.getElementById("lensToggleBtn");
  const lensToggleLabel = document.getElementById("lensToggleLabel");
  let triggerAboutTransform = null;

  if (lensStage) {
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

    const setLensTarget = (e) => {
      const rect = lensStage.getBoundingClientRect();
      lens.tx = e.clientX - rect.left;
      lens.ty = e.clientY - rect.top;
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
      if (!lens.full) lens.tr = 0;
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
    };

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

    lensStage.addEventListener("click", toggleFullLens);
    lensStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFullLens();
      }
    });

    const animateLens = () => {
      lens.x += (lens.tx - lens.x) * 0.22;
      lens.y += (lens.ty - lens.y) * 0.22;
      lens.r += (lens.tr - lens.r) * 0.16;

      lensStage.style.setProperty("--mx", `${lens.x.toFixed(1)}px`);
      lensStage.style.setProperty("--my", `${lens.y.toFixed(1)}px`);
      lensStage.style.setProperty("--mr", `${Math.max(0, lens.r).toFixed(1)}px`);
      requestAnimationFrame(animateLens);
    };

    requestAnimationFrame(animateLens);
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
      card.className = "project-card glass reveal visible";
      card.dataset.category = item.category;

      const visual = document.createElement("div");
      visual.className = "project-visual";
      const orb = document.createElement("div");
      orb.className = "project-visual-orb";
      const tag = document.createElement("span");
      tag.className = "project-slot-tag";
      tag.textContent = item.slotLabel;
      const code = document.createElement("code");
      code.className = "project-visual-code";
      code.textContent = item.codeHint;
      visual.append(orb, tag, code);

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

      if (item.liveUrl) {
        const liveLink = document.createElement("a");
        liveLink.href = item.liveUrl;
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
  const modalTitle = document.getElementById("modalTitle");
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
      if (item.liveUrl) {
        modalPrimaryLink.href = item.liveUrl;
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
      title: "Buka Aplikasi: Pencatat Keuangan",
      sub: "pencatatkeuangan.pages.dev/#/hari-ini (Tab Baru)",
      tag: "Live App",
      kw: "pencatat keuangan buka aplikasi live demo pwa rupiah",
      run: () => window.open(PORTFOLIO_CONFIG.featuredProject.liveUrl, "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      title: "Detail Arsitektur: Pencatat Keuangan",
      sub: "Lihat kapabilitas lengkap & arsitektur Liquid Glass",
      tag: "Karya",
      kw: "detail arsitektur pencatat keuangan fitur",
      run: () => openProjectModal("pencatat-keuangan"),
    },
    {
      icon: "✂",
      title: "Buka Aplikasi: HapusLatar (Remove BG)",
      sub: "Hapus latar gambar — mode Cerdas (AI) & Warna Polos",
      tag: "Live App",
      kw: "hapus latar remove bg background foto gambar transparan png ai polos",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "hapus-latar")?.liveUrl || "https://kenthungmusthofa.github.io/remove-bg/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      title: "Detail Proyek: HapusLatar",
      sub: "Lihat fitur & teknologi penghapus latar",
      tag: "Karya",
      kw: "detail hapus latar remove bg",
      run: () => openProjectModal("hapus-latar"),
    },
    {
      icon: "▣",
      title: "Buka Aplikasi: KacaCarousel (8 Template Carousel)",
      sub: "Studio carousel 4, 5, & 6 foto — edit langsung & ekspor PNG",
      tag: "Live App",
      kw: "carousel template foto kolase instagram slide 4 5 6 foto kacacarousel",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-carousel")?.liveUrl || "https://kenthungmusthofa.github.io/Carousel/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      title: "Detail Proyek: KacaCarousel",
      sub: "Lihat daftar 8 template & kapabilitas editor carousel",
      tag: "Karya",
      kw: "detail kacacarousel template carousel foto",
      run: () => openProjectModal("kaca-carousel"),
    },
    {
      icon: "⎙",
      title: "Buka Aplikasi: PindaiKaca (Document Scanner & PDF)",
      sub: "Pemindai dokumen 4-titik perspektif, Magic Color, & ekspor PDF",
      tag: "Live App",
      kw: "pindaikaca scanner document pindai scan dokumen pdf kertas ktp struk tanda tangan",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "pindai-kaca")?.liveUrl || "https://kenthungmusthofa.github.io/document-scanner/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      title: "Detail Proyek: PindaiKaca",
      sub: "Lihat arsitektur homografi 4-titik, pembersih bayangan, & PDF",
      tag: "Karya",
      kw: "detail pindaikaca scanner document pindai dokumen pdf",
      run: () => openProjectModal("pindai-kaca"),
    },
    {
      icon: "☰",
      title: "Buka Aplikasi: KacaRundown (Pembuat Rundown Word)",
      sub: "3 template rundown, hitung jam otomatis, margin, & salin ke Word",
      tag: "Live App",
      kw: "kacarundown rundown jadwal acara template word kepanitiaan seminar cue sheet margin",
      run: () => window.open(PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-rundown")?.liveUrl || "https://kenthungmusthofa.github.io/rundown-template/", "_blank", "noopener,noreferrer"),
    },
    {
      icon: "◈",
      title: "Detail Proyek: KacaRundown",
      sub: "Lihat fitur 3 template rundown, sub-baris rowspan, & ekspor Word",
      tag: "Karya",
      kw: "detail kacarundown pembuat rundown jadwal acara word",
      run: () => openProjectModal("kaca-rundown"),
    },
    {
      icon: "✦",
      title: "Tanya Asisten Interaktif Haikal",
      sub: "Buka panel percakapan lokal 100% privat",
      tag: "AI Lokal",
      kw: "ai chat asisten tanya haikal bot",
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
      title: "Lompat ke Karya Unggulan",
      sub: "Pencatat Keuangan & slot proyek berikutnya",
      tag: "Navigasi",
      kw: "karya proyek portofolio pencatat keuangan",
      run: () => document.getElementById("karya")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      icon: "03",
      title: "Lompat ke Keahlian & Kerajinan",
      sub: "Sistem visual, rekayasa web, & ekosistem",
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
      ic.className = "cmd-icon";
      ic.textContent = cmd.icon;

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
  // 12. ASISTEN AI LOKAL HAIKAL (100% DI BROWSER, TOLERANSI TYPO & KONTEKSTUAL)
  // =========================================================================
  const aiLauncher = document.getElementById("aiLauncher");
  const aiPanel = document.getElementById("aiPanel");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiMessages = document.getElementById("aiMessages");
  const aiChips = document.getElementById("aiChips");
  const aiForm = document.getElementById("aiForm");
  const aiInput = document.getElementById("aiInput");

  let aiBooted = false;
  const aiMemory = { visitorName: "" };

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

  const appendChatBubble = (role, text, actions = []) => {
    if (!aiMessages) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role === "user" ? "ai-msg-user" : "ai-msg-bot"}`;
    msg.textContent = text;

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
  };

  const openAiPanel = () => {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.classList.add("open");
    aiPanel.setAttribute("aria-hidden", "false");
    aiLauncher.setAttribute("aria-expanded", "true");

    if (!aiBooted) {
      aiBooted = true;
      appendChatBubble(
        "bot",
        "Halo! Saya asisten lokal di portofolio Haikal Fadhili. Anda bisa bertanya seputar aplikasi Pencatat Keuangan, cara kerja material Liquid Glass, keahlian teknis, atau langsung mencoba mengganti atmosfer kaca dari sini.",
        [
          {
            label: "Buka Pencatat Keuangan ↗",
            href: PORTFOLIO_CONFIG.featuredProject.liveUrl,
          },
          {
            label: "Coba Atmosfer Senja",
            onClick: () => {
              prefs.latar = "senja";
              savePrefs();
              applyAppearance();
              showToast("Atmosfer diubah ke Senja");
            },
          },
        ]
      );
    }
    window.setTimeout(() => aiInput?.focus(), 140);
  };

  const closeAiPanel = () => {
    if (!aiPanel || !aiLauncher) return;
    aiPanel.classList.remove("open");
    aiPanel.setAttribute("aria-hidden", "true");
    aiLauncher.setAttribute("aria-expanded", "false");
  };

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
            { label: "Buka HapusLatar ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "hapus-latar")?.liveUrl || "https://kenthungmusthofa.github.io/remove-bg/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("hapus-latar"); } },
          ],
        }),
      },
      {
        keywords: ["carousel", "template", "slide", "kolase", "instagram", "kacacarousel", "polaroid", "bento"],
        reply: () => ({
          text: `KacaCarousel adalah studio template carousel foto karya Haikal dalam ekosistem Liquid Glass. Tersedia 8 template siap pakai (3 template 4 foto, 2 template 5 foto, dan 3 template 6 foto). Pengguna bisa memasukkan foto, menggeser/zoom langsung di kanvas, mengedit teks & filter warna, lalu mengunduh slide PNG resolusi tinggi 1080p.`,
          actions: [
            { label: "Buka KacaCarousel ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-carousel")?.liveUrl || "https://kenthungmusthofa.github.io/Carousel/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("kaca-carousel"); } },
          ],
        }),
      },
      {
        keywords: ["scanner", "scan", "pindai", "pindaikaca", "dokumen", "document", "pdf", "kertas", "ktp", "struk", "perspektif"],
        reply: () => ({
          text: `PindaiKaca adalah aplikasi pemindai dokumen cerdas karya Haikal dalam ekosistem Liquid Glass. Mendukung deteksi tepi otomatis, pelurusan perspektif 4-titik dengan kaca pembesar, pembersih bayangan kertas (Magic Color & Dokumen B&W), pembubuhan tanda tangan digital, serta ekspor PDF multi-halaman 100% lokal di browser tanpa server.`,
          actions: [
            { label: "Buka PindaiKaca ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "pindai-kaca")?.liveUrl || "https://kenthungmusthofa.github.io/document-scanner/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("pindai-kaca"); } },
          ],
        }),
      },
      {
        keywords: ["rundown", "kacarundown", "jadwal", "acara", "susunan", "word", "kepanitiaan", "margin", "cuesheet"],
        reply: () => ({
          text: `KacaRundown adalah studio template pembuat rundown acara karya Haikal yang dirancang agar jauh lebih cepat daripada membuat tabel manual di Word. Tersedia 3 template (Resmi Kepanitiaan & Kampus, Korporat Eksekutif, dan Cue Sheet EO), hitung jam & durasi otomatis, kustomisasi kolom & sub-baris rowspan, pilihan ukuran/margin kertas, serta tombol Salin & Tempel langsung ke Microsoft Word.`,
          actions: [
            { label: "Buka KacaRundown ↗", href: PORTFOLIO_CONFIG.additionalProjects.find((p) => p.id === "kaca-rundown")?.liveUrl || "https://kenthungmusthofa.github.io/rundown-template/" },
            { label: "Detail Proyek", onClick: () => { closeAiPanel(); openProjectModal("kaca-rundown"); } },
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
        keywords: ["siapa", "haikal", "fadhili", "profil", "tentang", "identitas"],
        reply: () => ({
          text: `Haikal Fadhili adalah Web Developer & UI Crafter yang merancang aplikasi web dengan perpaduan kedalaman visual Liquid Glass, performa instan tanpa bloat, dan penghormatan penuh pada privasi pengguna.`,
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

    if (best && maxScore > 0) return best.reply();

    return {
      text: `Pertanyaan menarik${greetName}! Sebagai asisten lokal yang berjalan murni di browser ini, saya paling paham seputar karya Pencatat Keuangan, sistem desain Liquid Glass, keahlian teknis Haikal, serta cara berkolaborasi.`,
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

  const askLocalAi = (question) => {
    const clean = question.trim();
    if (!clean) return;
    appendChatBubble("user", clean);

    const typing = document.createElement("div");
    typing.className = "ai-msg ai-msg-bot";
    typing.textContent = "Menyusun jawaban...";
    aiMessages?.appendChild(typing);
    if (aiMessages) aiMessages.scrollTop = aiMessages.scrollHeight;

    const res = buildLocalAiReply(clean);
    const delay = mediaReduceMotion.matches ? 80 : 340;
    window.setTimeout(() => {
      typing.remove();
      appendChatBubble("bot", res.text, res.actions);
    }, delay);
  };

  aiLauncher?.addEventListener("click", () => {
    if (aiPanel?.classList.contains("open")) closeAiPanel();
    else openAiPanel();
  });

  aiCloseBtn?.addEventListener("click", closeAiPanel);

  aiChips?.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      askLocalAi(chip.dataset.q || chip.textContent || "");
    });
  });

  aiForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!aiInput) return;
    const q = aiInput.value;
    aiInput.value = "";
    askLocalAi(q);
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
