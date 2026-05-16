import { createContext, useContext } from "react";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * TUGAS #1 / #2 / #3 — AUTH CONTEXT
 * ──────────────────────────────────────────────────────────────────────────
 *
 * Bangun authentication context yang meng-expose:
 *
 *   {
 *     user,             // object user saat ini, atau null
 *     isAuthenticated,  // boolean turunan dari `user`
 *     login,            // (email, password, { rememberMe }) => Promise<void>
 *     logout,           // () => void
 *   }
 *
 * Petunjuk implementasi:
 *   - Validasi kredensial terhadap MOCK_USERS di `@/lib/mock-users`.
 *   - Saat sukses: simpan user yang sudah disanitasi (TANPA password) di state.
 *   - Persist session lewat `safeSet` di `@/lib/storage`.
 *   - Restore session di `useEffect` saat mount.
 *   - Throw (atau return error result) saat kredensial salah supaya UI bisa
 *     bereaksi.
 *
 * Bonus:
 *   - Hormati flag `rememberMe` (persist hanya kalau true).
 *   - Tambahkan token expiration + auto logout (Hidden Challenge 01).
 */

// TODO: tentukan default value yang sesuai (Tugas #1)
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // TODO: implement state, login, logout, persistence (Tugas #1 / #2 / #3)

  const value = {
    user: null,
    isAuthenticated: false,
    login: async (_email, _password) => {
      throw new Error("AuthProvider.login belum diimplementasi");
    },
    logout: () => {
      throw new Error("AuthProvider.logout belum diimplementasi");
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook bantu dengan guard supaya consumer crash dengan jelas kalau dipakai
 * di luar tree provider. (Lebih mudah debug daripada baca property `undefined`.)
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (ctx === null) {
    throw new Error("useAuth harus dipakai di dalam <AuthProvider />");
  }
  return ctx;
}
