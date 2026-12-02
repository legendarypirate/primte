"use client";

import { useState } from "react";

/* Дансны дугаар хуулах */
export default function CopyButton({ value }: { value: string }) {
  const [label, setLabel] = useState("Хуулах");
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setLabel("Хуулсан");
        } catch {
          setLabel(value);
        }
        setTimeout(() => setLabel("Хуулах"), 1600);
      }}
    >
      {label}
    </button>
  );
}
