"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { CONFIG } from "@/lib/web/config";

/* Нэвтрэх / Миний бүртгэл */
export interface User {
  name: string;
  email: string;
  phone: string;
}
export interface Registration {
  title: string;
  when: string;
}
export type AuthAction = "login" | "signup" | "forgot";

/* ---- tiny user store: memory + localStorage ("Намайг сана") ---- */
const KEY = "prime_user";
const SERVER = "__server__"; // snapshot used during SSR / before hydration
let cache: string | null | undefined; // undefined = not read yet
const listeners = new Set<() => void>();

const userStore = {
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  get(): string | null {
    if (cache === undefined) {
      try { cache = localStorage.getItem(KEY); } catch { cache = null; }
    }
    return cache;
  },
  set(u: User | null, remember: boolean) {
    cache = u ? JSON.stringify(u) : null;
    try {
      if (u && remember) localStorage.setItem(KEY, cache!);
      else localStorage.removeItem(KEY);
    } catch {}
    listeners.forEach((l) => l());
  },
};

interface AuthCtx {
  /** false during server render / before the browser store has been read */
  ready: boolean;
  user: User | null;
  regs: Registration[];
  call: (action: AuthAction, data: Record<string, string>) => Promise<Partial<User> & { ok?: boolean }>;
  setUser: (u: User | null, remember: boolean) => void;
  addReg: (title: string) => void;
}

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const snap = useSyncExternalStore(userStore.subscribe, userStore.get, () => SERVER);
  const ready = snap !== SERVER;
  const user = useMemo<User | null>(() => {
    if (!ready || !snap) return null;
    try { return JSON.parse(snap); } catch { return null; }
  }, [snap, ready]);
  const [regs, setRegs] = useState<Registration[]>([]);

  const setUser = useCallback((u: User | null, remember: boolean) => userStore.set(u, remember), []);

  const call = useCallback(
    async (action: AuthAction, data: Record<string, string>) => {
      if (CONFIG.AUTH_ENDPOINT) {
        const r = await fetch(CONFIG.AUTH_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, ...data }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok || j.ok === false) throw new Error(j.error || "Нэвтрэх үед алдаа гарлаа. Дахин оролдоно уу.");
        return j;
      }
      // Demo mode: no API configured yet.
      await new Promise((r) => setTimeout(r, 700));
      if (action === "login") {
        const id = data.id.trim();
        const email = id.includes("@") ? id : "";
        const phone = email ? "" : id.replace(/\s/g, "");
        return { ok: true, name: user?.name || "", email, phone };
      }
      return { ok: true, ...data };
    },
    [user],
  );

  const addReg = useCallback((title: string) => {
    setRegs((r) => [{ title, when: new Date().toLocaleDateString("mn-MN") }, ...r]);
  }, []);

  const value = useMemo(() => ({ ready, user, regs, call, setUser, addReg }), [ready, user, regs, call, setUser, addReg]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used inside <AuthProvider>");
  return c;
}
