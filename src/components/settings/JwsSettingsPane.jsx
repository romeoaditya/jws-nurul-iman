import { Play } from "lucide-react";
import { FieldInput, FieldRow, FieldSlider, SectionSubtitle } from "./FormFields";

const PHASE_TEST_BUTTONS = [
  { type: "pre", label: "Test Menuju Sholat (3m)" },
  { type: "adzan", label: "Test Adzan (5m)" },
  { type: "iqomah", label: "Test Iqomah (5m)" },
  { type: "jumat-tausiyah", label: "Test Jum'at Tausiyah (5m)" },
  { type: "jumat-adzan", label: "Test Jum'at Adzan (5m)" },
  { type: "jumat-khutbah", label: "Test Jum'at Khutbah (10m)" },
];

export function JwsSettingsPane({ draft, onChange, onTriggerTest }) {
  const dMin = draft.phaseDurationsMin;

  return (
    <div className="flex flex-col gap-[14px]">
      <h3 className="text-[16px] font-bold text-white">1. Jadwal Waktu Sholat</h3>

      <FieldRow cols={2}>
        <FieldInput
          label="ID Kota MyQuran"
          value={draft.cityId}
          disabled
          onChange={(v) => onChange({ cityId: v })}
        />
        <FieldInput
          label="Info Kanan (Hari Besar / Pengingat)"
          value={draft.rightInfoText}
          onChange={(v) => onChange({ rightInfoText: v })}
        />
      </FieldRow>

      <SectionSubtitle>Durasi Fase Sholat & Jum'at & Koreksi Waktu</SectionSubtitle>
      <div className="flex flex-col gap-[10px]">
        <FieldSlider
          label="Koreksi Jadwal (geser waktu sholat)"
          min={-10}
          max={10}
          step={1}
          unit="mnt"
          value={draft.scheduleOffsetMin ?? 0}
          onChange={(v) => onChange({ scheduleOffsetMin: v })}
        />
        <FieldSlider
          label="Menuju Sholat"
          min={0}
          max={30}
          step={1}
          unit="mnt"
          value={dMin.pre}
          onChange={(v) => onChange({ phaseDurationsMin: { ...dMin, pre: v } })}
        />
        <FieldSlider
          label="Adzan / Tausiyah"
          min={0}
          max={30}
          step={1}
          unit="mnt"
          value={dMin.adzan}
          onChange={(v) =>
            onChange({
              phaseDurationsMin: {
                ...dMin,
                adzan: v,
                jumatTausiyah: v,
                jumatAdzan: v,
              },
            })
          }
        />
        <FieldSlider
          label="Iqomah / Khutbah"
          min={0}
          max={45}
          step={1}
          unit="mnt"
          value={dMin.iqomah}
          onChange={(v) =>
            onChange({
              phaseDurationsMin: { ...dMin, iqomah: v, jumatKhutbah: v },
            })
          }
        />
      </div>

      <SectionSubtitle>Tombol Test Fase</SectionSubtitle>
      <div className="grid grid-cols-1 gap-[8px] sm:grid-cols-2 lg:grid-cols-3">
        {PHASE_TEST_BUTTONS.map((btn) => (
          <button
            key={btn.type}
            type="button"
            onClick={() => onTriggerTest(btn.type)}
            className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-[8px] rounded-[10px] border border-slate-700 bg-slate-800 px-[12px] py-[8px] text-[13px] font-semibold text-orange-300 transition hover:border-orange-400 hover:bg-slate-700"
          >
            <Play className="h-[14px] w-[14px] fill-current" />
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
