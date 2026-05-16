/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — SETUP REDUX STORE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Tugas peserta:
 *   1. Import dan gabungkan slice lewat `configureStore`.
 *   2. Setup `redux-persist` dengan:
 *      - `storage` dari `redux-persist/lib/storage` (localStorage)
 *      - whitelist HANYA `notificationSettings` (BUKAN data `notifications`)
 *      - Untuk Opsi B (counter): whitelist `history` tapi BUKAN `counter`
 *   3. Export store yang sudah di-persist + persistor.
 *   4. Bungkus app dengan `<Provider>` + `<PersistGate>` (lihat app-provider.jsx).
 *
 * Kenapa whitelist penting:
 *   - List notifikasi = ephemeral (di-fetch saat mount) → tidak persist
 *   - Settings (sound, desktop) = preference user → persist
 *
 * Hint:
 *   - `configureStore` menerima object `reducer`.
 *   - `persistReducer` membungkus root reducer.
 *   - Tambahkan ignore di `serializableCheck` middleware untuk action persist.
 */

import { configureStore } from "@reduxjs/toolkit";

// TODO: import slice dan setup persist

const store = configureStore({
  reducer: {
    // TODO: tambahkan reducer Anda di sini
  },
});

export default store;
