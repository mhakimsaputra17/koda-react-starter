import { Provider as ReduxProvider } from "react-redux";

import store from "@/store";
import { AuthProvider } from "@/context/auth-context";
import { ThemeProvider } from "@/context/theme-context";

/**
 * Compose semua provider top-level di satu komponen supaya `App.jsx` tetap
 * bersih. Urutan penting: provider yang lebih atas tersedia untuk provider
 * di bawahnya.
 *
 * Urutan provider:
 *   ReduxProvider (state)
 *     └── ThemeProvider (visual)
 *           └── AuthProvider (session)
 *
 * CATATAN untuk Bagian 2:
 *   Saat Anda setup redux-persist di `@/store/index.js`, bungkus juga
 *   children dengan <PersistGate loading={null} persistor={persistor}>.
 */
function AppProvider({ children }) {
  return (
    <ReduxProvider store={store}>
      <ThemeProvider>
        <AuthProvider>{children}</AuthProvider>
      </ThemeProvider>
    </ReduxProvider>
  );
}

export default AppProvider;
