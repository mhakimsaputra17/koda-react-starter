import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-4 py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="text-2xl font-semibold tracking-tight">
        Halaman tidak ditemukan.
      </h1>
      <p className="max-w-prose text-sm text-muted-foreground">
        Rute yang Anda coba tidak tersedia. Mungkin sudah dipindah, di-rename,
        atau memang belum pernah ada.
      </p>
      <Button asChild variant="outline" className="mt-2">
        <Link to="/dashboard">Kembali ke dashboard</Link>
      </Button>
    </div>
  );
}

export default NotFoundPage;
