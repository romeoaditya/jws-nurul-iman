import { memo } from "react";
import { motion } from "framer-motion";

const JUMAT_ROLES = [
  { key: "imam", label: "IMAM" },
  { key: "khotib", label: "KHOTIB" },
  { key: "muadzin", label: "MUADZIN" },
  { key: "bilal", label: "BILAL" },
];

export const JumatPage = memo(function JumatPage({ jumat }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-4 pt-2 pb-6">
      {/* Clean Editorial Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="flex w-full items-center gap-6"
      >
        <div
          className="h-[2px] flex-1 opacity-80"
          style={{
            background: `linear-gradient(to right, transparent, ${jumat.roleColor})`,
          }}
        />
        <h2
          className="text-4xl font-extrabold tracking-[0.22em] text-white uppercase"
          style={{ textShadow: "0 2px 12px rgba(0, 0, 0, 0.85), 0 4px 24px rgba(0, 0, 0, 0.65)" }}
        >
          Petugas Sholat Jum'at
        </h2>
        <div
          className="h-[2px] flex-1 opacity-80"
          style={{
            background: `linear-gradient(to left, transparent, ${jumat.roleColor})`,
          }}
        />
      </motion.div>

      {/* Full-Width 2x2 Frosted Glass Cards (Centered) */}
      <div className="grid w-full grid-cols-2 gap-5">
        {JUMAT_ROLES.map(({ key, label }) => (
          <div
            key={key}
            className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/20 px-8 py-6 text-center ring-1 ring-inset ring-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_28px_rgba(0,0,0,0.3)] backdrop-blur-xl"
            style={{ background: "rgba(15, 23, 42, 0.38)" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-col items-center"
            >
              {/* Role Label */}
              <span
                className="font-extrabold tracking-[0.18em] uppercase leading-none"
                style={{
                  color: jumat.roleColor,
                  fontSize: `${jumat.roleSize}rem`,
                }}
              >
                {label}
              </span>

              {/* Thin Divider */}
              <div className="my-3.5 h-px w-3/4 bg-white/12" />

              {/* Petugas Name */}
              <div
                className="font-bold leading-snug tracking-tight"
                style={{
                  color: jumat.nameColor,
                  fontSize: `${jumat.nameSize}rem`,
                }}
              >
                {jumat[key]}
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
});
