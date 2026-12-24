import { memo } from "react";
import { ArrowDownLeft, ArrowUpRight, FileText, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const KAS_ANIM_MAP = {
  stag: undefined,
  fade: "kasFadeIn 0.8s ease forwards",
  "slide-lr": "kasSlideLr 0.85s ease forwards",
  shutter: "kasShutterOpen 0.85s ease forwards",
};

const GLASS_CARD =
  "relative overflow-hidden rounded-2xl border border-white/20 ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl";

export const AnnouncementPage = memo(function AnnouncementPage({ announcement }) {
  const kasCols = [
    { label: "UANG MASUK", value: announcement.kasMasuk, Icon: ArrowDownLeft },
    { label: "DIGUNAKAN", value: announcement.kasDigunakan, Icon: ArrowUpRight },
    { label: "SISA", value: announcement.kasSisa, Icon: Wallet },
  ];
  const amountRem = ((Number(announcement.kasSize) || 2.2) * 1.35).toFixed(2);
  const descRem = ((Number(announcement.kasDescSize) || 1.6) * 1.2).toFixed(2);

  return (
    <div className="flex h-full flex-col items-center justify-end gap-5 px-4 pt-2 pb-6">
      {/* Editorial Section Heading */}
      <div className="flex w-full items-center gap-6">
        <div
          className="h-[2px] flex-1 opacity-80"
          style={{
            background: `linear-gradient(to right, transparent, ${announcement.kasLabelColor})`,
          }}
        />
        <h2
          className="text-4xl font-extrabold tracking-[0.22em] text-white uppercase"
          style={{ textShadow: "0 2px 12px rgba(0, 0, 0, 0.85), 0 4px 24px rgba(0, 0, 0, 0.65)" }}
        >
          Laporan Kas Masjid
        </h2>
        <div
          className="h-[2px] flex-1 opacity-80"
          style={{
            background: `linear-gradient(to left, transparent, ${announcement.kasLabelColor})`,
          }}
        />
      </div>

      {/* Kas Masjid Section */}
      <div
        key={announcement.kasAnim}
        className="flex w-full flex-col gap-4"
        style={{ animation: KAS_ANIM_MAP[announcement.kasAnim] }}
      >
        {/* 3 Equal Financial Metric Cards */}
        <div className="grid w-full grid-cols-3 gap-5">
          {kasCols.map(({ label, value, Icon }) => (
            <div
              key={label}
              className={`${GLASS_CARD} flex flex-col items-center justify-center px-6 py-5 text-center`}
              style={{ background: "rgba(10, 15, 30, 0.58)" }}
            >
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex w-full flex-col items-center"
              >
                <div
                  className="inline-flex items-center gap-2 text-xl font-extrabold tracking-[0.16em] uppercase"
                  style={{ color: announcement.kasLabelColor }}
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </div>

                <div className="my-3 h-px w-3/4 bg-white/15" />

                <div
                  className="font-clock font-extrabold tabular-nums tracking-normal leading-none"
                  style={{ color: announcement.kasColor, fontSize: `${amountRem}rem` }}
                >
                  {value}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Fit-Content Keterangan Pill */}
        <div
          className={`${GLASS_CARD} mx-auto inline-flex w-fit max-w-full items-center justify-center gap-3 rounded-full px-8 py-3.5 text-center`}
          style={{ background: "rgba(10, 15, 30, 0.58)" }}
        >
          <span
            className="inline-flex shrink-0 items-center gap-2 text-base font-extrabold tracking-[0.16em] uppercase"
            style={{ color: announcement.kasLabelColor }}
          >
            <FileText className="h-4 w-4" />
            Keterangan:
          </span>
          <span
            className="font-semibold leading-snug"
            style={{ color: announcement.kasColor, fontSize: `${descRem}rem` }}
          >
            {announcement.kasKeterangan}
          </span>
        </div>
      </div>
    </div>
  );
});
