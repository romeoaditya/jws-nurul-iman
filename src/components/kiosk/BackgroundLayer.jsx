import { memo, useEffect, useState } from "react";
import { FALLBACK_BG_URL, PRAYER_BG_MAP } from "../../constants/config";
import { sanitizeUrl } from "../../utils/sanitize";

function useCrossfadeImage(targetSrc, durationMs) {
  const [layers, setLayers] = useState({ current: targetSrc, prev: null });

  useEffect(() => {
    if (!targetSrc || targetSrc === layers.current) return;
    setLayers((s) => ({ current: targetSrc, prev: s.current }));
    const id = setTimeout(() => {
      setLayers((s) => ({ current: s.current, prev: null }));
    }, durationMs);
    return () => clearTimeout(id);
  }, [targetSrc, durationMs, layers.current]);

  return layers;
}

export const BackgroundLayer = memo(function BackgroundLayer({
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

  const activeAutoSrc = PRAYER_BG_MAP[currentPrayerKey] || FALLBACK_BG_URL;
  const autoLayers = useCrossfadeImage(activeAutoSrc, 1600);

  const activeGallerySrc = galleryItems[galleryIndex]?.url || "";
  const galleryLayers = useCrossfadeImage(activeGallerySrc, 1100);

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
          {autoLayers.prev && (
            <img
              key={`prev-${autoLayers.prev}`}
              src={autoLayers.prev}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover opacity-100"
            />
          )}
          <img
            key={`cur-${autoLayers.current}`}
            src={autoLayers.current}
            alt=""
            aria-hidden="true"
            decoding="async"
            style={
              autoLayers.prev
                ? { animation: "bgFadeIn 1.5s ease-in-out forwards" }
                : undefined
            }
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="fixed inset-0 -z-30 transition-all duration-700" style={gradStyle} />
      )}

      <div
        className={`pointer-events-none fixed inset-0 -z-20 bg-slate-950 transition-opacity duration-[1200ms] ease-in-out ${
          activePage === 4 ? "opacity-100" : "opacity-0"
        }`}
      >
        {activePage === 4 && galleryItems.length === 0 ? (
          <div className="flex h-full items-center justify-center text-xl font-medium text-white/80">
            Centang minimal 1 foto (1-8) di Pengaturan Galeri
          </div>
        ) : (
          activeGallerySrc && (
            <>
              {galleryLayers.prev && (
                <img
                  key={`gprev-${galleryLayers.prev}`}
                  src={galleryLayers.prev}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover opacity-100"
                />
              )}
              <img
                key={`gcur-${galleryLayers.current}`}
                src={galleryLayers.current}
                alt={galleryItems[galleryIndex]?.caption || "Foto Galeri"}
                decoding="async"
                style={
                  galleryLayers.prev
                    ? { animation: "bgFadeIn 1s ease-in-out forwards" }
                    : undefined
                }
                className="absolute inset-0 h-full w-full object-cover"
              />
            </>
          )
        )}
      </div>

      <div
        className="fixed inset-0 -z-10 transition-opacity duration-300"
        style={{ backgroundColor: `rgba(2, 6, 23, ${overlayAlpha})` }}
      />
    </>
  );
});
