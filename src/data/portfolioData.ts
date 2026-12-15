export type PageId = 'beranda' | 'proyek' | 'pengalaman' | 'konsep' | 'kontak';

export type ProjectCategory =
  | 'Semua'
  | 'Aplikasi'
  | 'Web & Digital'
  | 'Proposal Bisnis'
  | 'Bisnis'
  | 'Event';

export interface ProjectAttachment {
  label: string;
  labelEn?: string;
  href: string;
  kind: 'pdf' | 'image' | 'link';
}

export interface PortfolioProject {
  id: string;
  title: string;
  titleEn?: string;
  subtitleCredit?: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  statusLabel?: string;
  statusLabelEn?: string;
  roleLabel?: string;
  roleLabelEn?: string;
  briefSummary: string;
  briefSummaryEn: string;
  scopeNote: string;
  scopeNoteEn?: string;
  explicitTools: string[];
  highlights?: string[];
  highlightsEn?: string[];
  attachments?: ProjectAttachment[];
  externalDeliverableNote?: string;
  externalDeliverableNoteEn?: string;
  imageUrl: string | null;
  imageAlt: string;
  accentColor: 'cobalt' | 'coral' | 'amber' | 'navy';
}

export interface OrganizationRole {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlightCountLabel: string;
}

export interface CommitteeItem {
  id: string;
  number: string;
  event: string;
  division: string;
  affiliation: string;
  year: string;
}

export interface SitemapNode {
  id: PageId;
  order: string;
  title: string;
  slug: string;
  purpose: string;
  sections: string[];
}

export const PROFILE = {
  fullName: 'Naurah Salwaa',
  nicknames: ['Aura', 'Naura', 'Naes'],
  education: 'Institut Informatika Bisnis Darmajaya',
  major: 'Bisnis Digital',
  domicile: 'Langkapura, Bandar Lampung',
  goal: 'Melamar magang dan pekerjaan',
  field: 'Business & Digital',
  email: 'laurathird28@gmail.com',
  socialHandle: '@nauraaslw_',
  styleDirection: 'Warm editorial scrapbook, bold & creative',
  paletteNames: ['Vanilla Cream', 'Buttercream', 'Powder Blue', 'Walnut Brown'],
  achievementsNote: 'Belum dicantumkan pada brief (Prestasi: -).',
  documentationStatus:
    'BentukVerse, Gracebuy Store (Bisnis Aplikasi Premium), dan Blue & Pink telah dilengkapi visual/cover, katalog & pitch deck PDF, laporan proyek, serta tautan website WordPress; file .apk/.aia dan dokumentasi karya lainnya sedang disiapkan.',
  contentTarget2027:
    'Mengembangkan kemampuan mengedit video dan foto, serta memulai pembuatan konten seputar journaling, lifestyle, dan vlog pada awal tahun 2027.',
  aboutFactualSummary:
    'Mahasiswi jurusan Bisnis Digital di Institut Informatika Bisnis Darmajaya, berdomisili di Langkapura, Bandar Lampung. Tertarik mengembangkan skill di dunia digital seperti mengedit video dan foto, dengan target awal tahun 2027 mulai membuat konten seputar journaling, lifestyle, dan vlog. Menguasai Project Planning, Website Base AI, Motion Graphic, Public Speaking, pembuatan Konten Vlog, Trend Transisi Video, serta desain Flyer Base Canva, dan siap melamar magang maupun pekerjaan.',
  skills: [
    'Project Planning',
    'Website Base AI',
    'Motion Graphic',
    'Public Speaking',
    'Konten Vlog',
    'Trend Transisi Video',
    'Flyer Base Canva',
  ],
  tools: ['Canva', 'WordPress', 'MIT App Inventor', 'Google AI Pro', 'Claude', 'CapCut'],
} as const;

