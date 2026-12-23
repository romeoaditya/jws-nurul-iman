import { useEffect, useState } from "react";

function buildClockSnapshot(date) {
  const hours24 = date.getHours();

  let hijriDate = "";
  try {
    const rawHijri = new Intl.DateTimeFormat("id-ID-u-ca-islamic", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
    hijriDate = `${rawHijri.replace(/\s*(AH|H)\s*$/i, "").trim()} H`;
  } catch {
    hijriDate = "";
  }

  return {
    now: date,
    dayName: date.toLocaleDateString("id-ID", { weekday: "long" }),
    masehiDate: date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    hijriDate,
    hhmm: `${String(hours24).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`,
    sec: String(date.getSeconds()).padStart(2, "0"),
    nowSec: hours24 * 3600 + date.getMinutes() * 60 + date.getSeconds(),
  };
}

export function useClock() {
  const [snapshot, setSnapshot] = useState(() => buildClockSnapshot(new Date()));

  useEffect(() => {
    let timerId = null;

    const scheduleTick = () => {
      const msUntilNextSec = 1000 - (Date.now() % 1000) + 5;
      timerId = setTimeout(() => {
        setSnapshot(buildClockSnapshot(new Date()));
        scheduleTick();
      }, msUntilNextSec);
    };

    scheduleTick();
    return () => {
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  return snapshot;
}
