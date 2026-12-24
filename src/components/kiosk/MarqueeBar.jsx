import { memo } from "react";

export const MarqueeBar = memo(function MarqueeBar({ config, isPaused = false }) {
  const duration = Math.max(5, Number(config.marqueeSpeed) || 24);
  const textRem = ((Number(config.marqueeSize) || 1.9) * 1.25).toFixed(2);

  return (
    <footer className="relative mx-4 mb-2 flex h-18 shrink-0 items-center overflow-hidden rounded-2xl border border-white/20 ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_24px_rgba(0,0,0,0.3)]">
      {/* Static backdrop layer isolated from moving text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-slate-950/45 backdrop-blur-xl"
      />

      <div
        className="relative z-10 isolate flex h-full flex-1 items-center overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)",
        }}
      >
        <div
          key={`${config.marqueeText}-${duration}`}
          className="inline-block w-max whitespace-nowrap py-1 pl-[100%] font-semibold leading-snug will-change-transform"
          style={{
            color: config.marqueeColor,
            fontSize: `${textRem}rem`,
            animation: `marquee-scroll ${duration}s linear infinite`,
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {config.marqueeText}
        </div>
      </div>
    </footer>
  );
});
