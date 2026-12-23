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
      className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/90 p-8 backdrop-blur-md"
    >
      <div
        className="relative flex max-w-5xl flex-col items-center gap-5 rounded-3xl border border-white/20 bg-slate-900/80 px-12 py-10 text-center shadow-2xl"
        style={{ animation: "phaseBreath 4s ease-in-out infinite" }}
      >
        <button
          type="button"
          onClick={phaseData.isManual ? onStopTest : onDismiss}
          title="Tutup Overlay (Testing)"
          aria-label="Tutup Overlay"
          className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/75 transition hover:bg-white/20 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="rounded-full border border-amber-400/40 bg-amber-400/15 px-5 py-1.5 text-lg font-bold tracking-widest text-amber-300 uppercase">
          {phaseData.kicker}
        </div>

        <div
          className="font-black tracking-wide text-white leading-tight"
          style={{ fontSize: `${titleSize}rem` }}
        >
          {phaseData.title}
        </div>

        <div
          className="font-sans font-black tabular-nums text-amber-300 drop-shadow"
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