export const EDUCATION_TEMPLATE = {
  universityName: 'Institut Informatika Bisnis Darmajaya',
  universityProgram: 'S1 Digital Business',
  universityPeriod: 'Add entry year – Present',
  highSchoolName: 'Add Senior High School (SMA / SMK)',
  highSchoolPeriod: 'Major · Graduation year',
  middleSchoolName: 'Add Junior High School (SMP)',
  middleSchoolPeriod: 'Years attended',
  languages: 'Indonesian (Native) · Add other languages',
} as const;

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'bentuk-verse',
    title: 'Aplikasi Bentuk Verse',
    titleEn: 'BentukVerse Mobile App',
    category: 'Aplikasi',
    statusLabel: 'Prototype Android · 94,48% Uji Pengguna',
    statusLabelEn: 'Android Prototype · 94.48% User Score',
    roleLabel: 'Ketua Tim (NPM 2512140073)',
    roleLabelEn: 'Team Lead (NPM 2512140073)',
    briefSummary:
      'Prototype aplikasi mobile Android berbasis MIT App Inventor untuk memusatkan profil talent, katalog film/series, dan informasi agensi Bentuk Management.',
    briefSummaryEn:
      'An Android app prototype built in MIT App Inventor to bring Bentuk Management’s talent roster, movie/series catalog, and agency info into one clean space.',
    scopeNote:
      'Dirancang bersama anggota tim Bagus Multiarona (Dosen Pengampu: Ari Purnomo, S.Kom., M.M.T.) menggunakan model Prototype dan pengelolaan data statis tanpa database agar ringan serta dapat berjalan mandiri di Android.',
    scopeNoteEn:
      'Built alongside teammate Bagus Multiarona (Lecturer: Ari Purnomo, S.Kom., M.M.T.) with a fast, offline-friendly setup and zero database lag.',
    explicitTools: ['MIT App Inventor'],
    highlights: [
      'Platform & Metode: MIT App Inventor (Designer & Blocks visual drag-and-drop) dengan model Prototype dan data statis tanpa database.',
      'Struktur 6 Layar: Welcome Screen (Screen1), Home (HomesScreen), Our Talents (filter Actor/Actress), Talent Detail & Talent Detail New, Works (Movies/Series), dan About Bentuk Management.',
      'Validasi Ahli & Pengujian Perangkat: Lulus 100% validasi Ahli Media & Ahli IT serta 13 skenario Blackbox pada OPPO A74 dan Samsung A03.',
      'Uji Kelayakan Pengguna: Meraih skor rata-rata 94,48% (kategori Sangat Baik; kepuasan keseluruhan 96,89%) dari 45 responden menggunakan skala Likert.',
    ],
    highlightsEn: [
      'Built in MIT App Inventor using visual Designer & Blocks with a lightweight static data setup.',
      '6 core screens: Welcome, Home, Our Talents (Actor/Actress filters), Talent Profile, Works (Movies/Series), and Agency About.',
      'Passed 100% IT & media expert reviews, 13 Blackbox scenarios, and live testing on OPPO A74 & Samsung A03.',
      'Scored 94.48% average user feasibility (96.89% satisfaction) across 45 Likert-scale testers.',
    ],
    attachments: [
      {
        label: 'Buka Mockup UI 5 Layar (Gambar)',
        labelEn: 'Open 5-Screen UI Mockup (Image)',
        href: '/assets/aistudio/WhatsApp_Image_2026-10-16_at_09.07.15_b8ad8eac.jpeg',
        kind: 'image',
      },
      {
        label: 'Buka Slide Presentasi BentukVerse (PDF)',
        labelEn: 'Open BentukVerse Pitch Deck (PDF)',
        href: '/assets/aistudio/Black___Yellow_Modern_Mining_Company_Profile_Presentation__1__072a875f.pdf',
        kind: 'pdf',
      },
      {
        label: 'Buka Laporan Proyek Mobile (PDF)',
        labelEn: 'Open Mobile Project Report (PDF)',
        href: '/assets/aistudio/Laporan_ProyekMobile.final.__docx_compressed_833a64b0.pdf',
        kind: 'pdf',
      },
    ],
    externalDeliverableNote:
      'File installer/proyek Android (.apk / .aia) belum tertaut — unggah berkas ke Google Drive (akses publik) atau GitHub lalu tempel link-nya agar bisa dijadikan tombol unduh.',
    externalDeliverableNoteEn:
      'Android installer/source files (.apk / .aia) aren’t linked yet—stay tuned for the download link.',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-10-16_at_09.07.15_b8ad8eac.jpeg',
    imageAlt:
      'System design board and 5-screen Android interface mockup for BentukVerse app in MIT App Inventor',
    accentColor: 'cobalt',
  },
  {
    id: 'biomare',
    title: 'Biomare',
    titleEn: 'Biomare',
    category: 'Proposal Bisnis',
    statusLabel: 'Sedang Dijalankan',
    statusLabelEn: 'Ongoing',
    briefSummary:
      'Penyusunan dan pengembangan proposal bisnis Biomare yang saat ini sedang saya jalankan.',
    briefSummaryEn: 'A fresh business proposal concept for Biomare that I’m currently building out.',
    scopeNote:
      'Ringkasan konsep bisnis dan materi presentasi proposal sedang dalam tahap pengembangan.',
    scopeNoteEn: 'Currently shaping the business model, brand angle, and pitch deck.',
    explicitTools: [],
    imageUrl: '/src/assets/images/project_biomare_1797226286423.jpg',
    imageAlt: 'Biomare business proposal presentation layout',
    accentColor: 'navy',
  },
  {
    id: 'saisfi',
    title: 'Bisnis Undangan Digital Saisfi',
    titleEn: 'Saisfi Digital Invites',
    category: 'Proposal Bisnis',
    statusLabel: 'Lomba BPC Ship 2026 · Sedang Dijalankan',
    statusLabelEn: 'BPC Ship 2026 Competition · Ongoing',
    briefSummary:
      'Konsep bisnis undangan digital Saisfi yang sedang saya jalankan untuk Lomba BPC Ship 2026.',
    briefSummaryEn:
      'A modern digital invitation startup idea I’m pitching and building for the BPC Ship 2026 competition.',
    scopeNote:
      'Proposal dan pengembangan konsep bisnis ini sedang berjalan aktif untuk kompetisi Lomba BPC Ship 2026.',
    scopeNoteEn: 'Actively refining the pitch deck and product concept for BPC Ship 2026.',
    explicitTools: [],
    imageUrl: null,
    imageAlt: 'Editorial card for Saisfi Digital Invites BPC Ship 2026 business proposal',
    accentColor: 'cobalt',
  },
  {
    id: 'leo-pictures',
    title: 'Website Leo Pictures',
    titleEn: 'Leo Pictures Website',
    category: 'Web & Digital',
    statusLabel: 'WordPress',
    statusLabelEn: 'WordPress Build',
    briefSummary: 'Pengembangan website untuk Leo Pictures menggunakan platform WordPress.',
    briefSummaryEn: 'A sleek WordPress showcase website crafted for Leo Pictures.',
    scopeNote:
      'Dikembangkan menggunakan WordPress. Tautan dan dokumentasi tampilan halaman akan ditambahkan menyusul.',
    scopeNoteEn: 'Built on WordPress with a clean portfolio flow—live link and previews dropping soon.',
    explicitTools: ['WordPress'],
    imageUrl: '/src/assets/images/project_leo_pictures_1797226286910.jpg',
    imageAlt: 'Leo Pictures WordPress website showcase displayed on laptop screen',
    accentColor: 'cobalt',
  },
  {
    id: 'blue-pink-shopee',
    title: 'Website Bisnis Blue & Pink (WordPress & Shopee)',
    titleEn: 'Blue & Pink Storefront (WordPress & Shopee)',
    category: 'Web & Digital',
    statusLabel: 'Venture Journey 77,77% · Website Aktif',
    statusLabelEn: '77.77% Venture Score · Live Site',
    roleLabel: 'CEO · Tim Venture (Wadhwani Foundation)',
    roleLabelEn: 'CEO · Venture Team (Wadhwani Foundation)',
    briefSummary:
      'Pengembangan website WordPress dan analisis kelayakan usaha (Venture Journey) brand fashion Blue & Pink di Lampung yang menghadirkan produk blouse serta hijab/pashmina modern berkualitas nyaman dengan fitur AI pemilihan ukuran.',
    briefSummaryEn:
      'WordPress storefront and startup viability study for Blue & Pink—a Lampung fashion label pairing comfy modern blouses and pashminas with AI-assisted size picks.',
    scopeNote:
      'Dikerjakan bersama Bagus Multi Arona (COO) dan Putri Cahyani (CMO) di IIB Darmajaya dalam program Wadhwani Foundation, mencakup prototipe digital Canva, storefront WordPress (bluepinkdotid.wordpress.com), serta model penjualan Shopee dan TikTok Shop.',
    scopeNoteEn:
      'Teamed up with Bagus Multi Arona (COO) and Putri Cahyani (CMO) at IIB Darmajaya under Wadhwani Foundation—blending Canva prototypes, WordPress (bluepinkdotid.wordpress.com), Shopee, and TikTok Shop.',
    explicitTools: ['WordPress', 'Canva'],
    highlights: [
      'Tim & Peran (IIB Darmajaya): Naurah Salwaa sebagai CEO (memimpin & mengeksekusi), Bagus Multi Arona sebagai COO (produksi), dan Putri Cahyani sebagai CMO (promosi, penjualan & riset) dengan pendampingan Wadhwani Foundation.',
      'Validasi Pasar & Prototipe: Wawancara 30 konsumen potensial (10 luring & 20 daring) serta uji prototipe digital Canva kepada 30 responden (17 menyukai kombinasi harga terjangkau, warna, dan desain).',
      'Produk, Kanal & Keunggulan: Blouse (Rp150.000) dan Pashmina (Rp80.000) untuk perempuan usia 17–30 tahun via WordPress (bluepinkdotid.wordpress.com), Shopee, TikTok Shop, Instagram, serta fitur AI untuk membantu pemilihan ukuran pelanggan.',
      'Kelayakan & Proyeksi Tahun 1: Meraih Indeks Kelangsungan Hidup Ventura Wadhwani 77,77%, target penjualan 50–100 unit/bulan, proyeksi pendapatan Rp360.000.000, proyeksi laba bersih Rp90.000.000, dan titik impas (BEP) pada bulan ke-5.',
    ],
    highlightsEn: [
      'Venture crew (IIB Darmajaya): Naurah Salwaa (CEO), Bagus Multi Arona (COO), and Putri Cahyani (CMO) with Wadhwani Foundation mentorship.',
      'Customer research: 30 real interviews (10 in-person, 20 online) + Canva prototype tests with 30 users who loved the pricing and style mix.',
      'Lineup & channels: Blouses (IDR 150k) & Pashminas (IDR 80k) for women 17–30 on WordPress (bluepinkdotid.wordpress.com), Shopee, TikTok Shop, Instagram + an AI size helper.',
      'Year-1 outlook: 77.77% Wadhwani Venture Viability Index, IDR 360M projected revenue, IDR 90M net profit, and break-even by Month 5.',
    ],
    attachments: [
      {
        label: 'Buka Website Blue & Pink (WordPress)',
        labelEn: 'Visit Blue & Pink Website',
        href: 'https://bluepinkdotid.wordpress.com/',
        kind: 'link',
      },
      {
        label: 'Buka Pitch Deck Venture Journey (PDF · 40 Hal)',
        labelEn: 'Open Venture Journey Deck (PDF)',
        href: '/assets/aistudio/venture-journey_89adf6b6.pdf',
        kind: 'pdf',
      },
      {
        label: 'Lihat Cover Profil Blue & Pink (Gambar)',
        labelEn: 'View Blue & Pink Brand Slide',
        href: '/assets/aistudio/blue_pink_cover.png',
        kind: 'image',
      },
    ],
    imageUrl: '/assets/aistudio/blue_pink_cover.png',
    imageAlt:
      'Blue & Pink Lampung fashion brand slide from Wadhwani Foundation Venture Journey deck',
    accentColor: 'coral',
  },
  {
    id: 'aplikasi-premium',
    title: 'Gracebuy Store (Bisnis Aplikasi Premium)',
    titleEn: 'Gracebuy Store (Premium Apps)',
    category: 'Bisnis',
    statusLabel: 'Bisnis Digital Aktif · Order via WA',
    statusLabelEn: 'Active Business · WhatsApp Order',
    roleLabel: 'Owner & Pengelola Toko',
    roleLabelEn: 'Founder & Store Operator',
    briefSummary:
      'Lini bisnis penyediaan layanan aplikasi premium (Streaming, Music, Editing & Education App) di bawah nama toko Gracebuy Store dengan pemesanan langsung melalui WhatsApp 081220006035.',
    briefSummaryEn:
      'My active digital shop, Gracebuy Store, hooking users up with affordable Streaming, Music, Editing, and Study app plans straight through WhatsApp.',
    scopeNote:
      'Mengelola katalog produk 56 halaman, pilihan paket Sharing/Private/Famplan/Indplan, edukasi syarat garansi & verifikasi login pembeli, serta layanan pemesanan harian melalui WhatsApp (081220006035).',
    scopeNoteEn:
      'Managing a 56-page catalog, flexible Sharing/Private/Famplan/Indplan tiers, warranty guides, and daily customer orders at WhatsApp 081220006035.',
    explicitTools: [],
    highlights: [
      '4 Kategori Katalog: Streaming App (Netflix, Disney+, YouTube, iQIYI, WeTV, Vidio, Viu, LokLok, Bstation, Prime Video, dll.), Music App (Spotify & Apple Music), Editing App (Canva, CapCut, Wink, Meitu, Lightroom, ibis Paint, Alight Motion, Remini, dll.), serta Education & Productivity App (Gemini AI, ChatGPT, Zoom, Duolingo, Grammarly, Scribd, CamScanner, GetContact).',
      'Variasi Paket & Panduan Pembeli: Menyediakan paket Sharing (1P1U/1P2U), Semi-Private, Private, Indplan, Famplan, dan Famhead dilengkapi panduan ketentuan garansi serta verifikasi SS Login.',
      'Kanal Pemesanan Langsung: Konsultasi paket dan pemesanan dilayani melalui WhatsApp di 081220006035.',
    ],
    highlightsEn: [
      '4 product categories: Streaming (Netflix, Disney+, YouTube, iQIYI, WeTV, Viu, Prime Video), Music (Spotify & Apple Music), Editing (Canva, CapCut, Wink, Lightroom, Alight Motion), and Study/AI (Gemini AI, ChatGPT, Zoom, Duolingo, Grammarly, Scribd).',
      'Flexible plans including Sharing (1P1U/1P2U), Semi-Private, Private, Indplan, Famplan, and Famhead with clear warranty & login guides.',
      'Fast direct order support via WhatsApp at 081220006035.',
    ],
    attachments: [
      {
        label: 'Pesan via WhatsApp (081220006035)',
        labelEn: 'Order via WhatsApp (081220006035)',
        href: 'https://wa.me/6281220006035',
        kind: 'link',
      },
      {
        label: 'Buka Katalog Gracebuy Store (PDF · 56 Hal)',
        labelEn: 'Open Gracebuy Store Catalog (PDF)',
        href: '/assets/aistudio/Katalog_GracebuyStore_Updated.pdf',
        kind: 'pdf',
      },
      {
        label: 'Lihat Cover Gracebuy Store (Gambar)',
        labelEn: 'View Gracebuy Store Cover',
        href: '/assets/aistudio/gracebuy_store_cover.png',
        kind: 'image',
      },
    ],
    externalDeliverableNote:
      'Cover depan PDF telah diperbarui ke desain gracebuy.store; sebagian gambar bawaan template Canva di halaman dalam masih mempertahankan tata letak asli dari berkas katalog yang diunggah.',
    externalDeliverableNoteEn:
      'PDF cover is updated to the gracebuy.store look while keeping the inner catalog layout clean and readable.',
    imageUrl: '/assets/aistudio/gracebuy_store_cover.png',
    imageAlt: 'Gracebuy Store official digital catalog cover',
    accentColor: 'cobalt',
  },
  {
    id: 'nowgracestudio',
    title: 'Nowgracestudio',
    titleEn: 'Nowgracestudio',
    category: 'Bisnis',
    statusLabel: 'Next Business Project',
    statusLabelEn: 'Next Business Project',
    briefSummary:
      'Next business project yang berfokus pada produk kreatif scrapbook frame.',
    briefSummaryEn:
      'My next business venture crafting aesthetic custom scrapbook frames to turn photobooth strips and memories into keepsake art.',
    scopeNote:
      'Next business project yang menghadirkan produk custom scrapbook frame.',
    scopeNoteEn:
      'Designing personalized wooden frames layered with photobooth strips, ribbons, stickers, and curated paper details.',
    explicitTools: [],
    attachments: [
      {
        label: 'Foto Dual Frame Nowgracestudio',
        labelEn: 'View Dual Scrapbook Frames (Photo)',
        href: '/assets/aistudio/Beadsbysinta_on_ig_837b1c98.jpeg',
        kind: 'image',
      },
      {
        label: 'Foto Single Scrapboard Nowgracestudio',
        labelEn: 'View Single Scrapbook Frame (Photo)',
        href: '/assets/aistudio/scrap_board______c495bc9f.jpeg',
        kind: 'image',
      },
    ],
    imageUrl: '/assets/aistudio/Beadsbysinta_on_ig_837b1c98.jpeg',
    imageAlt: 'Custom wooden scrapbook frames from Nowgracestudio with photobooth strips and ribbons',
    accentColor: 'coral',
  },
  {
    id: 'journaling-event',
    title: 'Event Journaling',
    titleEn: 'Event Journaling',
    subtitleCredit: 'by nowgrace studio',
    category: 'Event',
    statusLabel: 'Rencana Next Project · Februari',
    statusLabelEn: 'Next Project · February Drop',
    briefSummary:
      'Rencana proyek acara kreatif Event Journaling yang dijadwalkan berlangsung pada bulan Februari.',
    briefSummaryEn:
      'An upcoming February hangout & creative workshop where people craft journals, swap cute stickers, and slow down together.',
    scopeNote:
      'Konsep acara dan rangkaian kegiatan kreatif journaling sedang dipersiapkan untuk pelaksanaan bulan Februari.',
    scopeNoteEn:
      'Prepping the creative gathering concept, custom stationery look, and sticker club vibe for this February launch.',
    explicitTools: [],
    attachments: [
      {
        label: 'Desain Buku Event Journal',
        labelEn: 'View Event Journal Cover Design',
        href: '/assets/aistudio/Creating_event_journal_design_eaf65072_fdb921b2.jpg',
        kind: 'image',
      },
      {
        label: 'Desain Amplop & Stiker Event Journal',
        labelEn: 'View Sticker & Envelope Concept',
        href: '/assets/aistudio/Requesting_event_journal_design___e3093342_33cb6c2c.jpg',
        kind: 'image',
      },
    ],
    imageUrl: '/assets/aistudio/Creating_event_journal_design_eaf65072_fdb921b2.jpg',
    imageAlt: 'Event Journaling notebook design by nowgrace studio on kraft paper',
    accentColor: 'amber',
  },
];

