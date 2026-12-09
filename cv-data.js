/**
 * Data CV Pribadi — mudah diubah langsung di sini atau melalui tombol "Edit CV" di web.
 * Pengalaman kerja diurutkan dari yang paling TERBARU (index 0).
 */
const DEFAULT_CV_DATA = {
  profile: {
    name: "Clara Angelina",
    brand: "Clara.DEV",
    monogram: "CADM",
    role: "Instruktur Pemrograman",
    location: "Cikarang, Indonesia",
    focus: "Web CV interaktif",
    availability: "Tersedia untuk Kolaborasi & Peran",
    statusBadge: "Open to Work",
    email: "claramaharani@gmail.com",
    phone: "08991234567",
    summary:
      "Tetap semangat, doa dan karya. Semangat terus.... yeay....",
    bio1:
      "Saya sedang berlatih untuk membuat sebuah aplikasi game. Saya dapat memahami pemrograman.",
    bio2:
      "hmmmm tulis apa lagi ya??? yang pasti biodata sendiri sih....",
    bio3:
      "ini juga diisi biodata sendiri ya....",
    highlights: [
      { label: "Portofolio 1", desc: "Pembuatan Nota" },
      { label: "Portofolio 2", desc: "Pembuatan solar panel" },
      { label: "Portofolio 3", desc: "Pembuatan alarm kebakaran" }
    ],
    stats: [
      { value: "2+ Thn", label: "Pengalaman Industri" },
      { value: "3+ Thn", label: "Pengalaman Mengajar di SMK" },
      { value: "5 bulan", label: "Pengalaman Mengajar di ATMI" }
    ],
    personalInfo: [
      { label: "Email", value: "claramahrani@gmail.com" },
      { label: "Domisili", value: "Cikarang Utara" },
      { label: "Pengalaman", value: "3 tahun mengajar elektronika" },
      { label: "Minat", value: "Creative Coding, AI Tools, Design Systems" }
    ],
    languages: [
      { name: "Bahasa Indonesia", level: "Native" },
      { name: "English", level: "Basic" },
      { name: "Mandarin", level: "Dasar (HSK1)" }
    ],
    socials: [
      { label: "Email", value: "claramaharani@gmail.com", href: "mailto:claramaharani@gmail.com", copyable: true },
      { label: "LinkedIn", value: "linkedin.com/in/claramaharani", href: "https://linkedin.com", copyable: false },
      { label: "GitHub", value: "github.com/claramaharani", href: "https://github.com", copyable: false }
    ]
  },

  // Pengalaman kerja diurutkan dari yang paling TERBARU
  experiences: [
    {
      id: "123456",
      isLatest: true,
      role: "Instruktur Coding",
      company: "Polin ATMI",
      location: "Cikarang (Hybrid)",
      period: "Juli 2026 – Sekarang",
      type: "Full-time • Terbaru",
      summary:
        "Memimpin tim beranggotakan 7 engineer dalam merancang platform AI Workspace dan Design System generasi terbaru dengan interaksi real-time berlatensi rendah.",
      tech: ["TypeScript", "Next.js", "Node.js", "HTML5 Canvas", "WebSockets", "PostgreSQL", "Docker"],
      metrics: [
        { value: "+48%", label: "Retensi Pengguna" },
        { value: "0.4s", label: "Waktu Muat Awal" },
        { value: "120K+", label: "Pengguna Aktif/Bln" }
      ],
      achievements: [
        "Merancang arsitektur Design System internal yang memangkas waktu rilis fitur baru hingga 40%.",
        "Mengimplementasikan visualisasi data interaktif berbasis Canvas & GPU acceleration pada 60fps.",
        "Mengoptimalkan pipeline API & caching Redis sehingga latensi rata-rata turun dari 320ms ke 75ms."
      ],
      // Slide terbaru & pencapaian di dalam pengalaman ini
      slides: [
        {
          tag: "SLIDE TERBARU • Q4 2026",
          title: "Peluncuran AI Canvas Studio v3.0",
          date: "Oktober 2026",
          description:
            "Rilis terbesar tahun ini: kanvas kolaboratif multi-user dengan live cursor presence, ornamen visual adaptif, dan asisten layout otomatis.",
          impact: "Mencapai 35.000 workspace aktif dalam 3 minggu pertama peluncuran.",
          highlights: ["Live Multiplayer Cursors", "60fps Pan & Zoom Engine", "Auto-Layout Smart Grid"]
        },
        {
          tag: "INISIATIF • Q2 2026",
          title: "Migrasi Edge Rendering & Streaming UI",
          date: "Mei 2026",
          description:
            "Memindahkan render halaman analitik berat ke Edge SSR + streaming chunks agar pengguna langsung melihat konten kritikal tanpa menunggu seluruh data selesai.",
          impact: "Skor Core Web Vitals (LCP) membaik sebesar 62% di perangkat mobile.",
          highlights: ["Edge Streaming", "Zero-Jank Hydration", "Adaptive Prefetch"]
        },
        {
          tag: "KEPEMIMPINAN • 2025",
          title: "Membangun Nusantara UI Kit & Aksesibilitas",
          date: "September 2025",
          description:
            "Menstandarkan 55+ komponen UI interaktif lengkap dengan dokumentasi Storybook, keyboard navigation, dan audit WCAG AA.",
          impact: "Diadopsi oleh 4 produk internal berbeda dengan 100% konsistensi tema.",
          highlights: ["55+ Komponen", "WCAG AA Compliant", "Token Warna Dinamis"]
        }
      ]
    },
    {
      id: "exp-2",
      isLatest: false,
      role: "Senior Frontend Engineer",
      company: "KaryaCloud Indonesia",
      location: "Bandung / Remote",
      period: "Mar 2023 – Des 2024",
      type: "Full-time",
      summary:
        "Mengembangkan antarmuka dashboard manajemen cloud dan billing system berkapasitas tinggi untuk ribuan pelaku UMKM dan startup.",
      tech: ["React", "TypeScript", "GraphQL", "Tailwind CSS", "Go", "Jest"],
      metrics: [
        { value: "-55%", label: "Bug Produksi" },
        { value: "99.9%", label: "Uptime Dashboard" },
        { value: "35+", label: "Modul Fitur" }
      ],
      achievements: [
        "Membangun sistem monitoring metrik server real-time dengan grafik interaktif dan notifikasi anomali.",
        "Memperkenalkan automated E2E testing yang menurunkan regresi UI saat rilis mingguan.",
        "Berkolaborasi erat dengan tim produk untuk mendesain ulang alur onboarding dari 7 langkah menjadi 3 langkah."
      ],
      slides: [
        {
          tag: "HIGHLIGHT AKHIR • 2024",
          title: "Real-Time Telemetry & Cost Explorer",
          date: "November 2024",
          description:
            "Fitur pelacakan penggunaan server dan estimasi biaya harian secara langsung dengan filter multi-dimensi dan ekspor laporan instan.",
          impact: "Mengurangi tiket komplain terkait tagihan sebesar 38%.",
          highlights: ["Live Charting", "Instant CSV/PDF Export", "Anomaly Alert"]
        },
        {
          tag: "OPTIMASI • 2023",
          title: "Redesign Onboarding & Checkout Flow",
          date: "Agustus 2023",
          description:
            "Merombak total pengalaman pendaftaran layanan cloud agar lebih ringkas, interaktif, dan ramah perangkat seluler.",
          impact: "Tingkat konversi pengguna baru naik dari 24% menjadi 41%.",
          highlights: ["3-Step Flow", "Interactive Pricing", "Mobile-First UI"]
        }
      ]
    },
    {
      id: "exp-3",
      isLatest: false,
      role: "Fullstack Web Developer",
      company: "Studio Lentera Kreatif",
      location: "Yogyakarta",
      period: "Jul 2021 – Feb 2023",
      type: "Full-time",
      summary:
        "Menangani pembuatan website interaktif, portal e-commerce kustom, dan microsite kampanye brand dengan animasi khas serta CMS headless.",
      tech: ["Vue.js", "Laravel", "GSAP", "MySQL", "Three.js", "REST API"],
      metrics: [
        { value: "18+", label: "Situs Klien Rilis" },
        { value: "3x", label: "Engagement Rata-rata" }
      ],
      achievements: [
        "Mengembangkan pengalaman landing page interaktif berbasis animasi scroll & partikel untuk 12+ brand nasional.",
        "Membangun backend API dan panel admin kustom untuk integrasi pembayaran lokal & logistik otomatis.",
        "Meraih penghargaan internal 'Best Interactive Experience' untuk proyek kampanye akhir tahun."
      ],
      slides: [
        {
          tag: "KARYA TERBAIK • 2022",
          title: "Portal Pameran Virtual 3D Interaktif",
          date: "Desember 2022",
          description:
            "Ruang pameran web interaktif lengkap dengan navigasi bebas, partikel atmosfer hidup, dan galeri produk interaktif.",
          impact: "Dikunjungi 85.000+ pengunjung unik selama 10 hari acara berlangsung.",
          highlights: ["3D Interactive Room", "Custom Cursor", "Audio Ambience"]
        },
        {
          tag: "SISTEM • 2022",
          title: "Engine E-Commerce & Multi-Kurir",
          date: "Mei 2022",
          description:
            "Sistem toko online kustom dengan kalkulasi ongkir otomatis, pelacakan resi, dan dashboard inventaris stok.",
          impact: "Memproses lebih dari 12.000 transaksi sukses tanpa downtime.",
          highlights: ["Payment Gateway", "Auto Waybill", "Stock Sync"]
        }
      ]
    },
    {
      id: "exp-4",
      isLatest: false,
      role: "Junior Web & UI Developer",
      company: "Aksara Tech Solutions",
      location: "Jakarta",
      period: "Jan 2020 – Jun 2021",
      type: "Full-time",
      summary:
        "Memulai karier profesional dengan membangun antarmuka aplikasi web perusahaan, slicing desain presisi tinggi, dan integrasi API internal.",
      tech: ["HTML5", "CSS3", "JavaScript", "React", "Express.js", "Git"],
      metrics: [
        { value: "10+", label: "Aplikasi Internal" },
        { value: "100%", label: "Responsive UI" }
      ],
      achievements: [
        "Mengubah mockup Figma menjadi komponen React yang rapi, responsif, dan lintas peramban.",
        "Membantu migrasi sistem pelaporan lama berbasis spreadsheet menjadi aplikasi web terpusat."
      ],
      slides: [
        {
          tag: "PONDASI • 2021",
          title: "Portal HR & Absensi Terpadu",
          date: "April 2021",
          description:
            "Aplikasi web internal untuk pengajuan cuti, rekap kehadiran, dan direktori karyawan yang menggantikan proses manual.",
          impact: "Mempercepat proses persetujuan HR hingga 4x lebih cepat.",
          highlights: ["Self-Service HR", "Clean UI", "Role Access"]
        }
      ]
    }
  ],

  skills: [
    {
      category: "Frontend & Creative UI",
      icon: "✦",
      items: [
        { name: "TypeScript / JavaScript (ES2024)", level: 95 },
        { name: "React / Next.js / Vue.js", level: 93 },
        { name: "HTML5 Canvas / Motion / CSS3", level: 92 },
        { name: "UI/UX Architecture & Design Systems", level: 88 }
      ]
    },
    {
      category: "Backend & Infrastruktur",
      icon: "◈",
      items: [
        { name: "Node.js / Express / NestJS", level: 88 },
        { name: "PostgreSQL / Redis / MongoDB", level: 84 },
        { name: "REST API & GraphQL", level: 90 },
        { name: "Docker / CI-CD / Cloud Edge", level: 80 }
      ]
    }
  ],

  projects: [
    {
      title: "AuraFlow Analytics",
      category: "SaaS & Data",
      year: "2026",
      desc: "Dashboard pemantauan trafik real-time dengan latar belakang shader halus, filter cepat, dan ekspor laporan otomatis.",
      tags: ["Next.js", "Canvas API", "WebSockets"],
      highlight: "45K+ sesi dipantau/hari"
    },
    {
      title: "Nusantara Design Tokens",
      category: "UI System",
      year: "2025",
      desc: "Generator token desain multi-tema dengan pratinjau langsung, kalkulator kontras WCAG, dan ekspor ke CSS/JSON.",
      tags: ["TypeScript", "CSS Variables", "Storybook"],
      highlight: "Open Source • 1.2K Stars"
    },
    {
      title: "Kinetika Interactive Studio",
      category: "Creative Web",
      year: "2025",
      desc: "Eksperimen portofolio generatif dengan kursor bermorfosis, efek magnetik, dan partikel konstelasi adaptif.",
      tags: ["Vanilla JS", "Canvas 2D", "Motion"],
      highlight: "60fps Smooth Physics"
    },
    {
      title: "SakuBisnis POS Cloud",
      category: "SaaS & Data",
      year: "2024",
      desc: "Aplikasi kasir dan manajemen stok berbasis web yang tetap berjalan offline dengan sinkronisasi otomatis.",
      tags: ["React", "IndexedDB", "Node.js"],
      highlight: "Dipakai 600+ Gerai"
    }
  ],

  education: [
    {
      degree: "S1 Teknik Informatika",
      school: "Institut Teknologi Bandung (ITB)",
      period: "2016 – 2020",
      detail: "Fokus pada Rekayasa Perangkat Lunak & Interaksi Manusia-Komputer (IMK). Lulus dengan predikat Cum Laude (IPK 3.78/4.00)."
    }
  ],

  certifications: [
    {
      title: "Google UX Design Professional Certificate",
      issuer: "Coursera / Google",
      year: "2025"
    },
    {
      title: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
      year: "2024"
    },
    {
      title: "Frontend Web Performance & Accessibility Specialist",
      issuer: "Web.dev / W3C Track",
      year: "2023"
    }
  ]
};

const CV_STORAGE_KEY = "cv_interaktif_profile_v1";

function loadCvData() {
  const cloned = JSON.parse(JSON.stringify(DEFAULT_CV_DATA));
  try {
    const saved = localStorage.getItem(CV_STORAGE_KEY);
    if (saved) {
      const overrides = JSON.parse(saved);
      cloned.profile = { ...cloned.profile, ...overrides };
    }
  } catch (err) {
    console.warn("Gagal membaca localStorage:", err);
  }
  return cloned;
}
