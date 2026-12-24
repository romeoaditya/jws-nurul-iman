import { memo } from "react";

function IslamicCornerOrnament({ color, flip = false }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`h-14 w-14 shrink-0 opacity-90 ${flip ? "-scale-x-100" : ""}`}
      fill="none"
    >
      {/* Outer arabesque curve */}
      <path
        d="M8 10C18 10 22 18 22 32C22 46 18 54 8 54"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Inner crescent accent */}
      <path
        d="M12 18C16 20 18 25 18 32C18 39 16 44 12 46"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      {/* Connector stem */}
      <path
        d="M22 32H28"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      {/* 8-point Rub el Hizb star */}
      <rect
        x="36"
        y="24"
        width="16"
        height="16"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <rect
        x="36"
        y="24"
        width="16"
        height="16"
        transform="rotate(45 44 32)"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.9"
      />
      <circle cx="44" cy="32" r="2.5" fill={color} />
    </svg>
  );
}

export const MarqueeBar = memo(function MarqueeBar({ config, isPaused = false }) {
  const duration = Math.max(5, Number(config.marqueeSpeed) || 24);
  const textRem = ((Number(config.marqueeSize) || 1.9) * 1.25).toFixed(2);
  const accentColor = config.spotColor || "#fb923c";

  return (
    <footer className="relative mx-4 mb-2 flex h-18 shrink-0 items-center overflow-hidden rounded-2xl border border-[#FB923C]/35 bg-slate-950/88 px-3 ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(251,146,60,0.25),0_8px_24px_rgba(0,0,0,0.4)]">
      {/* Static Islamic geometric lattice SVG pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
      >
        <defs>
          <pattern
            id="islamic-marquee-pattern"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M24 0L30 18L48 24L30 30L24 48L18 30L0 24L18 18Z"
              fill="none"
              stroke={accentColor}
              strokeWidth="1"
            />
            <circle
              cx="24"
              cy="24"
              r="5"
              fill="none"
              stroke={accentColor}
              strokeWidth="0.9"
            />
            <path
              d="M0 0L12 12M48 0L36 12M0 48L12 36M48 48L36 36"
              stroke={accentColor}
              strokeWidth="0.8"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#islamic-marquee-pattern)" />
      </svg>

      {/* Subtle top & bottom gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px opacity-80"
        style={{
          background: `linear-gradient(to right, transparent, ${accentColor}, transparent)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 bottom-0 h-px opacity-45"
        style={{
          background: `linear-gradient(to right, transparent, ${accentColor}, transparent)`,
        }}
      />

      <IslamicCornerOrnament color={accentColor} />

      <div
        className="relative z-10 mx-2 flex h-full flex-1 items-center overflow-hidden"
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

      <IslamicCornerOrnament color={accentColor} flip />
    </footer>
  );
});
