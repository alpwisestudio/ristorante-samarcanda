"use client";

import { useEffect, useState } from "react";
import { slotsFor } from "./content";
import { useLang } from "./lang";

const fmt = (min: number) => `${Math.floor(min / 60)}${min % 60 ? `:${String(min % 60).padStart(2, "0")}` : ""}`;

// Ora e giorno di Roma, qualunque sia il fuso del telefono (i viaggiatori arrivano da fuori)
export function nowInRome() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

function status(lang: "it" | "en") {
  const { day, min } = nowInRome();
  const slots = slotsFor(day);
  const open = slots.find((s) => min >= s.from && min < s.to);
  if (open) return { open: true, text: lang === "it" ? `Aperto ora, fino alle ${fmt(open.to)}` : `Open now, until ${fmt(open.to)}` };
  const next = slots.find((s) => min < s.from);
  if (next) return { open: false, text: lang === "it" ? `Apre oggi alle ${fmt(next.from)}` : `Opens today at ${fmt(next.from)}` };
  const tomorrow = slotsFor((day + 1) % 7)[0];
  return { open: false, text: lang === "it" ? `Apre domani alle ${fmt(tomorrow.from)}` : `Opens tomorrow at ${fmt(tomorrow.from)}` };
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const lang = useLang();
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(status(lang));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [lang]);
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <i aria-hidden className={`pallino size-2 rounded-full ${s ? (s.open ? "bg-[#8FD694]" : "bg-zafferano") : "bg-oro"}`} />
      {s ? s.text : "Lun–Ven 12–14 · 19–23, Sab–Dom 19–23"}
    </span>
  );
}
