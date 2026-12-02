"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import RegisterModal from "@/components/web/RegisterModal";
import type { CourseId } from "@/lib/web/courses";

interface RegisterCtx {
  openRegister: (id: CourseId | string) => void;
}
const Ctx = createContext<RegisterCtx | null>(null);

/**
 * Holds the registration popup. Any element with data-register="<course id>"
 * (including ones rendered by server components) opens it.
 */
export function RegisterProvider({ children }: { children: React.ReactNode }) {
  const [courseId, setCourseId] = useState<string | null>(null);
  const [openKey, setOpenKey] = useState(0);

  const openRegister = useCallback((id: string) => {
    setCourseId(id);
    setOpenKey((k) => k + 1);
    window.dispatchEvent(new Event("prime:close-menu"));
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-register]") as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      openRegister(el.dataset.register || "trial");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openRegister]);

  return (
    <Ctx.Provider value={{ openRegister }}>
      {children}
      {courseId !== null && <RegisterModal key={openKey} initialCourse={courseId} onClosed={() => setCourseId(null)} />}
    </Ctx.Provider>
  );
}

export function useRegister() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useRegister must be used inside <RegisterProvider>");
  return c;
}
