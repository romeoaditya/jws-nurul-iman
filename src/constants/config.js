export const FALLBACK_BG_URL = "/images/backgrounds/magrib.png";

export const PRAYER_BG_MAP = {
  subuh: "/images/backgrounds/shubuh.png",
  syuruq: "/images/backgrounds/syuruq.png",
  dzuhur: "/images/backgrounds/zuhur.png",
  ashar: "/images/backgrounds/ashar.png",
  maghrib: "/images/backgrounds/magrib.png",
  isya: "/images/backgrounds/isya.png",
};

export const TITLE_SECURITY_PASSWORD = "romeoaditya";

export const FIREBASE_DATABASE_URL =
  import.meta.env.VITE_FIREBASE_DATABASE_URL ||
  "https://jwsrap-394be-default-rtdb.asia-southeast1.firebasedatabase.app";
export const FIREBASE_CONFIG_PATH = "/jws_config.json";
export const FIREBASE_SYNC_INTERVAL_MS = 5000;
export const SCHEDULE_RETRY_COOLDOWN_MS = 60000;

export const STORAGE_KEYS = {
  config: "jws_jasma_config",
  schedule: "jws_jasma_schedule",
};

export const DEFAULT_PRAYER_TIMES = {
  subuh: "04:14",
  syuruq: "05:34",
  dzuhur: "11:55",
  ashar: "15:22",
  maghrib: "18:10",
  isya: "19:26",
};

export const DEFAULT_GALLERY_ITEMS = [
  { checked: true, url: "/images/backgrounds/ashar.png", caption: "KEGIATAN KERJABAKTI HARI MINGGU KEMARIN" },
  { checked: true, url: "/images/backgrounds/magrib.png", caption: "KAJIAN RUTIN JAMAAH MASJID" },
  { checked: false, url: "", caption: "PERSIAPAN SHOLAT BERJAMAAH" },
  { checked: false, url: "", caption: "BAKTI SOSIAL & SANTUNAN" },
  { checked: false, url: "", caption: "PERINGATAN HARI BESAR ISLAM" },
  { checked: false, url: "", caption: "KEGIATAN TPA / REMAJA MASJID" },
  { checked: false, url: "", caption: "PENATAAN LINGKUNGAN MASJID" },
  { checked: false, url: "", caption: "DOKUMENTASI KEGIATAN DKM" },
];

export const THEME_PRESETS = {
  "gold-classic": { clockColor: "#fb923c", spotColor: "#fb923c", clockFont: "tabular-modern" },
  "emerald-modern": { clockColor: "#34d399", spotColor: "#34d399", clockFont: "tabular-modern" },
  "royal-kiosk": { clockColor: "#38bdf8", spotColor: "#38bdf8", clockFont: "mono-led" },
  "amber-warm": { clockColor: "#fb923c", spotColor: "#fb923c", clockFont: "rounded-soft" },
  "ivory-minimal": { clockColor: "#f8fafc", spotColor: "#facc15", clockFont: "tabular-modern" },
  "turquoise-night": { clockColor: "#2dd4bf", spotColor: "#2dd4bf", clockFont: "mono-led" },
  "crimson-majlis": { clockColor: "#fda4af", spotColor: "#fb7185", clockFont: "serif-classic" },
  "silver-slate": { clockColor: "#e2e8f0", spotColor: "#38bdf8", clockFont: "rounded-soft" },
};

export const DEFAULT_CONFIG = {
  pagesActive: { 1: true, 2: true, 3: true, 4: true },
  pageDurations: { 1: 15, 2: 10, 3: 10, 4: 12 },
  bgMode: "auto",
  bgUrl: FALLBACK_BG_URL,
  gradColors: ["#0f172a", "#065f46", "#0e7490", "#1e1b4b"],
  overlayOpacity: 40,
  cityId: "1225",
  scheduleOffsetMin: 0,
  logoMode: "https://img.magnific.com/premium-vector/blue-mosque-with-blue-dome-mosque-logo_641822-993.jpg?w=740",
  logoCustomUrl: "",
  logoSize: 4.5,
  titleText: "MASJID JAMI NURUL IMAN",
  addressText: "Jl. H. Makasuci, Kel. Serua, Bojongsari, Kota Depok, Jawa Barat",
  titleAlign: "center",
  titleColor: "#ffffff",
  titleSize: 2.3,
  dateColor: "#ffffff",
  theme: "gold-classic",
  clockPos: "right",
  clockFont: "tabular-modern",
  clockStyle: "clean",
  clockColor: "#fb923c",
  clockSize: 4.6,
  spotColor: "#fb923c",
  rightInfoText: "Isra Mi'raj 127 hari lagi",
  prayerColor: "#ffffff",
  prayerSize: 3.9,
  headSize: 1.65,
  countdownColor: "#fdba74",
  countdownSize: 2.15,
  phaseDurationsMin: {
    pre: 3,
    adzan: 5,
    iqomah: 5,
    jumatTausiyah: 5,
    jumatAdzan: 5,
    jumatKhutbah: 10,
  },
  phaseSizesRem: {
    preTitle: 3.6,
    adzanTitle: 3.6,
    iqomahTitle: 3.4,
    timer: 7.2,
    message: 2.2,
  },
  marqueeText: "Janganlah engkau marah, niscaya bagimu surga • Luruskan dan rapatkan shaf sebelum sholat dimulai",
  marqueeColor: "#ffffff",
  marqueeSize: 1.9,
  marqueeSpeed: 24,
  jumat: {
    imam: "Ust. H. Ahmad Fauzi, Lc",
    khotib: "Dr. KH. M. Ridwan",
    muadzin: "Bpk. Hendra Wijaya",
    bilal: "Bpk. Salman Alfarisi",
    roleColor: "#fb923c",
    roleSize: 2.2,
    nameColor: "#ffffff",
    nameSize: 3.2,
  },
  announcement: {
    text: "PENGUMUMAN & LAPORAN KAS MASJID — Kajian Rutin ba'da Maghrib & Laporan Keuangan Mingguan DKM.",
    color: "#ffffff",
    size: 3.1,
    kasMasuk: "Rp 2.500.000",
    kasDigunakan: "Rp 1.200.000",
    kasSisa: "Rp 1.300.000",
    kasKeterangan: "Infaq Jumat & Operasional Kebersihan Masjid",
    kasAnim: "stag",
    kasColor: "#ffffff",
    kasLabelColor: "#fb923c",
    kasSize: 2.2,
    kasDescSize: 1.6,
  },
  galleryInterval: 5,
  galleryPhotos: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item })),
};

export function cloneDefaultConfig() {
  return {
    ...DEFAULT_CONFIG,
    pagesActive: { ...DEFAULT_CONFIG.pagesActive },
    pageDurations: { ...DEFAULT_CONFIG.pageDurations },
    gradColors: [...DEFAULT_CONFIG.gradColors],
    phaseDurationsMin: { ...DEFAULT_CONFIG.phaseDurationsMin },
    phaseSizesRem: { ...DEFAULT_CONFIG.phaseSizesRem },
    jumat: { ...DEFAULT_CONFIG.jumat },
    announcement: { ...DEFAULT_CONFIG.announcement },
    galleryPhotos: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item })),
  };
}
