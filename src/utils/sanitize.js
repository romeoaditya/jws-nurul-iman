import {
  DEFAULT_CONFIG,
  DEFAULT_GALLERY_ITEMS,
  FALLBACK_BG_URL,
  cloneDefaultConfig,
} from "../constants/config";

export function sanitizeUrl(rawUrl, fallback = FALLBACK_BG_URL) {
  if (!rawUrl || typeof rawUrl !== "string") return fallback;
  const cleaned = rawUrl.trim();
  if (!cleaned) return fallback;
  if (/^(https?:\/\/|data:image\/(?:png|jpe?g|gif|webp|bmp|svg\+xml);base64,|blob:|\.{0,2}\/)/i.test(cleaned)) {
    return cleaned.replace(/["'<>\\]/g, "");
  }
  return fallback;
}

export function sanitizeHexColor(rawColor, fallback) {
  if (typeof rawColor !== "string") return fallback;
  const trimmed = rawColor.trim();
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed : fallback;
}

export function normalizeConfigObject(parsed) {
  const safeParsed = parsed && typeof parsed === "object" ? parsed : {};
  const mergedPhotos = DEFAULT_GALLERY_ITEMS.map((def, idx) => {
    const src =
      Array.isArray(safeParsed.galleryPhotos) && safeParsed.galleryPhotos[idx]
        ? safeParsed.galleryPhotos[idx]
        : def;
    const rawUrl = typeof src.url === "string" ? src.url : def.url;
    const isExternalUnsplash = rawUrl.includes("images.unsplash.com");
    return {
      checked: Boolean(src.checked),
      url: isExternalUnsplash ? def.url : rawUrl,
      caption: typeof src.caption === "string" ? src.caption : def.caption,
    };
  });

  const migratedClockFont =
    !safeParsed.fontMigratedV2 && safeParsed.clockFont === "serif-classic"
      ? "tabular-modern"
      : safeParsed.clockFont;

  const isOldDefaultBg =
    typeof safeParsed.bgUrl === "string" &&
    (safeParsed.bgUrl.includes("photo-1512632578888-169bbbc64f33") ||
      safeParsed.bgUrl.includes("sunset-mosque.png"));
  const migratedBgUrl =
    !safeParsed.bgMigratedV3 && isOldDefaultBg
      ? FALLBACK_BG_URL
      : safeParsed.bgUrl;

  const migratedBgMode =
    !safeParsed.bgModeMigratedV6 && safeParsed.bgMode === "image"
      ? "auto"
      : safeParsed.bgMode;

  const oldClock = String(safeParsed.clockColor || "").toLowerCase();
  const oldSpot = String(safeParsed.spotColor || "").toLowerCase();
  const oldCd = String(safeParsed.countdownColor || "").toLowerCase();
  const oldRole = String(safeParsed.jumat?.roleColor || "").toLowerCase();
  const oldKasLabel = String(safeParsed.announcement?.kasLabelColor || "").toLowerCase();
  const isOldYellow =
    !safeParsed.colorMigratedV6 &&
    (["#facc15", "#f59e0b"].includes(oldClock) ||
      ["#fde047", "#facc15"].includes(oldSpot) ||
      ["#fde047"].includes(oldCd) ||
      ["#fde047", "#facc15"].includes(oldRole) ||
      ["#fde047", "#facc15"].includes(oldKasLabel));

  const migratedAddress =
    !safeParsed.addrMigratedV7 &&
    safeParsed.addressText === "Jl. Raya Kota Depok, Jawa Barat • Telp: 0812-0000-0000"
      ? DEFAULT_CONFIG.addressText
      : safeParsed.addressText;

  return {
    ...cloneDefaultConfig(),
    ...safeParsed,
    addressText: migratedAddress || DEFAULT_CONFIG.addressText,
    addrMigratedV7: true,
    clockFont: migratedClockFont || DEFAULT_CONFIG.clockFont,
    fontMigratedV2: true,
    bgUrl: migratedBgUrl || FALLBACK_BG_URL,
    bgMigratedV3: true,
    bgMode: migratedBgMode || DEFAULT_CONFIG.bgMode,
    bgModeMigratedV6: true,
    colorMigratedV6: true,
    pagesActive: { ...DEFAULT_CONFIG.pagesActive, ...(safeParsed.pagesActive || {}) },
    pageDurations: { ...DEFAULT_CONFIG.pageDurations, ...(safeParsed.pageDurations || {}) },
    gradColors:
      Array.isArray(safeParsed.gradColors) && safeParsed.gradColors.length >= 4
        ? [0, 1, 2, 3].map((i) =>
            sanitizeHexColor(safeParsed.gradColors[i], DEFAULT_CONFIG.gradColors[i])
          )
        : [...DEFAULT_CONFIG.gradColors],
    overlayOpacity: Math.min(
      95,
      Math.max(0, Number(safeParsed.overlayOpacity ?? DEFAULT_CONFIG.overlayOpacity) || 0)
    ),
    cityId: String(safeParsed.cityId ?? DEFAULT_CONFIG.cityId).trim() || DEFAULT_CONFIG.cityId,
    titleColor: sanitizeHexColor(safeParsed.titleColor, DEFAULT_CONFIG.titleColor),
    dateColor: sanitizeHexColor(safeParsed.dateColor, DEFAULT_CONFIG.dateColor),
    clockColor: isOldYellow
      ? DEFAULT_CONFIG.clockColor
      : sanitizeHexColor(safeParsed.clockColor, DEFAULT_CONFIG.clockColor),
    spotColor: isOldYellow
      ? DEFAULT_CONFIG.spotColor
      : sanitizeHexColor(safeParsed.spotColor, DEFAULT_CONFIG.spotColor),
    prayerColor: sanitizeHexColor(safeParsed.prayerColor, DEFAULT_CONFIG.prayerColor),
    countdownColor: isOldYellow
      ? DEFAULT_CONFIG.countdownColor
      : sanitizeHexColor(safeParsed.countdownColor, DEFAULT_CONFIG.countdownColor),
    marqueeColor: sanitizeHexColor(safeParsed.marqueeColor, DEFAULT_CONFIG.marqueeColor),
    phaseDurationsMin: {
      ...DEFAULT_CONFIG.phaseDurationsMin,
      ...(safeParsed.phaseDurationsMin || {}),
    },
    phaseSizesRem: {
      ...DEFAULT_CONFIG.phaseSizesRem,
      ...(safeParsed.phaseSizesRem || {}),
    },
    jumat: {
      ...DEFAULT_CONFIG.jumat,
      ...(safeParsed.jumat || {}),
      roleColor:
        !safeParsed.colorMigratedV6 && ["#fde047", "#facc15"].includes(oldRole)
          ? DEFAULT_CONFIG.jumat.roleColor
          : sanitizeHexColor(
              safeParsed.jumat?.roleColor,
              DEFAULT_CONFIG.jumat.roleColor
            ),
      nameColor: sanitizeHexColor(
        safeParsed.jumat?.nameColor,
        DEFAULT_CONFIG.jumat.nameColor
      ),
    },
    announcement: {
      ...DEFAULT_CONFIG.announcement,
      ...(safeParsed.announcement || {}),
      color: sanitizeHexColor(
        safeParsed.announcement?.color,
        DEFAULT_CONFIG.announcement.color
      ),
      kasColor: sanitizeHexColor(
        safeParsed.announcement?.kasColor,
        DEFAULT_CONFIG.announcement.kasColor
      ),
      kasLabelColor:
        !safeParsed.colorMigratedV6 && ["#fde047", "#facc15"].includes(oldKasLabel)
          ? DEFAULT_CONFIG.announcement.kasLabelColor
          : sanitizeHexColor(
              safeParsed.announcement?.kasLabelColor,
              DEFAULT_CONFIG.announcement.kasLabelColor
            ),
    },
    galleryPhotos: mergedPhotos,
  };
}
