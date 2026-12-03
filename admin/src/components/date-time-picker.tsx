"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays } from "lucide-react";
import { DatePickerPanel } from "@/components/date-picker";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  clubDateTimeInput,
  clubDateTimeLabel,
  parseTypedClubDateTime,
  yearFromDateTime,
} from "@/lib/club-time";

export function DateTimePicker({
  value,
  onChange,
  placeholder = "2026.12.03 22:30",
  disabled,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}) {
  const display = clubDateTimeLabel(value);
  const [text, setText] = useState(display);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!focused) setText(display);
  }, [display, focused]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dateKey = clubDateTimeInput(value).slice(0, 10);
  const time = clubDateTimeInput(value).slice(11, 16) || "00:00";

  function commit(raw: string) {
    const parsed = parseTypedClubDateTime(raw, yearFromDateTime(value));
    if (parsed) {
      onChange(parsed);
      setText(clubDateTimeLabel(parsed));
      return;
    }
    if (!raw.trim()) {
      onChange("");
      setText("");
      return;
    }
    setText(display);
  }

  return (
    <>
      <div className={cn("relative", className)}>
        <Input
          type="text"
          disabled={disabled}
          value={focused ? text : display}
          placeholder={placeholder}
          onFocus={() => {
            setFocused(true);
            setText(display || text);
          }}
          onChange={(event) => {
            const next = event.target.value;
            setText(next);
            if (!next.trim()) {
              onChange("");
              return;
            }
            const parsed = parseTypedClubDateTime(next, yearFromDateTime(value));
            if (parsed) onChange(parsed);
          }}
          onBlur={() => {
            setFocused(false);
            commit(text);
          }}
          className="pr-9"
        />
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground disabled:opacity-50"
          aria-label="Огноо сонгох"
        >
          <CalendarDays className="size-4" />
        </button>
      </div>
      {mounted && open
        ? createPortal(
            <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
              <button type="button" className="absolute inset-0 bg-black/55" onClick={() => setOpen(false)} aria-label="Хаах" />
              <div className="relative z-10">
                <DatePickerPanel
                  selected={dateKey}
                  onCancel={() => setOpen(false)}
                  onSelect={(next) => {
                    onChange(`${next}T${time}`);
                    setOpen(false);
                  }}
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