export const ORGANIZATION_ROLES: OrganizationRole[] = [
  {
    id: 'ukm-assalam',
    organization: 'UKM Assalam',
    role: 'Koordinator Medkom',
    period: '2025 – Sekarang',
    highlightCountLabel: '4 kepanitiaan tercatat',
  },
  {
    id: 'hipmi-pt',
    organization: 'HIPMI PT Darmajaya',
    role: 'Anggota (Divisi Creative di setiap event)',
    period: '2025 – 2026',
    highlightCountLabel: 'Aktif masuk Divisi Creative pada setiap event HIPMI',
  },
  {
    id: 'ukm-dcfc',
    organization: 'UKM DCFC Darmajaya',
    role: 'Anggota Perfilman',
    period: '2025 – 2026',
    highlightCountLabel: '1 festival film tingkat provinsi',
  },
  {
    id: 'generasi-qurani',
    organization: 'Generasi Qurani',
    role: 'Pengabdian Masyarakat & Panitia',
    period: '2025 – 2026',
    highlightCountLabel: 'Pengabdian masyarakat, Berkurban.org & panitia wisuda',
  },
];

export const COMMITTEE_ITEMS: CommitteeItem[] = [
  {
    id: 'panti-asuhan',
    number: '01',
    event: 'Goes to Panti Asuhan',
    division: 'Divisi Medkom',
    affiliation: 'UKM Assalam',
    year: '2025',
  },
  {
    id: 'goes-to-school',
    number: '02',
    event: 'Goes to School',
    division: 'Divisi Medkom',
    affiliation: 'UKM Assalam',
    year: '2026',
  },
  {
    id: 'kampung-inggris',
    number: '03',
    event: 'Kampung Inggris x UKM Assalam',
    division: 'Divisi Medkom',
    affiliation: 'UKM Assalam',
    year: '2026',
  },
  {
    id: 'meetup-fsldk',
    number: '04',
    event: 'Meet Up FSLDK',
    division: 'Divisi Acara',
    affiliation: 'UKM Assalam',
    year: '2026',
  },
  {
    id: 'youth-business-camp',
    number: '05',
    event: 'Youth Business Camp',
    division: 'Panitia Camp',
    affiliation: 'Darmajaya',
    year: '2026',
  },
  {
    id: 'hipmi-munas',
    number: '06',
    event: 'HIPMI x Munas',
    division: 'Divisi Creative',
    affiliation: 'HIPMI PT Darmajaya',
    year: '2026',
  },
  {
    id: 'hipmi-championship',
    number: '07',
    event: 'HIPMI Championship',
    division: 'Divisi Creative',
    affiliation: 'HIPMI PT Darmajaya',
    year: '2026',
  },
  {
    id: 'festival-film-lampung',
    number: '08',
    event: 'Event Festival Film Lampung',
    division: 'Divisi Acara',
    affiliation: 'UKM DCFC Darmajaya',
    year: '2026',
  },
  {
    id: 'berkurban-org',
    number: '09',
    event: 'Berkurban.org',
    division: 'Dokumentasi Project & Humas (Berbagi Qurban ke Masyarakat)',
    affiliation: 'Generasi Qurani',
    year: '2025–2026',
  },
  {
    id: 'wisuda-gq',
    number: '10',
    event: 'Panitia Wisuda Generasi Qurani',
    division: 'Panitia',
    affiliation: 'Generasi Qurani',
    year: '2026',
  },
];

