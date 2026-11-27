"use client";

import { useEffect, useMemo, useState } from "react";
import { shop, slotsFor } from "./content";
import { T, useLang } from "./lang";
import { nowInRome } from "./open-status";

// Anteprima del modulo BOOK: si sceglie tutto, ma non invia niente.
// Nel sito vero qui va <div data-alpwise-book="samarcanda"> con public/embed.js di alpwise-book.

const pad = (n: number) => String(n).padStart(2, "0");
const label = (m: number) => `${Math.floor(m / 60)}:${pad(m % 60)}`;

function times(day: number, today: boolean, nowMin: number) {
  const out: number[] = [];
  for (const s of slotsFor(day)) for (let m = s.from; m <= s.to - 60; m += 30) if (!today || m > nowMin + 30) out.push(m);
  return out;
}

export function BookForm() {
  const lang = useLang();
  const [base, setBase] = useState<{ date: Date; day: number; min: number } | null>(null);
  const [dayIdx, setDayIdx] = useState(0);
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    // dopo il primo disegno: la data dipende dal telefono, non dal server
    const id = requestAnimationFrame(() => {
      const { day, min } = nowInRome();
      setBase({ date: new Date(), day, min });
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const days = useMemo(() => {
    if (!base) return [];
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base.date.getTime() + i * 864e5);
      const wd = (base.day + i) % 7;
      const t = times(wd, i === 0, base.min);
      const name = i === 0 ? (lang === "it" ? "Oggi" : "Today") : i === 1 ? (lang === "it" ? "Domani" : "Tomorrow") : d.toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { weekday: "short", timeZone: "Europe/Rome" });
      return { i, name, num: d.toLocaleDateString("it-IT", { day: "numeric", timeZone: "Europe/Rome" }), times: t };
    });
  }, [base, lang]);

  const avail = days[dayIdx]?.times ?? [];
  const chosen = time !== null && avail.includes(time) ? time : null;
  const big = people > 8;

  if (sent) {
    return (
      <div className="book-card" role="status">
        <p className="display text-[28px] leading-tight"><T it="Questa è un'anteprima" en="This is a preview" /></p>
        <p className="mt-3 text-[15px] text-legno/80">
          <T
            it={<>Nel sito vero la prenotazione arriva subito al Samarcanda e ricevi la conferma. Per ora chiama lo <a className="font-semibold underline" href={shop.phoneHref}>{shop.phone}</a>.</>}
            en={<>On the real site your booking goes straight to Samarcanda and you get a confirmation. For now, please call <a className="font-semibold underline" href={shop.phoneHref}>+39 {shop.phone}</a>.</>}
          />
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 text-sm font-semibold underline"><T it="Torna al modulo" en="Back to the form" /></button>
      </div>
    );
  }

  return (
    <form className="book-card" onSubmit={(e) => { e.preventDefault(); if (chosen !== null && !big) setSent(true); }}>
      <h2 className="display text-[28px] leading-none md:text-[32px]"><T it="Prenota un tavolo" en="Book a table" /></h2>
      <p className="mt-1.5 text-sm text-[#7a5a3c]"><T it="Scegli giorno, orario e quanti siete." en="Pick a day, a time and how many you are." /></p>

      <fieldset className="mt-4 min-w-0">
        <legend className="campo"><T it="Giorno" en="Day" /></legend>
        <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
          {days.length === 0 && <span className="chip">…</span>}
          {days.map((d) => (
            <button key={d.i} type="button" onClick={() => { setDayIdx(d.i); setTime(null); }} aria-pressed={dayIdx === d.i} className={`chip flex-col !py-1.5 ${dayIdx === d.i ? "chip-on" : ""}`}>
              <span className="text-[12px] font-medium capitalize opacity-75">{d.name}</span>
              <span>{d.num}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-3 min-w-0">
        <legend className="campo"><T it="Persone" en="Guests" /></legend>
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button key={n} type="button" onClick={() => setPeople(n)} aria-pressed={people === n} className={`chip w-10 ${people === n ? "chip-on" : ""}`}>{n === 9 ? "9+" : n}</button>
          ))}
        </div>
      </fieldset>

      {big ? (
        <p className="mt-4 rounded-xl bg-zafferano/25 p-3 text-[15px]">
          <T it={<>Per i gruppi chiamaci allo <a className="font-semibold underline" href={shop.phoneHref}>{shop.phone}</a>: prepariamo il tavolo insieme.</>} en={<>For groups, please call <a className="font-semibold underline" href={shop.phoneHref}>+39 {shop.phone}</a> and we&apos;ll set up your table.</>} />
        </p>
      ) : (
        <fieldset className="mt-3 min-w-0">
          <legend className="campo"><T it="Orario" en="Time" /></legend>
          {base && avail.length === 0 ? (
            <p className="text-[15px] text-[#7a5a3c]"><T it="Per oggi non ci sono più orari: prova domani." en="No more times today: try tomorrow." /></p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {avail.map((m) => (
                <button key={m} type="button" onClick={() => setTime(m)} aria-pressed={chosen === m} className={`chip ${chosen === m ? "chip-on" : ""}`}>{label(m)}</button>
              ))}
            </div>
          )}
        </fieldset>
      )}

      {chosen !== null && !big && (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <label className="input"><span><T it="Nome" en="Name" /></span><input required name="nome" autoComplete="name" /></label>
          <label className="input"><span><T it="Telefono" en="Phone" /></span><input required name="tel" type="tel" autoComplete="tel" /></label>
        </div>
      )}

      <button type="submit" disabled={chosen === null || big} className="btn btn-peperoncino mt-4 w-full py-4 text-[17px] disabled:cursor-not-allowed disabled:opacity-50">
        {chosen === null || big ? <T it="Prenota" en="Book" /> : lang === "it" ? `Prenota per ${people}, ${days[dayIdx].name.toLowerCase()} alle ${label(chosen)}` : `Book for ${people}, ${days[dayIdx].name.toLowerCase()} at ${label(chosen)}`}
      </button>
      <a href={shop.phoneHref} className="mt-3 block text-center text-sm text-[#7a5a3c] underline underline-offset-2">
        <T it={`Preferisci chiamare? ${shop.phone}`} en={`Rather call? +39 ${shop.phone}`} />
      </a>
    </form>
  );
}
