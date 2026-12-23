import { useEffect, useRef, useState } from "react";
import { Check, Lock, X } from "lucide-react";
import { TITLE_SECURITY_PASSWORD } from "../../constants/config";

export function SecurityModal({ isOpen, onConfirm, onCancel }) {
  const [password, setPassword] = useState("");
  const [hasError, setHasError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setPassword("");
      setHasError(false);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === TITLE_SECURITY_PASSWORD) {
      onConfirm();
    } else {
      setHasError(true);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="security-popup-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-[16px] backdrop-blur-sm"
    >
      <form
        key={shakeKey}
        onSubmit={handleSubmit}
        style={hasError ? { animation: "securityShake 0.35s ease" } : undefined}
        className="flex w-[min(92vw,420px)] flex-col items-center gap-[14px] rounded-[18px] border border-slate-700 bg-slate-900 p-[22px] text-center shadow-2xl"
      >
        <span className="rounded-full bg-orange-400/20 px-[12px] py-[4px] text-[11px] font-bold tracking-[0.12em] text-orange-300">
          SECURITY ACCESS
        </span>

        <div className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-slate-800 text-orange-400">
          <Lock className="h-[22px] w-[22px]" />
        </div>

        <h2 id="security-popup-title" className="text-[18px] font-bold text-white">
          Verifikasi Password Nama Masjid
        </h2>

        <p className="text-[13px] leading-relaxed text-slate-300">
          Mengubah nama masjid memerlukan password keamanan. JANAGN UBAH KECUALI ANDA MEMAILIKI Password
        </p>

        <div className="w-full text-left">
          <label
            htmlFor="cfg-security-password"
            className="mb-[6px] block text-[12px] font-medium text-slate-300"
          >
            Masukkan Password
          </label>
          <input
            ref={inputRef}
            id="cfg-security-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Masukkan password..."
            autoComplete="off"
            className="min-h-[44px] w-full rounded-[10px] border border-slate-700 bg-slate-800 px-[12px] py-[10px] text-[14px] text-white focus:border-orange-400 focus:outline-none"
          />
          {hasError && (
            <p className="mt-[6px] text-[12px] font-medium text-rose-400">
              Password salah. Silakan coba lagi. atau hubungi devlover
            </p>
          )}
        </div>

        <div className="flex w-full gap-[10px]">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[10px] border border-slate-600 bg-slate-800 px-[14px] py-[8px] text-[14px] font-semibold text-slate-200 hover:bg-slate-700"
          >
            <X className="h-[16px] w-[16px]" />
            <span>Batal</span>
          </button>
          <button
            type="submit"
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-[10px] bg-orange-400 px-[14px] py-[8px] text-[14px] font-bold text-slate-950 hover:bg-orange-300"
          >
            <Check className="h-[16px] w-[16px]" />
            <span>Konfirmasi</span>
          </button>
        </div>

        <div className="w-full rounded-[12px] border border-slate-800 bg-slate-950/60 p-[12px] text-[12px] leading-relaxed text-slate-400">
          silakan hubungi <strong className="text-slate-200">0895333610046</strong>, atau{" "}
          <a
            href="https://romeoaditya.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange-400 underline"
          >
            https://romeoaditya.dev/
          </a>{" "}
          unt update, upgrade, tambah fitur dan lainya
        </div>
      </form>
    </aside>
  );
}
