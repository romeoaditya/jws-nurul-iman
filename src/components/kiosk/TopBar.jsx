import { memo } from "react";
import { MapPin } from "lucide-react";
import { useClock } from "../../hooks/useClock";
import { getNextPrayerInfo } from "../../utils/prayer";
import { ClockWidget } from "./ClockWidget";

const ALIGN_CLASSES = {
  left: "items-start text-left",
  center: "items-center text-center",
  right: "items-end text-right",
};

const MosqueIdentity = memo(function MosqueIdentity({ config, onOpenSettings }) {
  const alignClass = ALIGN_CLASSES[config.titleAlign] || ALIGN_CLASSES.center;
  const titleRem = ((Number(config.titleSize) || 2.3) * 1.28).toFixed(2);

  return (
    <button
      type="button"
      onClick={onOpenSettings}
      title="Pengaturan (Klik Nama Masjid atau Tekan S)"
      aria-label="Buka Pengaturan Tampilan"
      className={`flex cursor-pointer flex-col gap-1.5 rounded-xl px-2 py-1 transition hover:bg-white/5 focus:outline-none ${alignClass}`}
    >
      <div className="mb-1 flex w-full items-end gap-0">
        <div
          className="h-[2px] flex-1 opacity-90"
          style={{
            background: `linear-gradient(to right, transparent, ${config.spotColor})`,
          }}
        />
        <img
          src="/images/icons/kubah.png"
          alt=""
          aria-hidden="true"
          className="-mx-2.5 h-7 w-auto shrink-0 translate-y-[1px] object-contain"
        />
        <div
          className="h-[2px] flex-1 opacity-90"
          style={{
            background: `linear-gradient(to left, transparent, ${config.spotColor})`,
          }}
        />
      </div>

      <h1
        className="font-serif font-bold uppercase tracking-wider leading-none drop-shadow-sm"
        style={{ color: config.titleColor, fontSize: `${titleRem}rem` }}
      >
        {config.titleText}
      </h1>

      <p className="inline-flex items-center gap-2 text-base font-medium tracking-wide text-white/90">
        <MapPin className="h-4 w-4 shrink-0 opacity-90" />
        <span>{config.addressText}</span>
      </p>
    </button>
  );
});

export const TopBar = memo(function TopBar({ config, prayerTimes, onOpenSettings }) {
  const clock = useClock();
  const clockPos = config.clockPos || "right";
  const compactCdSize = Math.min(1.5, (Number(config.countdownSize) || 2.15) * 0.6);
  const nextPrayerInfo = getNextPrayerInfo(clock.nowSec, prayerTimes);

  return (
    <header className="mx-4 grid grid-cols-[1fr_auto_1fr] items-center gap-6 px-2 py-2.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
      {/* Left: Date & optional Left Clock */}
      <div className="flex items-center gap-4">
        <div
          className="flex flex-col border-l-4 pl-4"
          style={{ color: config.dateColor, borderColor: config.spotColor }}
        >
          <div className="flex items-baseline gap-2.5">
            <span className="text-4xl font-extrabold tracking-tight">{clock.dayName},</span>
            <span className="text-2xl font-bold opacity-95">{clock.masehiDate}</span>
          </div>
          {clock.hijriDate && (
            <span className="mt-1 text-lg font-semibold opacity-85">{clock.hijriDate}</span>
          )}
        </div>

        {clockPos === "left" && <ClockWidget clock={clock} config={config} />}
      </div>

      {/* Center: Static Memoized Mosque Identity */}
      <div className="flex items-center justify-center gap-4">
        <MosqueIdentity config={config} onOpenSettings={onOpenSettings} />

        {clockPos === "center-top" && (
          <div className="ml-2">
            <ClockWidget clock={clock} config={config} />
          </div>
        )}
      </div>

      {/* Right: Clock + Next Prayer Countdown */}
      <div className="flex items-center justify-end">
        <div className="flex flex-col items-center gap-1 text-center">
          {clockPos === "right" && <ClockWidget clock={clock} config={config} />}
          {nextPrayerInfo && (
            <div
              className="font-bold tabular-nums tracking-tight opacity-95"
              style={{
                color: config.countdownColor,
                fontSize: `${compactCdSize}rem`,
              }}
            >
              {nextPrayerInfo.countdownText}
            </div>
          )}
        </div>
      </div>
    </header>
  );
});
