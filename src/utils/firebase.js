import { FIREBASE_CONFIG_PATH, FIREBASE_DATABASE_URL } from "../constants/config";
import { normalizeConfigObject } from "./sanitize";

let lastRemoteEtag = "";
let lastRemoteRaw = "";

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
      headers: {
        "Content-Type": "application/json",
        "X-Firebase-ETag": "true",
      },
      body: serialized,
    });
    if (!res.ok) return null;
    const etag = res.headers.get("ETag");
    if (etag) lastRemoteEtag = etag;
    lastRemoteRaw = serialized;
    return serialized;
  } catch {
    return null;
  }
}

export async function fetchRemoteConfig() {
  if (!isFirebaseConfigured()) return null;
  try {
    const headers = { "X-Firebase-ETag": "true" };
    if (lastRemoteEtag) {
      headers["If-None-Match"] = lastRemoteEtag;
    }

    const res = await fetch(getFirebaseConfigEndpoint(), {
      cache: "no-store",
      headers,
    });

    if (res.status === 304) return null;
    if (!res.ok) return null;

    const etag = res.headers.get("ETag");
    if (etag) lastRemoteEtag = etag;

    const rawText = await res.text();
    if (!rawText || rawText === "null" || rawText === lastRemoteRaw) {
      return null;
    }

    const remoteData = JSON.parse(rawText);
    if (!remoteData || typeof remoteData !== "object") return null;

    lastRemoteRaw = rawText;
    const normalized = normalizeConfigObject(remoteData);
    return {
      config: normalized,
      serialized: JSON.stringify(normalized),
    };
  } catch {
    return null;
  }
}
