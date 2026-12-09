export type SpeechSettings = { rate: number; voice: string; follow: boolean; highlight: boolean };
export type Position = { href: string; segment: string };
/** One finished topic quiz. `missed` lists the objective IDs of questions answered incorrectly. */
export type Attempt = { score: number; total: number; at: string; missed: string[] };
export const attemptLimit = 20;
export type Progress = {
  completed: Record<string, number>;
  bookmarks: Record<string, boolean>;
  quiz: Record<string, { score: number; total: number; at: string }>;
  attempts: Record<string, Attempt[]>;
  positions: Record<string, string>;
  last?: Position;
  speech: SpeechSettings;
};
export const initial: Progress = {
  completed: {}, bookmarks: {}, quiz: {}, attempts: {}, positions: {},
  speech: { rate: 1, voice: "", follow: false, highlight: true },
};
let pending: Promise<IDBDatabase> | undefined;
function database() {
  if (!pending) {
    pending = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open("it-academy", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("local");
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    }).catch(error => { pending = undefined; throw error; });
  }
  return pending;
}

export async function readProgress(): Promise<Progress> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction("local").objectStore("local").get("progress");
    request.onsuccess = () => resolve({ ...initial, ...request.result });
    request.onerror = () => reject(request.error);
  });
}

export async function writeProgress(update: (state: Progress) => Progress) {
  const db = await database();
  return new Promise<Progress>((resolve, reject) => {
    const tx = db.transaction("local", "readwrite");
    const store = tx.objectStore("local");
    const request = store.get("progress");
    let next = initial;
    request.onsuccess = () => {
      try {
        next = update({ ...initial, ...request.result });
        store.put(next, "progress");
      } catch (error) {
        reject(error);
        tx.abort();
      }
    };
    tx.oncomplete = () => resolve(next);
    tx.onabort = () => reject(tx.error ?? new Error("Progress update aborted"));
  });
}
