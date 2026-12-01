"use client";

import { useEffect } from "react";

export function AdminTheme({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("admin-theme");
    return () => root.classList.remove("admin-theme");
  }, []);

  return <div className="admin-theme-root min-h-full">{children}</div>;
}
