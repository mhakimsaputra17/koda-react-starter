/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI B (FALLBACK): COUNTER SLICE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Slice yang lebih sederhana untuk peserta yang butuh latihan lebih terpandu.
 *
 * State shape:
 *   {
 *     value: 0,
 *     status: "idle",    // "idle" | "loading"
 *   }
 *
 * Reducers:
 *   - increment(state)
 *   - decrement(state)
 *   - incrementByAmount(state, action)
 *   - reset(state)
 *
 * Async thunk:
 *   - fetchInitialValue → simulasi API call yang return nilai awal
 *     (pakai mock di @/lib/counter-api.js)
 *
 * Fokus penilaian:
 *   - Pemakaian `createSlice` dasar
 *   - Async thunk + extraReducers (handle loading state)
 *   - Action creator dibuat otomatis
 */

import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
    status: "idle",
  },
  reducers: {
    // TODO: increment, decrement, incrementByAmount, reset
  },
  // TODO: extraReducers untuk fetchInitialValue
});

export default counterSlice.reducer;

// TODO: export actions
// TODO: export selector selectCounterValue
