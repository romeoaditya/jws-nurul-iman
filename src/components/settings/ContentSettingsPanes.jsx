import {
  FieldCheckbox,
  FieldInput,
  FieldRow,
  FieldSelect,
  FieldSlider,
  SectionSubtitle,
} from "./FormFields";

export function TitleSlidePane({ draft, onChange }) {
  const togglePage = (p, checked) =>
    onChange({ pagesActive: { ...draft.pagesActive, [p]: checked } });

  const setDur = (p, val) =>
    onChange({ pageDurations: { ...draft.pageDurations, [p]: Math.max(3, val || 10) } });

  return (
    <div className="flex flex-col gap-[14px]">
      <h3 className="text-[16px] font-bold text-white">
        2. Judul Masjid, Running Text & Slide
      </h3>

      <FieldRow cols={2}>
        <FieldInput
          label="Nama Masjid"
          value={draft.titleText}
          onChange={(v) => onChange({ titleText: v })}
        />
        <FieldInput
          label="Alamat / Info"
          value={draft.addressText}
          onChange={(v) => onChange({ addressText: v })}
        />
      </FieldRow>

      <FieldInput
        label="Running Text"
        value={draft.marqueeText}
        onChange={(v) => onChange({ marqueeText: v })}
      />

      <FieldSlider
        label="Kecepatan Running Text (makin kecil makin cepat)"
        min={8}
        max={60}
        step={1}
        unit="dtk"
        value={draft.marqueeSpeed}
        onChange={(v) => onChange({ marqueeSpeed: v })}
      />

      <SectionSubtitle>Halaman Aktif & Durasi Tampil</SectionSubtitle>
      <div className="grid grid-cols-2 gap-[8px] sm:grid-cols-4">
        {[
          [1, "Hal 1 JWS"],
          [2, "Hal 2 Jumat"],
          [3, "Hal 3 Kas"],
          [4, "Hal 4 Galeri"],
        ].map(([p, label]) => (
          <FieldCheckbox
            key={p}
            label={label}
            checked={draft.pagesActive[p]}
            onChange={(c) => togglePage(p, c)}
          />
        ))}
      </div>

      <FieldRow cols={2}>
        {[
          [1, "Durasi Hal 1 (JWS)"],
          [2, "Durasi Hal 2 (Jumat)"],
          [3, "Durasi Hal 3 (Kas)"],
          [4, "Durasi Hal 4 (Galeri)"],
        ].map(([p, label]) => (
          <FieldSlider
            key={p}
            label={label}
            min={3}
            max={120}
            step={1}
            unit="dtk"
            value={draft.pageDurations[p]}
            onChange={(v) => setDur(p, v)}
          />
        ))}
      </FieldRow>
    </div>
  );
}

export function PetugasPane({ draft, onChange }) {
  const j = draft.jumat;
  const setJ = (patch) => onChange({ jumat: { ...j, ...patch } });

  return (
    <div className="flex flex-col gap-[14px]">
      <h3 className="text-[16px] font-bold text-white">3. Petugas Sholat Jum'at</h3>
      <FieldRow cols={2}>
        <FieldInput label="Imam" value={j.imam} onChange={(v) => setJ({ imam: v })} />
        <FieldInput label="Khotib" value={j.khotib} onChange={(v) => setJ({ khotib: v })} />
      </FieldRow>
      <FieldRow cols={2}>
        <FieldInput label="Muadzin" value={j.muadzin} onChange={(v) => setJ({ muadzin: v })} />
        <FieldInput label="Bilal" value={j.bilal} onChange={(v) => setJ({ bilal: v })} />
      </FieldRow>
    </div>
  );
}

export function AnnouncementPane({ draft, onChange }) {
  const ann = draft.announcement;
  const setAnn = (patch) => onChange({ announcement: { ...ann, ...patch } });

  return (
    <div className="flex flex-col gap-[14px]">
      <h3 className="text-[16px] font-bold text-white">5. Laporan Kas Masjid</h3>
      <FieldRow cols={3}>
        <FieldInput label="Uang Masuk" value={ann.kasMasuk} onChange={(v) => setAnn({ kasMasuk: v })} />
        <FieldInput label="Digunakan" value={ann.kasDigunakan} onChange={(v) => setAnn({ kasDigunakan: v })} />
        <FieldInput label="Sisa" value={ann.kasSisa} onChange={(v) => setAnn({ kasSisa: v })} />
      </FieldRow>
      <FieldRow cols={2}>
        <FieldInput label="Keterangan" value={ann.kasKeterangan} onChange={(v) => setAnn({ kasKeterangan: v })} />
        <FieldSelect
          label="Gaya Animasi Card"
          value={ann.kasAnim}
          onChange={(v) => setAnn({ kasAnim: v })}
          options={[
            { value: "stag", label: "Stag (Diam)" },
            { value: "fade", label: "Fade" },
            { value: "slide-lr", label: "Show Kiri Kanan" },
            { value: "shutter", label: "Buka Tutup Layar" },
          ]}
        />
      </FieldRow>
    </div>
  );
}
