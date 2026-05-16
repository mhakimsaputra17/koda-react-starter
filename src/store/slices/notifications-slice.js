/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI A: NOTIFICATIONS SLICE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Peserta wajib implement slice Redux Toolkit dengan:
 *
 * State shape:
 *   {
 *     items: [],           // array notifikasi
 *     status: "idle",      // "idle" | "loading" | "succeeded" | "failed"
 *     error: null,         // string | null
 *   }
 *
 * Reducers (sinkron):
 *   - markAsRead(state, action)   → set notification.read = true berdasarkan id
 *   - markAllAsRead(state)        → set semua notification .read = true
 *   - dismiss(state, action)      → hapus notification berdasarkan id
 *
 * Async thunk:
 *   - fetchNotifications          → panggil mock API di `@/lib/notifications-api`
 *                                   handle pending / fulfilled / rejected via extraReducers
 *
 * Selectors (di-export):
 *   - selectAllNotifications(state)
 *   - selectUnreadCount(state)
 *
 * Fokus penilaian:
 *   - Pemakaian `createSlice` + `createAsyncThunk` yang benar
 *   - Pola immutable update (RTK pakai Immer di balik layar)
 *   - Notasi builder `extraReducers` yang tepat
 *   - Selector turunan (unreadCount)
 */

import { createSlice } from "@reduxjs/toolkit";

const notificationsSlice = createSlice({
  name: "notifications",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    // TODO: markAsRead, markAllAsRead, dismiss
  },
  // TODO: extraReducers untuk thunk fetchNotifications
});

export default notificationsSlice.reducer;

// TODO: export actions
// TODO: export selectors (selectAllNotifications, selectUnreadCount)
