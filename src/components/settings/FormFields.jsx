import { Minus, Plus } from "lucide-react";

const INPUT_BASE =
  "min-h-[42px] w-full rounded-[10px] border border-slate-700/90 bg-slate-800/90 px-[12px] py-[8px] text-[14px] text-white placeholder-slate-400 transition focus:border-orange-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-55";

const ROW_COLS = {
  2: "grid grid-cols-1 gap-[12px] sm:grid-cols-2",
  3: "grid grid-cols-1 gap-[12px] sm:grid-cols-3",
  4: "grid grid-cols-2 gap-[12px] sm:grid-cols-4",
};

export function FieldRow({ cols = 2, children }) {
  return <div className={ROW_COLS[cols] || ROW_COLS[2]}>{children}</div>;
}

export function SectionSubtitle({ children }) {
  return (
    <div className="mt-[14px] mb-[2px] border-b border-slate-700/80 pb-[6px] text-[11px] font-bold tracking-[0.08em] text-orange-400 uppercase">
      {children}
    </div>
  );
}

export function FieldInput({
  label,
  type = "text",
  value,
  onChange,
  min,
  max,
  step,
  placeholder,
  disabled = false,
}) {
  if (type === "color") {
    return (
      <label className="flex flex-col gap-[6px] text-[12px] font-medium text-slate-300">
        <span>{label}</span>
        <div className="flex min-h-[42px] items-center gap-[10px] rounded-[10px] border border-slate-700/90 bg-slate-800/90 px-[10px] py-[4px]">
          <input
            type="color"
            value={value ?? "#ffffff"}
            onChange={(e) => onChange(e.target.value)}
            className="h-[28px] w-[36px] shrink-0 cursor-pointer rounded-[6px] border-0 bg-transparent p-0"
          />
          <span className="font-mono text-[12px] font-semibold text-slate-200 uppercase">
            {value || "#ffffff"}
          </span>
        </div>
      </label>
    );
  }

  return (
    <label className="flex flex-col gap-[6px] text-[12px] font-medium text-slate-300">
      <span>{label}</span>
      <input
        type={type}
        value={value ?? ""}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(e) =>
          onChange(type === "number" ? Number(e.target.value) : e.target.value)
        }
        className={INPUT_BASE}
      />
    </label>
  );
}

export function FieldSlider({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = "",
}) {
  const num = Number(value ?? min);
  const clamp = (v) => Math.min(max, Math.max(min, v));

  return (
    <div className="flex h-full flex-col justify-between gap-[10px] rounded-[10px] border border-slate-700/90 bg-slate-800/70 p-[12px]">
      <div className="flex items-center justify-between gap-[10px]">
        <span className="truncate text-[13px] font-medium text-slate-200">{label}</span>
        <span className="shrink-0 whitespace-nowrap rounded-full bg-orange-400/15 px-[10px] py-[2px] text-[12px] font-bold tabular-nums text-orange-300">
          {num}
          {unit ? ` ${unit}` : ""}
        </span>
      </div>

      <div className="flex items-center gap-[8px]">
        <button
          type="button"
          onClick={() => onChange(clamp(num - step))}
          aria-label={`Kurangi ${label}`}
          className="flex h-[32px] w-[32px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-slate-700 bg-slate-900 text-slate-200 hover:border-orange-400 hover:text-orange-300"
        >
          <Minus className="h-[14px] w-[14px]" />
        </button>

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={num}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-[6px] w-full cursor-pointer accent-orange-400"
        />

        <button
          type="button"
          onClick={() => onChange(clamp(num + step))}
          aria-label={`Tambah ${label}`}
          className="flex h-[32px] w-[32px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-slate-700 bg-slate-900 text-slate-200 hover:border-orange-400 hover:text-orange-300"
        >
          <Plus className="h-[14px] w-[14px]" />
        </button>
      </div>
    </div>
  );
}

export function FieldSelect({ label, value, onChange, options }) {
  return (
    <label className="flex flex-col gap-[6px] text-[12px] font-medium text-slate-300">
      <span>{label}</span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className={INPUT_BASE}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FieldCheckbox({ label, checked, onChange }) {
  return (
    <label className="flex min-h-[42px] cursor-pointer items-center gap-[10px] rounded-[10px] border border-slate-700/90 bg-slate-800/70 px-[12px] py-[8px] text-[13px] font-medium text-slate-200 transition hover:border-slate-600">
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(e) => onChange(e.target.checked)}
        className="h-[18px] w-[18px] shrink-0 accent-orange-400"
      />
      <span>{label}</span>
    </label>
  );
}
