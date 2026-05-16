import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import LoginForm from "@/components/login-form";

function LoginPage() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-tight">
          <span
            aria-hidden
            className="inline-block size-2 rounded-full bg-foreground"
          />
          Koda Bootcamp
        </div>
        <p className="text-xs text-muted-foreground">Phase 2 Assessment</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Selamat datang kembali</CardTitle>
          <CardDescription>
            Masuk dengan akun operasional Anda untuk melanjutkan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>

      <p className="text-center text-xs text-muted-foreground">
        Kredensial demo:{" "}
        <code className="font-mono text-foreground">john@example.com</code>
        {" / "}
        <code className="font-mono text-foreground">password123</code>
      </p>
    </div>
  );
}

export default LoginPage;
