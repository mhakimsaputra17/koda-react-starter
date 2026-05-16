import { useEffect } from "react";
import { Minus, Plus, RotateCcw, Loader2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * BAGIAN 2 — OPSI B (FALLBACK): COUNTER PAGE
 * ──────────────────────────────────────────────────────────────────────────
 *
 * UI sudah jadi. Peserta wiring:
 *
 *   1. `useSelector` untuk membaca value & status counter
 *   2. `useSelector` untuk membaca entry history
 *   3. `useDispatch` untuk dispatch increment/decrement/incrementByAmount/reset
 *   4. Dispatch `fetchInitialValue` saat mount
 *   5. Dispatch `addEntry` ke history setiap kali counter berubah
 *   6. Dispatch `clearHistory` saat tombol di-klik
 *
 * Konfigurasi store:
 *   - counter slice → TIDAK persist (reset saat refresh)
 *   - history slice → PERSIST (tetap setelah refresh)
 */

function CounterPage() {
  // TODO: const dispatch = useDispatch()
  // TODO: const value = useSelector(selectCounterValue)
  // TODO: const status = useSelector(state => state.counter.status)
  // TODO: const history = useSelector(selectHistory)

  // Placeholder — ganti dengan state Redux yang sebenarnya
  const value = 0;
  const status = "idle";
  const history = [];

  useEffect(() => {
    // TODO: dispatch(fetchInitialValue()) saat mount
  }, []);

  const handleIncrement = () => {
    // TODO: dispatch(increment())
    // TODO: dispatch(addEntry({ action: "increment", delta: +1 }))
  };

  const handleDecrement = () => {
    // TODO: dispatch(decrement())
    // TODO: dispatch(addEntry({ action: "decrement", delta: -1 }))
  };

  const handleIncrementByAmount = (amount) => {
    // TODO: dispatch(incrementByAmount(amount))
    // TODO: dispatch(addEntry({ action: "incrementByAmount", delta: amount }))
    void amount;
  };

  const handleReset = () => {
    // TODO: dispatch(reset())
    // TODO: dispatch(addEntry({ action: "reset", delta: -value }))
  };

  const handleClearHistory = () => {
    // TODO: dispatch(clearHistory())
  };

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Redux Toolkit (Fallback)
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">Counter</h1>
        <p className="text-sm text-muted-foreground">
          Latihan Redux yang fokus. Counter reset saat refresh — history tidak.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Counter Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Nilai counter</CardTitle>
            <CardDescription>
              Pakai <code className="font-mono">createSlice</code> +{" "}
              <code className="font-mono">createAsyncThunk</code>
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            {status === "loading" ? (
              <div className="flex items-center gap-2 py-6 text-muted-foreground">
                <Loader2 className="size-4 animate-spin" />
                Mengambil nilai awal...
              </div>
            ) : (
              <p className="font-mono text-6xl font-bold tabular-nums tracking-tighter">
                {value}
              </p>
            )}

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={handleDecrement}
                aria-label="Decrement"
              >
                <Minus />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleIncrement}
                aria-label="Increment"
              >
                <Plus />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleReset}
                aria-label="Reset"
              >
                <RotateCcw />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="number"
                placeholder="Jumlah"
                className="w-24 text-center"
                id="amount-input"
                defaultValue={5}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleIncrementByAmount(Number(e.target.value) || 0);
                  }
                }}
              />
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  const input = document.getElementById("amount-input");
                  handleIncrementByAmount(Number(input?.value) || 0);
                }}
              >
                Tambah
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* History Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex flex-col gap-1.5">
              <CardTitle className="text-base">Riwayat aksi</CardTitle>
              <CardDescription>
                Di-persist via <code className="font-mono">redux-persist</code>.
                Refresh untuk verifikasi.
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearHistory}
              disabled={history.length === 0}
            >
              Hapus
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            {history.length === 0 ? (
              <div className="flex items-center justify-center py-12 text-sm text-muted-foreground">
                Belum ada aksi yang tercatat.
              </div>
            ) : (
              <ul className="max-h-80 divide-y divide-border overflow-y-auto">
                {[...history].reverse().map((entry, idx) => (
                  <li
                    key={entry.id ?? idx}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="muted" className="font-mono text-[10px]">
                        {entry.action}
                      </Badge>
                      <span className="font-mono text-sm tabular-nums">
                        {entry.delta > 0 ? `+${entry.delta}` : entry.delta}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {entry.timestamp
                        ? new Date(entry.timestamp).toLocaleTimeString()
                        : "—"}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Separator />

      <div className="text-xs text-muted-foreground">
        <p>
          <strong>Aturan persist:</strong> Nilai counter reset saat refresh.
          Entry history tetap. Ini menguji pemahaman konfigurasi whitelist{" "}
          <code className="font-mono">redux-persist</code>.
        </p>
      </div>
    </div>
  );
}

export default CounterPage;
