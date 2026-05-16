/**
 * ──────────────────────────────────────────────────────────────────────────
 * TUGAS #3 / #5 — LAYER PERSISTENCE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Implementasikan wrapper kecil untuk `localStorage` yang:
 *   1. Serialize value pakai `JSON.stringify` saat write.
 *   2. Parse value pakai `JSON.parse` saat read.
 *   3. Handle error dengan baik (quota habis, JSON invalid, server-side render).
 *
 * Kenapa layer ini ada:
 *   - `localStorage` hanya bisa menyimpan string.
 *   - `JSON.parse` langsung pada value rusak akan throw dan crash app.
 *   - Sentralisasi akses bikin semua consumer konsisten.
 *
 * Hint: pikirkan apa yang harus terjadi ketika:
 *   - key tidak ada              → return fallback
 *   - `JSON.parse` melempar error → return fallback (jangan bubble up)
 *   - `window` tidak terdefinisi → no-op (default aman)
 */

export const STORAGE_KEYS = Object.freeze({
  AUTH: "assessment.auth",
  THEME: "assessment.theme",
});

/**
 * Baca value dari localStorage dan parse sebagai JSON.
 *
 * @template T
 * @param {string} key
 * @param {T} fallback - value yang dikembalikan kalau key tidak ada / invalid
 * @returns {T}
 */
export function safeGet(key, fallback) {
  // TODO: implement (Tugas #3 / #5)
  void key;
  return fallback;
}

/**
 * Serialize value pakai JSON.stringify lalu tulis ke localStorage.
 *
 * @param {string} key
 * @param {unknown} value
 */
export function safeSet(key, value) {
  // TODO: implement (Tugas #3 / #5)
  void key;
  void value;
}

/**
 * Hapus key dari localStorage. Berguna saat logout.
 *
 * @param {string} key
 */
export function safeRemove(key) {
  // TODO: implement (Tugas #3 / #5)
  void key;
}
