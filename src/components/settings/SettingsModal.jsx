import { useState } from "react";
import {
  Clock,
  Images,
  Megaphone,
  RotateCcw,
  Save,
  Settings,
  Type,
  Users,
  X,
} from "lucide-react";
import { GallerySettingsPane } from "./GallerySettingsPane";
import { JwsSettingsPane } from "./JwsSettingsPane";
import {
  AnnouncementPane,
  PetugasPane,
  TitleSlidePane,
} from "./ContentSettingsPanes";

const SECTION_TABS = [
  { value: "1", label: "JWS", Icon: Clock },
  { value: "2", label: "Judul & Slide", Icon: Type },
  { value: "3", label: "Petugas", Icon: Users },
  { value: "4", label: "Galeri", Icon: Images },
  { value: "5", label: "Kas", Icon: Megaphone },
];

export function SettingsModal({
  isOpen,
  draft,
  onPatchDraft,
  onClose,
  onSave,
  onReset,
  onTriggerTest,
}) {
  const [section, setSection] = useState("1");

  if (!isOpen) return null;

  return (
    <aside className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-[16px]">
      <div className="flex h-dvh w-full flex-col overflow-hidden border-slate-700 bg-slate-900 shadow-2xl sm:h-auto sm:max-h-[90vh] sm:w-[min(94vw,960px)] sm:rounded-[18px] sm:border">
        {/* Sticky Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/80 px-[16px] py-[12px] sm:px-[20px]">
          <div className="flex items-center gap-[10px]">
            <Settings className="h-[20px] w-[20px] text-orange-400" />
            <span className="text-[15px] font-bold text-white">Pengaturan JWS</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-[6px] rounded-[10px] border border-slate-700 bg-slate-800 px-[12px] py-[6px] text-[13px] font-semibold text-slate-200 hover:bg-slate-700"
          >
            <X className="h-[16px] w-[16px]" />
            <span>Tutup</span>
          </button>
        </div>

        {/* Tab Bar (No horizontal scroll needed) */}
        <div className="flex shrink-0 flex-wrap gap-[6px] border-b border-slate-800 bg-slate-950/50 px-[16px] py-[10px] sm:gap-[8px] sm:px-[20px]">
          {SECTION_TABS.map(({ value, label, Icon }) => {
            const active = section === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setSection(value)}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-[6px] rounded-full px-[12px] py-[6px] text-[12px] font-semibold transition sm:min-h-[38px] sm:px-[14px] sm:text-[13px] ${
                  active
                    ? "bg-orange-400 text-slate-950 shadow"
                    : "border border-slate-700/80 bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                }`}
              >
                <Icon className="h-[14px] w-[14px] sm:h-[15px] sm:w-[15px]" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto p-[16px] sm:p-[20px]">
          <div className="rounded-[14px] border border-slate-800/90 bg-slate-950/40 p-[14px] sm:p-[18px]">
            {section === "1" && (
              <JwsSettingsPane
                draft={draft}
                onChange={onPatchDraft}
                onTriggerTest={onTriggerTest}
              />
            )}
            {section === "2" && <TitleSlidePane draft={draft} onChange={onPatchDraft} />}
            {section === "3" && <PetugasPane draft={draft} onChange={onPatchDraft} />}
            {section === "4" && <GallerySettingsPane draft={draft} onChange={onPatchDraft} />}
            {section === "5" && <AnnouncementPane draft={draft} onChange={onPatchDraft} />}
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="flex items-center gap-[10px] border-t border-slate-800 bg-slate-950/85 px-[16px] py-[12px] sm:justify-between sm:px-[20px]">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-[6px] rounded-[10px] bg-rose-600/90 px-[14px] py-[8px] text-[13px] font-bold text-white hover:bg-rose-500"
          >
            <RotateCcw className="h-[16px] w-[16px]" />
            <span className="hidden sm:inline">Reset Default</span>
            <span className="sm:hidden">Reset</span>
          </button>

          <button
            type="button"
            onClick={onSave}
            className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-[8px] rounded-[10px] bg-orange-400 px-[20px] py-[8px] text-[14px] font-bold text-slate-950 shadow hover:bg-orange-300 sm:flex-none"
          >
            <Save className="h-[16px] w-[16px]" />
            <span>Simpan & Terapkan</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
