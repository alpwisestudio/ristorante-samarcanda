"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// Italiano o inglese: metà dei clienti dorme negli hotel di Malpensa.
// La scelta resta salvata nel telefono. Senza JS si vede l'italiano.
type Lang = "it" | "en";
const Ctx = createContext<{ lang: Lang; set: (l: Lang) => void }>({ lang: "it", set: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("it");
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "it") setLang(saved);
      else if (!navigator.language.toLowerCase().startsWith("it")) setLang("en");
    });
    return () => cancelAnimationFrame(id);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const set = (l: Lang) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };
  return <Ctx.Provider value={{ lang, set }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx).lang;

export function T({ it, en }: { it: ReactNode; en: ReactNode }) {
  return <>{useLang() === "en" ? en : it}</>;
}

export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, set } = useContext(Ctx);
  return (
    <div role="group" aria-label="Lingua / Language" className={`flex overflow-hidden rounded-full border border-telo/50 text-[13px] font-semibold ${className}`}>
      {(["it", "en"] as const).map((l) => (
        <button key={l} type="button" onClick={() => set(l)} aria-pressed={lang === l} className={`px-3 py-2 uppercase transition-colors ${lang === l ? "bg-telo text-legno" : "hover:bg-telo/10"}`}>
          {l}
        </button>
      ))}
    </div>
  );
}
