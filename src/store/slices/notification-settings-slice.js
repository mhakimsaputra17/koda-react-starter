/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI A: NOTIFICATION SETTINGS SLICE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Slice ini menyimpan preference user untuk notifikasi.
 * Slice ini HARUS di-persist (whitelist di config store).
 *
 * State shape:
 *   {
 *     soundEnabled: true,
 *     desktopEnabled: false,
 *   }
 *
 * Reducers:
 *   - toggleSound(state)
 *   - toggleDesktop(state)
 *   - setSettings(state, action) — update bulk
 *
 * Fokus penilaian:
 *   - Slice sederhana tapi dengan tujuan persist yang jelas
 *   - Memahami bahwa preference tetap setelah refresh (persisted)
 *     sedangkan data notifikasi tidak
 */

import { createSlice } from "@reduxjs/toolkit";

const notificationSettingsSlice = createSlice({
  name: "notificationSettings",
  initialState: {
    soundEnabled: true,
    desktopEnabled: false,
  },
  reducers: {
    // TODO: toggleSound, toggleDesktop, setSettings
  },
});

export default notificationSettingsSlice.reducer;

// TODO: export actions
