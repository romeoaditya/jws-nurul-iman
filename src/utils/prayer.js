import { DEFAULT_CONFIG } from "../constants/config";

export const PRAYER_LIST = [
  { key: "subuh", label: "Shubuh", headBg: "bg-sky-700/85" },
  { key: "syuruq", label: "Syuruq", headBg: "bg-amber-600/85" },
  { key: "dzuhur", label: "Dzuhur", headBg: "bg-emerald-700/85" },
  { key: "ashar", label: "Ashar", headBg: "bg-teal-700/85" },
  { key: "maghrib", label: "Maghrib", headBg: "bg-rose-700/85" },
  { key: "isya", label: "Isya", headBg: "bg-indigo-700/85" },
];

export function formatDuration(totalSec) {
  const safe = Math.max(0, Math.floor(totalSec));
  const rH = Math.floor(safe / 3600);
  const rM = Math.floor((safe % 3600) / 60);
  const rS = safe % 60;
  return `${String(rH).padStart(2, "0")}:${String(rM).padStart(2, "0")}:${String(rS).padStart(2, "0")}`;
}

export function formatMmSs(totalSec) {
  const safe = Math.max(0, Math.ceil(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function parseTimeToSec(hhmm) {
  if (!hhmm || typeof hhmm !== "string") return null;
  const parts = hhmm.split(":").map(Number);
  if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) return null;
  return parts[0] * 3600 + parts[1] * 60;
}

export function applyScheduleOffset(prayerTimes, offsetMin = 0) {
  const offset = Number(offsetMin) || 0;
  if (offset === 0) return prayerTimes;

  const adjusted = {};
  for (const [key, hhmm] of Object.entries(prayerTimes)) {
    const sec = parseTimeToSec(hhmm);
    if (sec === null) {
      adjusted[key] = hhmm;
      continue;
    }
    const totalMin = ((Math.floor(sec / 60) + offset) % 1440 + 1440) % 1440;
    const h = String(Math.floor(totalMin / 60)).padStart(2, "0");
    const m = String(totalMin % 60).padStart(2, "0");
    adjusted[key] = `${h}:${m}`;
  }
  return adjusted;
}

export function getPhaseDurationSec(type, phaseDurationsMin) {
  const dMin = phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  const map = {
    pre: Number(dMin.pre ?? 3),
    adzan: Number(dMin.adzan ?? 5),
    iqomah: Number(dMin.iqomah ?? 5),
    "jumat-tausiyah": Number(dMin.jumatTausiyah ?? dMin.adzan ?? 5),
    "jumat-adzan": Number(dMin.jumatAdzan ?? dMin.adzan ?? 5),
    "jumat-khutbah": Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10),
  };
  return Math.max(1, map[type] ?? 3) * 60;
}

export function buildPhasePayload(type, remainingSec, phaseDurationsMin, isManual = false) {
  const dMin = phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  const specs = {
    pre: {
      titleVariant: "pre",
      kicker: "MENUJU WAKTU SHOLAT",
      title: "DZUHUR",
      message: `${Number(dMin.pre ?? 3)} menit hitung mundur menuju waktu sholat`,
    },
    adzan: {
      titleVariant: "adzan",
      kicker: "WAKTU SHOLAT",
      title: "MENDENGARKAN ADZAN",
      message: `${Number(dMin.adzan ?? 5)} menit mendengarkan adzan`,
    },
    iqomah: {
      titleVariant: "iqomah",
      kicker: "MENUJU WAKTU IQOMAH",
      title: "PERSIAPAN IQOMAH",
      message: `${Number(dMin.iqomah ?? 5)} menit menuju waktu iqomah • Luruskan & rapatkan shaf`,
    },
    "jumat-tausiyah": {
      titleVariant: "adzan",
      kicker: "PERSIAPAN SHOLAT JUM'AT",
      title: "MENDENGARKAN TAUSIYAH",
      message: `${Number(dMin.jumatTausiyah ?? dMin.adzan ?? 5)} menit sebelum adzan mendengarkan tausiyah`,
    },
    "jumat-adzan": {
      titleVariant: "adzan",
      kicker: "WAKTU ADZAN JUM'AT",
      title: "MENDENGARKAN ADZAN",
      message: `${Number(dMin.jumatAdzan ?? dMin.adzan ?? 5)} menit mendengarkan adzan`,
    },
    "jumat-khutbah": {
      titleVariant: "iqomah",
      kicker: `KHUTBAH JUM'AT (${Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10)} MENIT)`,
      title: "TENANG DAN DIAM DENGARKAN DENGAN KHUSUK KHUTBAH KARENA ITU SEBAGIAN DARI KESEMPURNAAN IBADAH SHOLAT JUM'AT",
      message: "",
    },
  };

  const spec = specs[type] || specs.pre;
  return {
    key: `test-${type}`,
    ...spec,
    timerText: formatMmSs(remainingSec),
    isManual,
  };
}

export function evaluatePrayerAndJumatPhases(now, nowSec, prayerTimes, phaseDurationsMin) {
  const dMin = phaseDurationsMin || DEFAULT_CONFIG.phaseDurationsMin;
  const preSec = Math.max(0, Number(dMin.pre ?? 3)) * 60;
  const adzanSec = Math.max(0, Number(dMin.adzan ?? 5)) * 60;
  const iqomahSec = Math.max(0, Number(dMin.iqomah ?? 5)) * 60;
  const jumatAdzanSec = Math.max(0, Number(dMin.jumatAdzan ?? dMin.adzan ?? 5)) * 60;
  const jumatKhutbahSec = Math.max(0, Number(dMin.jumatKhutbah ?? dMin.iqomah ?? 10)) * 60;
  const isFriday = now.getDay() === 5;
  const dzuhurSec = parseTimeToSec(prayerTimes.dzuhur);

  if (isFriday && dzuhurSec !== null) {
    const tausiyahStart = dzuhurSec - jumatAdzanSec;
    const khutbahStart = dzuhurSec + jumatAdzanSec;
    const khutbahEnd = khutbahStart + jumatKhutbahSec;

    if (jumatAdzanSec > 0 && nowSec >= tausiyahStart && nowSec < dzuhurSec) {
      return {
        key: "jumat-tausiyah",
        titleVariant: "adzan",
        kicker: "PERSIAPAN SHOLAT JUM'AT",
        title: "MENDENGARKAN TAUSIYAH",
        timerText: formatMmSs(dzuhurSec - nowSec),
        message: `${dMin.jumatTausiyah ?? dMin.adzan ?? 5} menit sebelum adzan mendengarkan tausiyah`,
        isManual: false,
      };
    }
    if (jumatAdzanSec > 0 && nowSec >= dzuhurSec && nowSec < khutbahStart) {
      return {
        key: "jumat-adzan",
        titleVariant: "adzan",
        kicker: "WAKTU ADZAN JUM'AT",
        title: "MENDENGARKAN ADZAN",
        timerText: formatMmSs(khutbahStart - nowSec),
        message: `${dMin.jumatAdzan ?? dMin.adzan ?? 5} menit mendengarkan adzan`,
        isManual: false,
      };
    }
    if (jumatKhutbahSec > 0 && nowSec >= khutbahStart && nowSec < khutbahEnd) {
      return {
        key: "jumat-khutbah",
        titleVariant: "iqomah",
        kicker: "KHUTBAH JUM'AT",
        title: "TENANG DAN DIAM DENGARKAN DENGAN KHUSUK KHUTBAH KARENA ITU SEBAGIAN DARI KESEMPURNAAN IBADAH SHOLAT JUM'AT",
        timerText: formatMmSs(khutbahEnd - nowSec),
        message: "",
        isManual: false,
      };
    }
  }

  for (const key of ["subuh", "dzuhur", "ashar", "maghrib", "isya"]) {
    if (key === "dzuhur" && isFriday) continue;
    const pSec = parseTimeToSec(prayerTimes[key]);
    if (pSec === null) continue;

    const label = key === "subuh" ? "Shubuh" : key.charAt(0).toUpperCase() + key.slice(1);
    const adzanEnd = pSec + adzanSec;
    const iqomahEnd = adzanEnd + iqomahSec;

    if (preSec > 0 && nowSec >= pSec - preSec && nowSec < pSec) {
      return {
        key: `pre-${key}`,
        titleVariant: "pre",
        kicker: "MENUJU WAKTU SHOLAT",
        title: label.toUpperCase(),
        timerText: formatMmSs(pSec - nowSec),
        message: `${dMin.pre ?? 3} menit hitung mundur menuju waktu ${label}`,
        isManual: false,
      };
    }
    if (adzanSec > 0 && nowSec >= pSec && nowSec < adzanEnd) {
      return {
        key: `adzan-${key}`,
        titleVariant: "adzan",
        kicker: `WAKTU SHOLAT ${label.toUpperCase()}`,
        title: "MENDENGARKAN ADZAN",
        timerText: formatMmSs(adzanEnd - nowSec),
        message: `${dMin.adzan ?? 5} menit mendengarkan adzan`,
        isManual: false,
      };
    }
    if (iqomahSec > 0 && nowSec >= adzanEnd && nowSec < iqomahEnd) {
      return {
        key: `iqomah-${key}`,
        titleVariant: "iqomah",
        kicker: `MENUJU WAKTU IQOMAH • ${label.toUpperCase()}`,
        title: "PERSIAPAN IQOMAH",
        timerText: formatMmSs(iqomahEnd - nowSec),
        message: `${dMin.iqomah ?? 5} menit menuju waktu iqomah • Luruskan & rapatkan shaf`,
        isManual: false,
      };
    }
  }

  return null;
}

export function getNextPrayerInfo(nowSec, prayerTimes) {
  let nextKey = null;
  let minDiff = Infinity;
  let currentKey = "isya";

  for (const { key } of PRAYER_LIST) {
    const pSec = parseTimeToSec(prayerTimes[key]);
    if (pSec === null) continue;
    if (pSec <= nowSec) {
      currentKey = key;
    }
    if (pSec > nowSec && pSec - nowSec < minDiff) {
      minDiff = pSec - nowSec;
      nextKey = key;
    }
  }

  if (nextKey) {
    const label = nextKey.charAt(0).toUpperCase() + nextKey.slice(1);
    return {
      activeKey: nextKey,
      currentKey,
      countdownText: `Menuju Waktu ${label} : ${formatDuration(minDiff)}`,
    };
  }

  const sSec = parseTimeToSec(prayerTimes.subuh || "04:06");
  const subuhSecTomorrow = (sSec !== null ? sSec : 14760) + 86400;
  return {
    activeKey: "subuh",
    currentKey,
    countdownText: `Menuju Waktu Subuh : ${formatDuration(subuhSecTomorrow - nowSec)}`,
  };
}
