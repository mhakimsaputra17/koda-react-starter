# Koda React Starter — Phase 2 Assessment

**Tingkat:** Junior
**Estimasi waktu:** 60–90 menit
**Tipe:** Live coding + diskusi
**Stack:** React 19 · Vite · JavaScript · Tailwind CSS v4 · shadcn/ui · React Router v7 · Redux Toolkit · redux-persist

---

## Setup

```bash
npm install
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173).

Kredensial demo (sudah diisi otomatis di form login setelah Anda
implementasi auth context):

```
john@example.com  / password123
sarah@example.com / password123
```

---

## Soal

Assessment ini terbagi jadi **dua bagian**.

### Bagian 1 — Context API & Persistence (wajib)

Wire authentication state dan theme state pakai **Context API**, dan
persist keduanya di `localStorage`. Detail tugas ada di komentar
`TODO:` di file-file yang relevan.

### Bagian 2 — Redux Toolkit (assessor akan pilih salah satu)

- **Opsi A** — Notifications (fetch list + settings persist)
- **Opsi B** — Counter (fallback, lebih sederhana)

Detail: lihat skeleton di `src/store/slices/`.

---

## Yang sudah disiapkan

Anda tidak perlu menyentuh layer visual. Boilerplate sudah menyertakan:

- Halaman login, dashboard, notifications, dan counter (UI lengkap)
- Navbar, theme toggle, login form, layout shell
- Design tokens, dark mode styling, routing
- Mock API dengan delay simulasi network

## Yang perlu Anda kerjakan

Hanya file dengan tanda `TODO:` yang perlu disentuh. File lain sudah final
dan tidak perlu diubah.

---

## Struktur project

```txt
src/
├── App.jsx                              # Routes + provider tree
├── main.jsx                             # Bootstrap React + Router
├── index.css                            # Tailwind v4 + design tokens
│
├── components/
│   ├── ui/                              # Primitif shadcn/ui
│   ├── layout/app-layout.jsx
│   ├── login-form.jsx                   # UI siap, panggil useAuth().login
│   ├── navbar.jsx                       # UI siap, baca useAuth()
│   └── theme-toggle.jsx                 # UI siap, baca useTheme()
│
├── context/                             # ⚠ BAGIAN 1
│   ├── auth-context.jsx                 # ⚠ TODO
│   └── theme-context.jsx                # ⚠ TODO
│
├── store/                               # ⚠ BAGIAN 2
│   ├── index.js                         # ⚠ TODO (configureStore + persist)
│   └── slices/
│       ├── notifications-slice.js          # ⚠ TODO (Opsi A)
│       ├── notification-settings-slice.js  # ⚠ TODO (Opsi A)
│       ├── counter-slice.js                # ⚠ TODO (Opsi B)
│       └── history-slice.js                # ⚠ TODO (Opsi B)
│
├── providers/
│   └── app-provider.jsx                 # Compose semua provider
│
├── lib/
│   ├── mock-users.js                    # Kredensial palsu
│   ├── notifications-api.js             # Mock API (Opsi A)
│   ├── counter-api.js                   # Mock API (Opsi B)
│   ├── storage.js                       # ⚠ TODO (Bagian 1)
│   └── utils.js                         # Helper cn()
│
├── pages/
│   ├── dashboard-page.jsx
│   ├── login-page.jsx
│   ├── notifications-page.jsx           # UI siap, wiring TODO
│   ├── counter-page.jsx                 # UI siap, wiring TODO
│   └── not-found-page.jsx
│
└── routes/
    └── protected-route.jsx              # ⚠ TODO (bonus Bagian 1)
```

---

## Aturan main

- **Jangan ubah layer styling.** Ini bukan UI assessment.
- **Pakai tools sesuai scope:**
  - Context API → state global kecil (auth, theme)
  - Redux Toolkit → state app-wide dengan multiple slice + async logic
- **`localStorage` hanya menyimpan string.** Hati-hati dengan
  serialization dan error handling.
- **Jangan simpan password.** Di mana pun.

---

## Suggested flow

```
sign in → dashboard renders → toggle dark mode → refresh browser
       → still signed in, theme preserved → sign out → redirected to login
```

Selamat ngoding.
