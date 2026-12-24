import { Square, X } from "lucide-react";

export function PhaseOverlay({ phaseData, phaseSizesRem, onStopTest, onDismiss }) {
  if (!phaseData) return null;

  const sizes = phaseSizesRem || {};
  const titleSizeMap = {
    pre: sizes.preTitle ?? 3.6,
    adzan: sizes.adzanTitle ?? 3.6,
    iqomah: sizes.iqomahTitle ?? 3.4,
  };
  const titleSize = titleSizeMap[phaseData.titleVariant] ?? 3.6;

  return (
    <section
      aria-live="polite"
      style={{ animation: "bgFadeIn 0.35s ease-out forwards" }}
      className="fixed inset-0 z-40 flex items-center justify-center p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-slate-950/90 backdrop-blur-md"
      />

      <div className="relative z-10 flex max-w-5xl flex-col items-center gap-5 rounded-3xl border border-white/15 bg-slate-900/85 px-12 py-10 text-center ring-1 ring-inset ring-white/10 shadow-2xl">
        {/* Smooth pure-opacity breathing border & ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-3xl border border-orange-400/60 shadow-[0_0_45px_rgba(251,146,60,0.3)] will-change-[opacity]"
          style={{ animation: "phaseBreath 3.5s ease-in-out infinite" }}
        />
        <button
          type="button"
          onClick={phaseData.isManual ? onStopTest : onDismiss}
          title="Tutup Overlay (Testing)"
          aria-label="Tutup Overlay"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/75 transition hover:bg-white/20 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="rounded-full border border-orange-400/40 bg-orange-400/15 px-5 py-1.5 text-lg font-bold tracking-widest text-orange-300 uppercase">
          {phaseData.kicker}
        </div>

        <div
          className="font-black leading-tight tracking-wide text-white"
          style={{ fontSize: `${titleSize}rem` }}
        >
          {phaseData.title}
        </div>

        <div
          className="font-clock font-black tabular-nums text-orange-400 drop-shadow"
          style={{ fontSize: `${sizes.timer ?? 7.2}rem` }}
        >
          {phaseData.timerText}
        </div>

        {phaseData.message && (
          <p
            className="font-medium text-white/90"
            style={{ fontSize: `${sizes.message ?? 2.2}rem` }}
          >
            {phaseData.message}
          </p>
        )}

        {phaseData.isManual && (
          <button
            type="button"
            onClick={onStopTest}
            className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-6 py-3 text-base font-bold text-white shadow-lg transition hover:bg-rose-500"
          >
            <Square className="h-4 w-4 fill-current" />
            Hentikan Test
          </button>
        )}
      </div>
    </section>
  );
}
