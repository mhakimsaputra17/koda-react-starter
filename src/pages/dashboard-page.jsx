import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Package,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/auth-context";

const STATS = [
  {
    label: "Tiket terbuka",
    value: "24",
    delta: "-12%",
    trend: "down",
    helper: "vs. minggu lalu",
  },
  {
    label: "Avg. response time",
    value: "1j 42m",
    delta: "-18%",
    trend: "down",
    helper: "vs. minggu lalu",
  },
  {
    label: "Pengiriman hari ini",
    value: "147",
    delta: "+6.4%",
    trend: "up",
    helper: "vs. kemarin",
  },
  {
    label: "On-time rate",
    value: "98.2%",
    delta: "+0.4%",
    trend: "up",
    helper: "rolling 7 hari",
  },
];

const ACTIVITY = [
  {
    id: "a1",
    title: "Pengiriman SHP-1042 ditandai sampai",
    actor: "warehouse · jakarta",
    time: "2 menit lalu",
    icon: CheckCircle2,
  },
  {
    id: "a2",
    title: "Cycle count inventaris selesai untuk Bay 3",
    actor: "ops · surabaya",
    time: "21 menit lalu",
    icon: Package,
  },
  {
    id: "a3",
    title: "Carrier hand-off terlambat 18 menit",
    actor: "carrier · jne",
    time: "1 jam lalu",
    icon: Clock,
  },
];

function DashboardPage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-col gap-1">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Ringkasan
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">
          {isAuthenticated && user?.name
            ? `Selamat datang, ${user.name.split(" ")[0]}.`
            : "Operations dashboard"}
        </h1>
        <p className="text-sm text-muted-foreground">
          Lihat status layanan dan beban operasional hari ini.
        </p>
      </header>

      <section
        aria-label="Metrik utama"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="pb-2">
              <CardDescription className="text-xs uppercase tracking-wider">
                {stat.label}
              </CardDescription>
              <div className="flex items-baseline justify-between gap-2">
                <CardTitle className="font-mono text-2xl tabular-nums">
                  {stat.value}
                </CardTitle>
                <Badge
                  variant="muted"
                  className="gap-1 font-mono"
                  aria-label={`${stat.delta} ${stat.helper}`}
                >
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="size-3" />
                  ) : (
                    <ArrowDownRight className="size-3" />
                  )}
                  {stat.delta}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground">{stat.helper}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section aria-label="Aktivitas terbaru" className="flex flex-col gap-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold tracking-tight">
              Aktivitas terbaru
            </h2>
            <p className="text-xs text-muted-foreground">
              Event terakhir di seluruh jaringan operasional.
            </p>
          </div>
          <Badge variant="outline" className="font-mono text-[10px]">
            live
          </Badge>
        </div>

        <Card>
          <CardContent className="p-0">
            <ul className="divide-y divide-border">
              {ACTIVITY.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 px-5 py-4"
                  >
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-border bg-muted/40 text-muted-foreground">
                      <Icon className="size-4" />
                    </div>
                    <div className="flex flex-1 flex-col gap-0.5">
                      <p className="text-sm leading-snug">{item.title}</p>
                      <p className="font-mono text-xs uppercase tracking-wide text-muted-foreground">
                        {item.actor}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {item.time}
                    </span>
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <footer className="flex flex-col gap-1 text-xs text-muted-foreground">
        <p>
          Boilerplate Phase 2. Selesaikan auth dan theme context supaya
          dashboard ini benar-benar hidup.
        </p>
      </footer>
    </div>
  );
}

export default DashboardPage;
