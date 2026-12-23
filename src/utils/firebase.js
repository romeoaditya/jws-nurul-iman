import { FIREBASE_CONFIG_PATH, FIREBASE_DATABASE_URL } from "../constants/config";
import { normalizeConfigObject } from "./sanitize";

export function isFirebaseConfigured() {
  if (!FIREBASE_DATABASE_URL || typeof FIREBASE_DATABASE_URL !== "string") return false;
  const trimmed = FIREBASE_DATABASE_URL.trim();
  if (trimmed.includes("YOUR-PROJECT-ID")) return false;
  return (
    /^https:\/\/[a-z0-9-]+-default-rtdb\.[a-z0-9.-]+\.firebaseio\.com$/i.test(trimmed) ||
    /^https:\/\/[a-z0-9.-]+\.firebasedatabase\.app$/i.test(trimmed)
  );
}

export function getFirebaseConfigEndpoint() {
  return `${FIREBASE_DATABASE_URL.trim().replace(/\/+$/, "")}${FIREBASE_CONFIG_PATH}`;
}

export async function pushConfigToFirebase(cfgObj) {
  if (!isFirebaseConfigured()) return null;
  try {
    const serialized = JSON.stringify(cfgObj);
    const res = await fetch(getFirebaseConfigEndpoint(), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: serialized,
    });
    return res.ok ? serialized : null;
  } catch {
    return null;
  }
}

export async function fetchRemoteConfig() {
  if (!isFirebaseConfigured()) return null;
  try {
    const res = await fetch(getFirebaseConfigEndpoint(), { cache: "no-store" });
    if (!res.ok) return null;
    const remoteData = await res.json();
    if (!remoteData || typeof remoteData !== "object") return null;
    const normalized = normalizeConfigObject(remoteData);
    return {
      config: normalized,
      serialized: JSON.stringify(normalized),
    };
  } catch {
    return null;
  }
}
