import { useEffect } from "react";
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Info,
  AlertTriangle,
  CheckCircle2,
  Trash2,
  Volume2,
  VolumeX,
  Monitor,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI A: NOTIFICATIONS PAGE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * UI sudah jadi penuh. Peserta tinggal wiring dengan:
 *
 *   1. Import `useSelector` dan `useDispatch` dari react-redux
 *   2. Dispatch `fetchNotifications` saat mount (di useEffect bawah)
 *   3. Select `items`, `status`, `error` dari state notifications
 *   4. Select `unreadCount` dari selector turunan
 *   5. Dispatch `markAsRead`, `markAllAsRead`, `dismiss` di handler tombol
 *   6. Select & toggle settings dari slice notification-settings
 *
 * Semua handler klik dan posisi render sudah ditandai dengan komentar TODO.
 */

const TYPE_ICON = {
  info: Info,
  warning: AlertTriangle,
  success: CheckCircle2,
};

function NotificationsPage() {
  // TODO: const dispatch = useDispatch()
  // TODO: const notifications = useSelector(selectAllNotifications)
  // TODO: const unreadCount = useSelector(selectUnreadCount)
  // TODO: const status = useSelector(state => state.notifications.status)
  // TODO: const { soundEnabled, desktopEnabled } = useSelector(state => state.notificationSettings)

  // Placeholder — ganti dengan state Redux yang sebenarnya
  const notifications = [];
  const unreadCount = 0;
  const status = "idle";
  const soundEnabled = true;
  const desktopEnabled = false;

  useEffect(() => {
    // TODO: dispatch(fetchNotifications()) saat status === "idle"
  }, []);

  const handleMarkAsRead = (_id) => {
    // TODO: dispatch(markAsRead(id))
  };

  const handleMarkAllAsRead = () => {
    // TODO: dispatch(markAllAsRead())
  };

  const handleDismiss = (_id) => {
    // TODO: dispatch(dismiss(id))
  };

  const handleToggleSound = () => {
    // TODO: dispatch(toggleSound())
  };

  const handleToggleDesktop = () => {
    // TODO: dispatch(toggleDesktop())
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Redux Toolkit
        </p>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">
            Notifications
          </h1>
          {unreadCount > 0 && (
            <Badge variant="default" className="font-mono tabular-nums">
              {unreadCount} belum dibaca
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Kelola notification center Anda dengan Redux state.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Daftar notifikasi */}
        <section className="lg:col-span-2">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <div className="flex flex-col gap-1.5">
                <CardTitle className="text-base">Semua notifikasi</CardTitle>
                <CardDescription>
                  {notifications.length === 0
                    ? "Belum ada notifikasi."
                    : `Total ${notifications.length}`}
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleMarkAllAsRead}
                disabled={unreadCount === 0}
              >
                <CheckCheck />
                <span className="hidden sm:inline">Tandai semua</span>
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              {status === "loading" && (
                <div className="flex items-center justify-center py-12">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Bell className="size-4 animate-pulse" />
                    Memuat notifikasi...
                  </div>
                </div>
              )}
              {status === "succeeded" && notifications.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-2 py-12 text-muted-foreground">
                  <BellOff className="size-8" />
                  <p className="text-sm">Bersih. Tidak ada yang baru.</p>
                </div>
              )}
              {notifications.length > 0 && (
                <ul className="divide-y divide-border">
                  {notifications.map((notif) => {
                    const Icon = TYPE_ICON[notif.type] || Info;
                    return (
                      <li
                        key={notif.id}
                        className="flex items-start gap-3 px-5 py-4"
                      >
                        <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-muted-foreground">
                          <Icon className="size-4" />
                        </div>
                        <div className="flex flex-1 flex-col gap-0.5">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium leading-snug">
                              {notif.title}
                            </p>
                            {!notif.read && (
                              <span className="size-2 rounded-full bg-foreground" />
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {notif.message}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1">
                          {!notif.read && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleMarkAsRead(notif.id)}
                              aria-label="Tandai sudah dibaca"
                            >
                              <Check className="size-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDismiss(notif.id)}
                            aria-label="Hapus"
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Settings Panel */}
        <aside>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Settings</CardTitle>
              <CardDescription>
                Preference ini di-persist antar sesi.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <Label
                  htmlFor="sound-toggle"
                  className="flex items-center gap-2 font-normal"
                >
                  {soundEnabled ? (
                    <Volume2 className="size-4 text-muted-foreground" />
                  ) : (
                    <VolumeX className="size-4 text-muted-foreground" />
                  )}
                  Suara notifikasi
                </Label>
                <Switch
                  id="sound-toggle"
                  checked={soundEnabled}
                  onCheckedChange={handleToggleSound}
                />
              </div>
              <Separator />
              <div className="flex items-center justify-between gap-3">
                <Label
                  htmlFor="desktop-toggle"
                  className="flex items-center gap-2 font-normal"
                >
                  <Monitor className="size-4 text-muted-foreground" />
                  Desktop notifications
                </Label>
                <Switch
                  id="desktop-toggle"
                  checked={desktopEnabled}
                  onCheckedChange={handleToggleDesktop}
                />
              </div>
              <Separator />
              <p className="text-xs text-muted-foreground">
                Settings disimpan via{" "}
                <code className="font-mono">redux-persist</code>. Refresh untuk
                memastikan tetap ada.
              </p>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default NotificationsPage;