export const SITEMAP_NODES: SitemapNode[] = [
  {
    id: 'beranda',
    order: '01',
    title: 'Beranda',
    slug: '/',
    purpose: 'Menampilkan perkenalan pribadi dalam bahasa Inggris yang mudah dipahami, ringkasan keahlian, proyek pilihan, dan akses cepat ke CV.',
    sections: [
      'Hero Split berbahasa Inggris dengan sudut pandang pribadi',
      'Ringkasan identitas akademik, proyek, organisasi & tools',
      'Pratinjau Proyek Pilihan',
      'Keahlian Inti & Ekosistem Tools',
    ],
  },
  {
    id: 'proyek',
    order: '02',
    title: 'Proyek',
    slug: '/proyek',
    purpose:
      'Menampilkan seluruh proyek, proposal bisnis berjalan (Biomare & Bisnis Undangan Digital Saisfi — Lomba BPC Ship 2026), bisnis berjalan, next business project Nowgracestudio, dan rencana Event Journaling Februari.',
    sections: [
      'Filter Interaktif (Semua, Aplikasi, Web & Digital, Proposal Bisnis, Bisnis, Event)',
      'Kartu Proyek, Proposal Bisnis, Bisnis & Event beserta Modal Detail',
      'Pemetaan tools yang disebut eksplisit pada brief',
    ],
  },
  {
    id: 'pengalaman',
    order: '03',
    title: 'Pengalaman',
    slug: '/pengalaman',
    purpose: 'Merangkum rekam jejak organisasi dan 10 keterlibatan kepanitiaan lintas divisi Medkom, Creative, dan Acara.',
    sections: [
      'Peran Organisasi Aktif (UKM Assalam, HIPMI PT, DCFC, Generasi Qurani)',
      'Linimasa Kepanitiaan 2025–2026',
      'Catatan transparan bagian Prestasi',
    ],
  },
  {
    id: 'konsep',
    order: '04',
    title: 'Konsep & Sitemap',
    slug: '/konsep',
    purpose: 'Mendokumentasikan strategi personal branding, arsitektur sitemap, sistem warna, dan rancangan konten.',
    sections: [
      'Arah Personal Branding & Gaya Creative, Bold & Colorful',
      'Hierarki Warna Vanilla Cream, Buttercream, Powder Blue & Walnut Brown',
      'Peta Sitemap Interaktif & Rancangan Konten per Halaman',
    ],
  },
  {
    id: 'kontak',
    order: '05',
    title: 'Kontak',
    slug: '/kontak',
    purpose: 'Menyediakan kanal komunikasi langsung untuk rekruter magang/kerja beserta akses Asisten AI Portofolio.',
    sections: [
      'Email langsung (laurathird28@gmail.com)',
      'Akun sosial (@nauraaslw_)',
      'Akses cepat Unduh CV & Asisten AI Portofolio',
    ],
  },
];

