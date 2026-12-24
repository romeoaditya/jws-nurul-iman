import { memo } from "react";
import { Calendar, Landmark, Moon, Sun, SunMedium, Sunrise, Sunset } from "lucide-react";
import { motion } from "framer-motion";
import { PRAYER_LIST } from "../../utils/prayer";
import { ClockWidget } from "../kiosk/ClockWidget";

const PRAYER_ICONS = {
  subuh: Sunrise,
  syuruq: Sun,
  dzuhur: SunMedium,
  ashar: Sunset,
  maghrib: Sunset,
  isya: Moon,
};

export const PrayerPage = memo(function PrayerPage({
  config,
  clock,
  prayerTimes,
  currentPrayerKey,
}) {
  return (
    <div className="flex h-full flex-col justify-between px-4 pb-6 pt-1">
      {/* Open center stage */}
      <div className="relative flex flex-1 flex-col items-center justify-center">
        {config.clockPos === "center-transparent" && (
          <ClockWidget clock={clock} config={config} />
        )}
      </div>

      {config.rightInfoText && (
        <div className="mb-3 flex justify-end">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-slate-950/55 px-5 py-2 text-xl font-bold text-white shadow-lg backdrop-blur-xl">
            <Calendar className="h-5 w-5 shrink-0 text-[#FB923C]" />
            <span>{config.rightInfoText}</span>
          </div>
        </div>
      )}

      {/* 6 Separate Rounded Prayer Cards */}
      <div className="grid grid-cols-6 items-end gap-3.5">
        {PRAYER_LIST.map(({ key, label }) => {
          const isActive = currentPrayerKey === key;
          const isSyuruqMuted = key === "syuruq" && !isActive;
          const Icon = isActive ? Landmark : PRAYER_ICONS[key] || Sun;

          return (
            <div
              key={key}
              className={`relative flex flex-col overflow-hidden rounded-2xl border px-4 backdrop-blur-xl transition-colors duration-300 ${
                isActive
                  ? "border-[#FED7AA] pt-3.5 pb-3 ring-1 ring-inset ring-white/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_10px_24px_rgba(249,115,22,0.38)]"
                  : "border-white/20 py-3 ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_8px_20px_rgba(0,0,0,0.28)]"
              }`}
              style={{
                background: isActive
                  ? "linear-gradient(145deg, #FBBF24 0%, #F59E0B 48%, #EA580C 100%)"
                  : "rgba(10, 15, 30, 0.45)",
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Top Icon & Active Badge */}
                <div
                  className={`flex items-center justify-between ${
                    isSyuruqMuted ? "opacity-70" : ""
                  }`}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: isActive ? "#0B1220" : "rgba(255,255,255,0.85)" }}
                  />
                  {isActive && (
                    <span className="rounded-full bg-[#0B1220] px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#FB923C]">
                      Saat Ini
                    </span>
                  )}
                </div>

                {/* Prayer Name */}
                <div
                  className={`mt-1.5 text-left font-bold tracking-wider uppercase leading-tight ${
                    isSyuruqMuted ? "opacity-70" : ""
                  }`}
                  style={{
                    color: isActive ? "#0B1220" : "rgba(255, 255, 255, 0.9)",
                    fontSize: `${config.headSize}rem`,
                  }}
                >
                  {label}
                </div>

                {/* Thin Divider */}
                <div
                  className="my-1.5 h-px w-full"
                  style={{
                    backgroundColor: isActive
                      ? "rgba(11, 18, 32, 0.16)"
                      : "rgba(255, 255, 255, 0.12)",
                  }}
                />

                {/* Prayer Time */}
                <div
                  className={`w-full text-center font-clock font-extrabold tabular-nums leading-none tracking-normal ${
                    isSyuruqMuted ? "opacity-70" : ""
                  }`}
                  style={{
                    color: isActive ? "#0B1220" : config.prayerColor,
                    fontSize: `${config.prayerSize}rem`,
                  }}
                >
                  {prayerTimes[key] || "--:--"}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
});
