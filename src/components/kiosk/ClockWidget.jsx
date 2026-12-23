const FONT_CLASSES = {
  "tabular-modern": "font-clock [font-variant-numeric:lining-nums_tabular-nums] tracking-tight",
  "mono-led": "font-mono [font-variant-numeric:lining-nums_tabular-nums] tracking-wider",
  "serif-classic": "font-serif [font-variant-numeric:lining-nums_tabular-nums] tracking-normal",
  "rounded-soft": "font-rounded [font-variant-numeric:lining-nums_tabular-nums] tracking-tight",
};

const STYLE_CLASSES = {
  clean: "bg-transparent border-transparent px-1 py-0.5",
  "glass-pill":
    "bg-slate-900/55 backdrop-blur-md border border-white/20 rounded-2xl px-4 py-2 shadow-lg",
  "bordered-frame":
    "bg-slate-950/65 border-2 border-white/35 rounded-xl px-4 py-2 shadow-md",
};

export function ClockWidget({ clock, config }) {
  const fontClass = FONT_CLASSES[config.clockFont] || FONT_CLASSES["tabular-modern"];
  const boxClass = STYLE_CLASSES[config.clockStyle] || STYLE_CLASSES.clean;
  const sizeRem = Number(config.clockSize) || 4.6;

  const timeChars = `${clock.hhmm}:${clock.sec}`.split("");

  return (
    <div
      className={`inline-flex items-center leading-none transition-all ${fontClass} ${boxClass}`}
      style={{
        color: config.clockColor,
        textShadow: "0 2px 16px rgba(245, 158, 11, 0.35)",
      }}
    >
      <span
        className="inline-flex items-center font-extrabold leading-[0.88]"
        style={{ fontSize: `${sizeRem}rem` }}
      >
        {timeChars.map((ch, idx) => (
          <span
            key={idx}
            className={`inline-block text-center ${
              ch === ":" ? "w-[0.34em]" : "w-[0.68em]"
            }`}
          >
            {ch}
          </span>
        ))}
      </span>
    </div>
  );
}
