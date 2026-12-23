import { useCallback, useEffect, useRef, useState } from "react";
import {
  FIREBASE_SYNC_INTERVAL_MS,
  STORAGE_KEYS,
  cloneDefaultConfig,
} from "../constants/config";
import { fetchRemoteConfig, pushConfigToFirebase } from "../utils/firebase";
import { normalizeConfigObject } from "../utils/sanitize";

function loadInitialConfig() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.config);
    if (saved) return normalizeConfigObject(JSON.parse(saved));
  } catch {
    // Fallback ke default
  }
  return cloneDefaultConfig();
}

export function useJwsConfig(isPaused) {
  const [config, setConfig] = useState(loadInitialConfig);
  const lastSyncedRef = useRef(JSON.stringify(config));

  const saveConfig = useCallback((nextConfig, syncFirebase = true) => {
    const normalized = normalizeConfigObject(nextConfig);
    const serialized = JSON.stringify(normalized);
    setConfig(normalized);
    localStorage.setItem(STORAGE_KEYS.config, serialized);
    lastSyncedRef.current = serialized;
    if (syncFirebase) {
      pushConfigToFirebase(normalized);
    }
    return normalized;
  }, []);

  const resetConfig = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.config);
    const fresh = cloneDefaultConfig();
    const serialized = JSON.stringify(fresh);
    setConfig(fresh);
    lastSyncedRef.current = serialized;
    pushConfigToFirebase(fresh);
    return fresh;
  }, []);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== STORAGE_KEYS.config || !e.newValue) return;
      if (e.newValue === lastSyncedRef.current) return;
      try {
        const normalized = normalizeConfigObject(JSON.parse(e.newValue));
        lastSyncedRef.current = JSON.stringify(normalized);
        setConfig(normalized);
      } catch {
        // Abaikan jika JSON tidak valid
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    let active = true;

    async function pull() {
      if (isPaused) return;
      const remote = await fetchRemoteConfig();
      if (!active || !remote) return;
      if (remote.serialized === lastSyncedRef.current) return;

      lastSyncedRef.current = remote.serialized;
      localStorage.setItem(STORAGE_KEYS.config, remote.serialized);
      setConfig(remote.config);
    }

    pull();
    const id = setInterval(pull, FIREBASE_SYNC_INTERVAL_MS);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [isPaused]);

  return { config, saveConfig, resetConfig };
}