export const PERSONAL_BRANDING_BLUEPRINT = {
  positioningStatement:
    'Talenta Bisnis Digital yang memadukan Project Planning, Website Base AI, Motion Graphic, Public Speaking, Konten Vlog, Trend Transisi Video, serta desain Flyer Base Canva dalam eksekusi yang kreatif, hangat, dan terstruktur.',
  voiceAttributes: [
    {
      label: 'Komunikatif & Terjun ke Masyarakat',
      detail:
        'Teruji lewat peran Koordinator Medkom UKM Assalam, Humas & Dokumentasi Project di Berkurban.org, serta pengabdian di Generasi Qurani.',
    },
    {
      label: 'Kreatif & Konsisten di Produksi Visual',
      detail:
        'Aktif masuk Divisi Creative di setiap event HIPMI PT Darmajaya, anggota perfilman UKM DCFC, dan gemar mengedit foto maupun video.',
    },
    {
      label: 'Berbasis Bisnis, AI & Rencana Konten 2027',
      detail:
        'Memadukan latar belakang Bisnis Digital Darmajaya, tools AI modern, dan target awal 2027 untuk memulai konten journaling, lifestyle, dan vlog.',
    },
  ],
  colorSystem: [
    {
      name: 'Vanilla Cream',
      hex: '#FFF8E2',
      role: 'Kanvas latar utama bernuansa kertas grid hangat yang bersih dan nyaman dibaca rekruter.',
    },
    {
      name: 'Buttercream',
      hex: '#FFEFB9',
      role: 'Aksen catatan editorial, highlight interaktif, dan kartu informasi kreatif yang lembut.',
    },
    {
      name: 'Powder Blue',
      hex: '#BCD1DE',
      role: 'Penyeimbang visual sejuk untuk bingkai profil, panel showcase, dan kartu proyek terpilih.',
    },
    {
      name: 'Walnut Brown',
      hex: '#5E442E',
      role: 'Warna utama tipografi, header navigasi, dan bingkai struktural agar tampil tegas dan elegan.',
    },
  ],
} as const;
