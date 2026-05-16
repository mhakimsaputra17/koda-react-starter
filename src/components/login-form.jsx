import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/auth-context";

/**
 * ──────────────────────────────────────────────────────────────────────────
 * UI sudah lengkap. Peserta tinggal wiring `handleSubmit`:
 *
 *   1. Panggil `login(email, password, { rememberMe })` dari useAuth().
 *   2. Tampilkan validation error via `setErrorMessage`.
 *   3. Navigate ke `/dashboard` saat sukses.
 *
 * Sisanya (state, layout, accessibility) sudah siap.
 */
function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("john@example.com");
  const [password, setPassword] = useState("password123");
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // TODO: panggil auth context di sini, lalu navigate saat sukses.
      await login(email, password, { rememberMe });
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Terjadi kesalahan."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="••••••••"
        />
      </div>

      <label
        htmlFor="remember-me"
        className="flex select-none items-center gap-2 text-sm text-muted-foreground"
      >
        <Checkbox
          id="remember-me"
          checked={rememberMe}
          onCheckedChange={(value) => setRememberMe(value === true)}
        />
        Ingat saya di perangkat ini
      </label>

      {errorMessage ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {errorMessage}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="mt-1 w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            Memproses
          </>
        ) : (
          <>
            Masuk
            <ArrowRight />
          </>
        )}
      </Button>
    </form>
  );
}

export default LoginForm;
