import { useEffect, useRef, useState } from "react";
import {
  DEFAULT_PRAYER_TIMES,
  SCHEDULE_RETRY_COOLDOWN_MS,
  STORAGE_KEYS,
} from "../constants/config";

function getTodayDateKey(dateObj) {
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0");
  const day = String(dateObj.getDate()).padStart(2, "0");
  return `${year}/${month}/${day}`;
}

function loadCachedSchedule(todayKey) {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.schedule);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.times && parsed?.dateKey === todayKey) {
        return { ...DEFAULT_PRAYER_TIMES, ...parsed.times };
      }
      if (parsed && !parsed.times && parsed.subuh) {
        return { ...DEFAULT_PRAYER_TIMES, ...parsed };
      }
    }
  } catch {
    // Fallback ke jadwal default
  }
  return DEFAULT_PRAYER_TIMES;
}

export function usePrayerSchedule(cityId, now) {
  const dateKey = getTodayDateKey(now);
  const fetchKey = `${cityId}:${dateKey}`;
  const [prayerTimes, setPrayerTimes] = useState(() => loadCachedSchedule(dateKey));
  const lastFetchedRef = useRef("");
  const lastFailAtRef = useRef(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchSchedule(force = false) {
      if (!force && lastFetchedRef.current === fetchKey) return;
      if (!force && Date.now() - lastFailAtRef.current < SCHEDULE_RETRY_COOLDOWN_MS) return;

      try {
        const res = await fetch(
          `https://api.myquran.com/v2/sholat/jadwal/${encodeURIComponent(cityId)}/${dateKey}`,
          { cache: "no-store" }
        );
        const json = await res.json();
        if (cancelled) return;

        if (json?.status && json?.data?.jadwal) {
          const j = json.data.jadwal;
          const next = {
            subuh: j.subuh,
            syuruq: j.terbit || "05:25",
            dzuhur: j.dzuhur,
            ashar: j.ashar,
            maghrib: j.maghrib,
            isya: j.isya,
          };
          lastFetchedRef.current = fetchKey;
          lastFailAtRef.current = 0;
          setPrayerTimes(next);
          localStorage.setItem(
            STORAGE_KEYS.schedule,
            JSON.stringify({ dateKey, times: next })
          );
        } else {
          lastFailAtRef.current = Date.now();
        }
      } catch {
        if (!cancelled) lastFailAtRef.current = Date.now();
      }
    }

    fetchSchedule(false);
    const onOnline = () => fetchSchedule(true);
    window.addEventListener("online", onOnline);
    return () => {
      cancelled = true;
      window.removeEventListener("online", onOnline);
    };
  }, [cityId, dateKey, fetchKey]);

  return prayerTimes;
}
