import { MapPin, Settings } from "lucide-react";

export function MobileAdminView({ config, onOpenSettings }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-[20px] text-center md:hidden">
      <div className="flex w-[min(92vw,380px)] flex-col items-center gap-[20px] rounded-[24px] border border-white/20 bg-slate-950/60 p-[28px] ring-1 ring-inset ring-white/10 shadow-2xl backdrop-blur-xl">
        {/* Clickable Masjid Identity Emblem (matching TopBar) */}
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Buka Pengaturan JWS"
          className="flex w-full cursor-pointer flex-col items-center gap-[8px] rounded-[16px] p-[8px] transition active:scale-[0.98] hover:bg-white/5 focus:outline-none"
        >
          <div className="mb-[2px] flex w-full items-end gap-0">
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
              className="-mx-[10px] h-[28px] w-auto shrink-0 translate-y-[1px] object-contain"
            />
            <div
              className="h-[2px] flex-1 opacity-90"
              style={{
                background: `linear-gradient(to left, transparent, ${config.spotColor})`,
              }}
            />
          </div>

          <h1 className="font-serif text-[20px] font-bold leading-snug tracking-wide text-white uppercase drop-shadow-sm">
            {config.titleText}
          </h1>

          <p className="text-center text-[13px] leading-relaxed text-white/85">
            <MapPin className="mr-[5px] inline h-[13px] w-[13px] -translate-y-[1px] text-orange-400" />
            <span>{config.addressText}</span>
          </p>
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-[8px] rounded-[14px] bg-orange-400 px-[20px] py-[10px] text-[14px] font-bold text-slate-950 shadow-lg transition active:scale-[0.98] hover:bg-orange-300"
        >
          <Settings className="h-[18px] w-[18px]" />
          <span>Buka Pengaturan</span>
        </button>
      </div>
    </div>
  );
}
