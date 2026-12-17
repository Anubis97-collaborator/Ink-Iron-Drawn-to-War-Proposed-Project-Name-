import {
  COLD_WAR_SCORE_TRACKS,
  createDefaultScoreSlot,
  createDefaultScoreSlots,
  type ColdWarScoreTrack,
  type CustomScoreSlotState,
} from "./coldWarScorePresets";

const IDB_NAME = "red_storm_87_audio_tracks";
const IDB_VERSION = 1;
const IDB_STORE = "track_blobs";
const URL_STORAGE_KEY = "red_storm_87_track_urls_v2";

interface StoredFileRecord {
  trackId: ColdWarScoreTrack;
  fileName: string;
  blob: Blob;
}

interface StoredUrlEntry {
  sourceType: "youtube" | "url";
  url: string;
  youtubeId: string | null;
  label: string;
}

type StoredUrlMap = Partial<Record<ColdWarScoreTrack, StoredUrlEntry>>;

function readUrlMap(): StoredUrlMap {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = window.localStorage.getItem(URL_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredUrlMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeUrlMap(map: StoredUrlMap) {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    window.localStorage.setItem(URL_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota / privacy errors
  }
}

function openTracksDb(): Promise<IDBDatabase | null> {
  if (typeof window === "undefined" || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "trackId" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function putBlobRecord(record: StoredFileRecord): Promise<void> {
  const db = await openTracksDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  }).finally(() => {
    db.close();
  });
}

async function deleteBlobRecord(trackId: ColdWarScoreTrack): Promise<void> {
  const db = await openTracksDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(trackId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  }).finally(() => {
    db.close();
  });
}

async function readAllBlobRecords(): Promise<StoredFileRecord[]> {
  const db = await openTracksDb();
  if (!db) return [];
  return await new Promise<StoredFileRecord[]>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    } catch {
      resolve([]);
    }
  }).finally(() => {
    db.close();
  });
}

export async function saveLocalAudioTrack(
  trackId: ColdWarScoreTrack,
  file: File
): Promise<string | null> {
  const urlMap = readUrlMap();
  if (urlMap[trackId]) {
    delete urlMap[trackId];
    writeUrlMap(urlMap);
  }
  await putBlobRecord({
    trackId,
    fileName: file.name,
    blob: file,
  });
  if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
    return URL.createObjectURL(file);
  }
  return null;
}

export async function saveUrlAudioTrack(
  trackId: ColdWarScoreTrack,
  entry: StoredUrlEntry
): Promise<void> {
  await deleteBlobRecord(trackId);
  const urlMap = readUrlMap();
  urlMap[trackId] = entry;
  writeUrlMap(urlMap);
}

export async function clearStoredAudioTrack(trackId: ColdWarScoreTrack): Promise<void> {
  const urlMap = readUrlMap();
  if (urlMap[trackId]) {
    delete urlMap[trackId];
    writeUrlMap(urlMap);
  }
  await deleteBlobRecord(trackId);
}

export async function hydrateStoredAudioSlots(): Promise<
  Record<ColdWarScoreTrack, CustomScoreSlotState>
> {
  const slots = createDefaultScoreSlots();
  const urlMap = readUrlMap();
  const blobs = await readAllBlobRecords();
  const blobByTrack = new Map<ColdWarScoreTrack, StoredFileRecord>(
    blobs.map((b) => [b.trackId, b])
  );

  for (const trackId of COLD_WAR_SCORE_TRACKS) {
    const fileRec = blobByTrack.get(trackId);
    if (
      fileRec?.blob &&
      typeof URL !== "undefined" &&
      typeof URL.createObjectURL === "function"
    ) {
      slots[trackId] = {
        trackId,
        sourceType: "file",
        label: fileRec.fileName,
        url: URL.createObjectURL(fileRec.blob),
        youtubeId: null,
        isDefault: false,
        error: null,
      };
      continue;
    }

    const urlRec = urlMap[trackId];
    if (urlRec?.url) {
      slots[trackId] = {
        trackId,
        sourceType: urlRec.sourceType,
        label: urlRec.label || urlRec.url,
        url: urlRec.url,
        youtubeId: urlRec.youtubeId ?? null,
        isDefault: false,
        error: null,
      };
      continue;
    }

    slots[trackId] = createDefaultScoreSlot(trackId);
  }

  return slots;
}
