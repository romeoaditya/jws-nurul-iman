import { useState } from "react";
import { ImagePlus, Trash2, Upload } from "lucide-react";
import { compressImageFile } from "../../utils/imageCompress";
import { FieldSlider } from "./FormFields";

export function GallerySettingsPane({ draft, onChange }) {
  const photos = draft.galleryPhotos || [];
  const [busyIdx, setBusyIdx] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const updatePhoto = (idx, patch) => {
    const next = photos.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    onChange({ galleryPhotos: next });
  };

  const handleFileUpload = async (idx, file) => {
    if (!file) return;
    setBusyIdx(idx);
    setErrorMsg("");
    try {
      const dataUrl = await compressImageFile(file);
      updatePhoto(idx, { url: dataUrl, checked: true });
    } catch (err) {
      setErrorMsg(err?.message || "Gagal memproses foto.");
    } finally {
      setBusyIdx(null);
    }
  };

  return (
    <div className="flex flex-col gap-[14px]">
      <div className="flex flex-col gap-[10px] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-[16px] font-bold text-white">4. Galeri Kegiatan (Maks 8 Foto)</h3>
          <p className="text-[12px] text-slate-400">
            Foto otomatis dikompres agar ringan. Ganti salah satu slot jika 8 foto penuh.
          </p>
        </div>
        <div className="w-full sm:w-[260px]">
          <FieldSlider
            label="Durasi Foto"
            min={2}
            max={60}
            step={1}
            unit="dtk"
            value={draft.galleryInterval}
            onChange={(val) => onChange({ galleryInterval: val })}
          />
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-[10px] border border-rose-500/40 bg-rose-500/15 px-[12px] py-[8px] text-[12px] font-medium text-rose-300">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-[10px] md:grid-cols-2">
        {photos.map((slot, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-[10px] rounded-[12px] border border-slate-800 bg-slate-900/70 p-[12px]"
          >
            <div className="flex items-center justify-between gap-[8px]">
              <label className="inline-flex cursor-pointer items-center gap-[8px] text-[13px] font-bold text-slate-200">
                <input
                  type="checkbox"
                  checked={Boolean(slot.checked)}
                  onChange={(e) => updatePhoto(idx, { checked: e.target.checked })}
                  className="h-[18px] w-[18px] accent-orange-400"
                />
                <span>Slot #{idx + 1}</span>
              </label>

              <div className="flex items-center gap-[6px]">
                <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-[6px] rounded-[8px] border border-orange-400/40 bg-orange-400/15 px-[10px] py-[4px] text-[12px] font-semibold text-orange-300 hover:bg-orange-400/25">
                  <Upload className="h-[14px] w-[14px]" />
                  <span>{busyIdx === idx ? "Kompres..." : slot.url ? "Ganti Foto" : "Upload Foto"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      handleFileUpload(idx, file);
                    }}
                  />
                </label>

                {slot.url && (
                  <button
                    type="button"
                    onClick={() => updatePhoto(idx, { url: "", checked: false })}
                    title="Hapus Foto"
                    className="flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-[8px] border border-slate-700 bg-slate-800 text-rose-400 hover:border-rose-500/50 hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-[14px] w-[14px]" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-[10px]">
              <div className="flex h-[52px] w-[80px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-slate-700 bg-slate-800">
                {slot.url ? (
                  <img
                    src={slot.url}
                    alt={slot.caption || `Slot ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImagePlus className="h-[20px] w-[20px] text-slate-500" />
                )}
              </div>

              <input
                type="text"
                value={slot.caption || ""}
                onChange={(e) => updatePhoto(idx, { caption: e.target.value })}
                placeholder={`Nama kegiatan slot #${idx + 1}...`}
                className="min-h-[42px] w-full rounded-[8px] border border-slate-700 bg-slate-800/90 px-[10px] py-[6px] text-[13px] text-white placeholder-slate-400 focus:border-orange-400 focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
