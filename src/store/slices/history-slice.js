/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI B (FALLBACK): HISTORY SLICE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Mencatat setiap mutasi counter beserta timestamp. Slice ini DI-PERSIST
 * supaya history tetap setelah refresh (sementara value counter sendiri TIDAK
 * di-persist).
 *
 * State shape:
 *   {
 *     entries: []   // { id, action, delta, timestamp }
 *   }
 *
 * Reducers:
 *   - addEntry(state, action)   → push entry baru
 *   - clearHistory(state)       → reset entries jadi []
 *
 * Fokus penilaian:
 *   - Memahami whitelist persist ("kenapa persist history tapi bukan counter?")
 *   - Pola push yang immutable
 */

import { createSlice } from "@reduxjs/toolkit";

const historySlice = createSlice({
  name: "history",
  initialState: {
    entries: [],
  },
  reducers: {
    // TODO: addEntry, clearHistory
  },
});

export default historySlice.reducer;

// TODO: export actions
// TODO: export selector selectHistory
