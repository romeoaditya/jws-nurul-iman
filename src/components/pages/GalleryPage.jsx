export function GalleryPage({ galleryItems, galleryIndex }) {
  const activeItem = galleryItems[galleryIndex];

  if (!activeItem || (!activeItem.caption && galleryItems.length <= 1)) {
    return <div className="h-full w-full" />;
  }

  return (
    <div className="relative flex h-full flex-col items-center justify-between px-4 pt-5 pb-4">
      {/* Top-Center: Caption / Announcement Text Only */}
      {activeItem.caption ? (
        <div className="inline-flex w-fit max-w-6xl items-center justify-center overflow-hidden rounded-2xl border border-white/30 px-10 py-4 text-center backdrop-blur-sm">
          <span
            key={galleryIndex}
            style={{
              animation: "kasFadeIn 0.65s ease forwards",
              textShadow: "0 2px 12px rgba(0, 0, 0, 0.9)",
            }}
            className="w-full break-words [overflow-wrap:anywhere] text-4xl font-extrabold leading-snug tracking-wide text-white uppercase"
          >
            {activeItem.caption}
          </span>
        </div>
      ) : (
        <div />
      )}

      {/* Bottom-Right: Slide Indicator Dots */}
      {galleryItems.length > 1 && (
        <div className="flex items-center gap-2 self-end rounded-full border border-white/25 px-3.5 py-2 backdrop-blur-sm">
          {galleryItems.map((_, idx) => (
            <span
              key={idx}
              className={`h-2.5 rounded-full transition-all duration-500 ${
                idx === galleryIndex
                  ? "w-8 bg-[#FB923C]"
                  : "w-2.5 bg-white/45"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
