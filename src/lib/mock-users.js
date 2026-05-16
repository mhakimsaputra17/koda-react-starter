/**
 * Kredensial autentikasi palsu.
 *
 * Pada skenario assessment yang sebenarnya, peserta diminta menganggap ini
 * adalah API jarak jauh. Function login harus memvalidasi terhadap list ini
 * dan, kalau sukses, mengembalikan object user yang cocok (tanpa password).
 */
export const MOCK_USERS = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
    role: "Operations Lead",
  },
  {
    id: "2",
    name: "Sarah Lee",
    email: "sarah@example.com",
    password: "password123",
    role: "Operator",
  },
];

/**
 * Buang field password sebelum object user di-expose ke UI / context.
 */
export function sanitizeUser(user) {
  if (!user) return null;
  // Tanda `_` sengaja dipakai supaya linter tahu field ini di-discard.
  const { password: _password, ...safe } = user;
  void _password;
  return safe;
}
