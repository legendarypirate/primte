"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Crosshair } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MPassword } from "@/components/custom/fields";
import { AdminTheme } from "@/components/admin-theme";
import { api } from "@/lib/api";
import { saveSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@prime.mn");
  const [password, setPassword] = useState("PrimeAdmin0328");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await api<{ token: string; admin: { name: string; permissions?: string[]; role?: { name: string } | null } }>(
        "/api/auth/admin/login",
        {
          method: "POST",
          body: JSON.stringify({ email, password }),
        }
      );
      saveSession(data.admin, data.token);
      router.replace("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Нэвтрэх амжилтгүй");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AdminTheme>
      <div className="flex min-h-screen items-center justify-center bg-background p-6">
        <form
          onSubmit={submit}
          className="w-full max-w-md space-y-5 rounded-xl bg-card p-8 shadow-sm ring-1 ring-foreground/10"
        >
          <div>
            <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Crosshair className="size-5" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">PRIME Admin</h1>
            <p className="mt-1 text-sm text-muted-foreground">Админ нэвтрэх</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Имэйл</Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Нууц үг</Label>
            <MPassword id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <Button type="submit" className="w-full" disabled={loading} size="lg">
            {loading ? "Нэвтэрч байна..." : "Нэвтрэх"}
          </Button>
        </form>
      </div>
    </AdminTheme>
  );
}
