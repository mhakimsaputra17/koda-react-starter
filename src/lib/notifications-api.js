/**
 * Mock notifications API. Mensimulasikan network call dengan delay kecil.
 * Mengembalikan list notifikasi tetap untuk keperluan assessment.
 */

const MOCK_NOTIFICATIONS = [
  {
    id: "n1",
    title: "Anggota tim baru bergabung",
    message: "Sarah Lee telah ditambahkan ke tim operasional.",
    type: "info",
    read: false,
    createdAt: "2026-05-17T08:30:00Z",
  },
  {
    id: "n2",
    title: "Maintenance terjadwal",
    message: "Downtime diperkirakan 20 Mei pukul 02:00–04:00 WIB.",
    type: "warning",
    read: false,
    createdAt: "2026-05-16T14:00:00Z",
  },
  {
    id: "n3",
    title: "Laporan bulanan siap",
    message: "Laporan operasional April siap untuk diunduh.",
    type: "success",
    read: true,
    createdAt: "2026-05-15T09:15:00Z",
  },
  {
    id: "n4",
    title: "Pengingat password",
    message: "Password Anda akan kedaluwarsa dalam 7 hari. Segera perbarui.",
    type: "warning",
    read: false,
    createdAt: "2026-05-14T16:45:00Z",
  },
  {
    id: "n5",
    title: "Deployment berhasil",
    message: "v2.4.1 berhasil di-deploy ke production tanpa kendala.",
    type: "success",
    read: true,
    createdAt: "2026-05-13T11:20:00Z",
  },
];

/**
 * Mensimulasikan fetch notifikasi dari API.
 * @returns {Promise<Array>}
 */
export async function fetchNotificationsApi() {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return [...MOCK_NOTIFICATIONS];
}
