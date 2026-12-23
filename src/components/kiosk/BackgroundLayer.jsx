import { useEffect, useState } from "react";
import { FALLBACK_BG_URL, PRAYER_BG_MAP } from "../../constants/config";
import { sanitizeUrl } from "../../utils/sanitize";

const PRAYER_BG_ENTRIES = Object.entries(PRAYER_BG_MAP);

export function BackgroundLayer({
  config,
  activePage,
  currentPrayerKey,
  galleryItems,
  galleryIndex,
}) {
  const [resolvedBgUrl, setResolvedBgUrl] = useState(() =>
    sanitizeUrl(config.bgUrl, FALLBACK_BG_URL)
  );

  useEffect(() => {
    if (config.bgMode !== "image") return;
    const target = sanitizeUrl(config.bgUrl, FALLBACK_BG_URL);
    setResolvedBgUrl(target);

    const img = new Image();
    img.onload = () => setResolvedBgUrl(target);
    img.onerror = () => setResolvedBgUrl(FALLBACK_BG_URL);
    img.src = target;
  }, [config.bgMode, config.bgUrl]);

  const gradStyle =
    config.bgMode === "gradient4"
      ? {
          backgroundImage: `linear-gradient(135deg, ${config.gradColors[0]} 0%, ${config.gradColors[1]} 35%, ${config.gradColors[2]} 70%, ${config.gradColors[3]} 100%)`,
          backgroundSize: "100% 100%",
        }
      : config.bgMode === "image"
      ? {
          backgroundImage: `url("${resolvedBgUrl}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }
      : undefined;

  const overlayAlpha = Math.min(
    0.95,
    Math.max(0, (Number(config.overlayOpacity) || 0) / 100)
  );

  return (
    <>
      {config.bgMode === "auto" ? (
        <div className="fixed inset-0 -z-30 bg-slate-950">
          {PRAYER_BG_ENTRIES.map(([key, src]) => (
            <img
              key={key}
              src={src}
              alt=""
              aria-hidden="true"
              decoding="async"
              loading="eager"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ease-in-out ${
                currentPrayerKey === key ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      ) : (
        <div className="fixed inset-0 -z-30 transition-all duration-700" style={gradStyle} />
      )}

      <div
        className={`pointer-events-none fixed inset-0 -z-20 bg-slate-950 transition-opacity duration-[1200ms] ease-in-out ${
          activePage === 4 ? "opacity-100" : "opacity-0"
        }`}
      >
        {galleryItems.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xl font-medium text-white/80">
            Centang minimal 1 foto (1-8) di Pengaturan Galeri
          </div>
        ) : (
          galleryItems.map((item, idx) => (
            <img
              key={`${item.url}-${idx}`}
              src={item.url}
              alt={item.caption || `Foto Galeri ${idx + 1}`}
              decoding="async"
              loading="eager"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                idx === galleryIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))
        )}
      </div>

      <div
        className="fixed inset-0 -z-10 transition-opacity duration-300"
        style={{ backgroundColor: `rgba(2, 6, 23, ${overlayAlpha})` }}
      />
    </>
  );
}
