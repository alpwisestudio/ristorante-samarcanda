"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { lunch, shop, slotsFor } from "./content";
import { T, useLang } from "./lang";
import { nowInRome } from "./open-status";

// Anteprima del modulo BOOK: si sceglie tutto, ma non invia niente.
// Nel sito vero qui va <div data-alpwise-book="samarcanda"> con public/embed.js di alpwise-book.
// Quattro passi in ordine: giorno, persone, orario, i tuoi dati. Tasti grandi da almeno 44 px.

const pad = (n: number) => String(n).padStart(2, "0");
const label = (m: number) => `${Math.floor(m / 60)}:${pad(m % 60)}`;
const MAX = 8;

function times(day: number, today: boolean, nowMin: number) {
  return slotsFor(day).map((s) => {
    const list: number[] = [];
    for (let m = s.from; m <= s.to - 60; m += 30) if (!today || m > nowMin + 30) list.push(m);
    return { lunch: s.from === lunch.from, list };
  });
}

function Step({ n, title, children }: { n: number; title: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 border-t border-[#e6dccb] pt-4 first:border-0 first:pt-0">
      <legend className="float-left mb-3 flex w-full items-center gap-2.5 text-[15px] font-semibold">
        <span aria-hidden className="grid size-6 place-items-center rounded-full bg-legno text-[12px] font-bold text-telo">{n}</span>
        {title}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

export function BookForm() {
  const lang = useLang();
  const [base, setBase] = useState<{ date: Date; day: number; min: number } | null>(null);
  const [dayIdx, setDayIdx] = useState(0);
  const [people, setPeople] = useState(2);
  const [time, setTime] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // dopo l'invio (o la modifica) il riquadro cambia altezza: lo riportiamo in vista
  useEffect(() => {
    const el = box.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start", behavior: "smooth" });
  }, [sent]);

  useEffect(() => {
    // dopo il primo disegno: la data dipende dal telefono, non dal server
    const id = setTimeout(() => {
      const { day, min } = nowInRome();
      setBase({ date: new Date(), day, min });
    });
    return () => clearTimeout(id);
  }, []);

  const days = useMemo(() => {
    if (!base) return [];
    const loc = lang === "it" ? "it-IT" : "en-GB";
    return Array.from({ length: 14 }, (_, i) => {
      const d = new Date(base.date.getTime() + i * 864e5);
      const wd = (base.day + i) % 7;
      const groups = times(wd, i === 0, base.min);
      const top = i === 0 ? (lang === "it" ? "Oggi" : "Today") : i === 1 ? (lang === "it" ? "Domani" : "Tmrw") : d.toLocaleDateString(loc, { weekday: "short", timeZone: "Europe/Rome" }).replace(".", "");
      const long = d.toLocaleDateString(loc, { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Rome" });
      return { i, top, num: d.toLocaleDateString("it-IT", { day: "numeric", timeZone: "Europe/Rome" }), long, groups, full: groups.every((g) => g.list.length === 0) };
    });
  }, [base, lang]);

  // se oggi è già finito, parte da domani
  const sel = days[dayIdx]?.full ? Math.max(0, days.findIndex((d) => !d.full)) : dayIdx;
  const day = days[sel];
  const chosen = time !== null && day?.groups.some((g) => g.list.includes(time)) ? time : null;
  const big = people > MAX;
  const ready = chosen !== null && !big;
  const when = day ? (sel < 2 ? (sel === 0 ? (lang === "it" ? "oggi" : "today") : lang === "it" ? "domani" : "tomorrow") : day.long) : "";
  const who = lang === "it" ? `${people} ${people === 1 ? "persona" : "persone"}` : `${people} ${people === 1 ? "guest" : "guests"}`;

  if (sent && day && chosen !== null) {
    return (
      <div ref={box} className="book-card scroll-mt-4" role="status">
        <span aria-hidden className="grid size-11 place-items-center rounded-full bg-[#5f7f3a] text-white">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
        </span>
        <p className="display mt-4 text-[28px] leading-tight"><T it="Tutto pronto (in anteprima)" en="All set (preview)" /></p>
        <p className="mt-2 text-[17px] font-semibold">{lang === "it" ? `${who}, ${when} alle ${label(chosen)}` : `${who}, ${when} at ${label(chosen)}`}</p>
        <p className="mt-3 text-[15px] text-legno/75">
          <T
            it={<>Questa è un&apos;anteprima del sito: la prenotazione non è stata inviata. Nel sito vero arriva subito al Samarcanda e ricevi la conferma. Per ora chiama lo <a className="font-semibold underline" href={shop.phoneHref}>{shop.phone}</a>.</>}
            en={<>This is a preview: nothing was sent. On the real site your booking goes straight to Samarcanda and you get a confirmation. For now, please call <a className="font-semibold underline" href={shop.phoneHref}>+39 {shop.phone}</a>.</>}
          />
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn btn-linea mt-5 w-full py-3.5"><T it="Modifica la prenotazione" en="Change booking" /></button>
      </div>
    );
  }

  const shownGroups = day ? day.groups.filter((g) => g.list.length) : [];

  return (
    <div ref={box} className="scroll-mt-4">
    <form className="book-card" onSubmit={(e) => { e.preventDefault(); if (ready) setSent(true); }}>
      <div className="mb-5 flex items-end justify-between gap-3">
        <h2 className="display text-[30px] leading-none md:text-[32px]"><T it="Prenota un tavolo" en="Book a table" /></h2>
        <a href={shop.phoneHref} className="shrink-0 pb-0.5 text-sm font-semibold text-[#7a5a3c] underline underline-offset-2"><T it="o chiama" en="or call" /></a>
      </div>

      <div className="grid gap-4">
        <Step n={1} title={<T it="Giorno" en="Day" />}>
          <div className="giorni -mx-5 flex snap-x gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 md:-mx-[26px] md:scroll-px-[26px] md:px-[26px]">
            {days.length === 0 && Array.from({ length: 6 }, (_, i) => <span key={i} className="h-[58px] w-[60px] shrink-0 rounded-xl bg-[#ece3d3]" />)}
            {days.map((d) => (
              <button key={d.i} type="button" disabled={d.full} onClick={() => { setDayIdx(d.i); setTime(null); }} aria-pressed={sel === d.i} aria-label={d.long}
                className={`opt h-[58px] w-[60px] shrink-0 snap-start flex-col gap-1 ${sel === d.i ? "opt-on" : ""}`}>
                <span className="text-[12px] font-medium capitalize leading-none opacity-75">{d.top}</span>
                <span className="text-[18px] leading-none">{d.num}</span>
              </button>
            ))}
          </div>
          {day && <p className="mt-2 text-[13px] text-[#7a5a3c] first-letter:uppercase">{day.long}</p>}
        </Step>

        <Step n={2} title={<T it="Persone" en="Guests" />}>
          <div className="grid grid-cols-5 gap-2">
            {Array.from({ length: MAX + 1 }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" onClick={() => setPeople(n)} aria-pressed={people === n} aria-label={n > MAX ? (lang === "it" ? `Più di ${MAX} persone` : `More than ${MAX} guests`) : undefined} className={`opt h-11 text-[16px] ${people === n ? "opt-on" : ""}`}>
                {n > MAX ? `${MAX}+` : n}
              </button>
            ))}
          </div>
          {big && (
            <p className="mt-3 rounded-xl bg-zafferano/25 p-3 text-[15px]">
              <T it={<>Per gruppi di più di {MAX} persone chiamaci allo <a className="font-semibold underline" href={shop.phoneHref}>{shop.phone}</a>: prepariamo il tavolo insieme.</>} en={<>For groups over {MAX}, please call <a className="font-semibold underline" href={shop.phoneHref}>+39 {shop.phone}</a> and we&apos;ll set up your table.</>} />
            </p>
          )}
        </Step>

        {!big && (
          <Step n={3} title={<T it="Orario" en="Time" />}>
            {!day ? (
              <div className="grid grid-cols-4 gap-2">{Array.from({ length: 4 }, (_, i) => <span key={i} className="h-11 rounded-xl bg-[#ece3d3]" />)}</div>
            ) : day.full ? (
              <p className="text-[15px] text-[#7a5a3c]"><T it="Per oggi non ci sono più orari: scegli un altro giorno." en="No more times today: pick another day." /></p>
            ) : (
              <div className="grid gap-3">
                {shownGroups.map((g) => (
                  <div key={String(g.lunch)}>
                    {shownGroups.length > 1 && <p className="mb-1.5 text-[13px] font-semibold text-[#7a5a3c]">{g.lunch ? <T it="Pranzo" en="Lunch" /> : <T it="Cena" en="Dinner" />}</p>}
                    <div className="grid grid-cols-4 gap-2">
                      {g.list.map((m) => (
                        <button key={m} type="button" onClick={() => setTime(m)} aria-pressed={chosen === m} className={`opt h-11 text-[16px] ${chosen === m ? "opt-on" : ""}`}>{label(m)}</button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Step>
        )}

        {ready && (
          <Step n={4} title={<T it="I tuoi dati" en="Your details" />}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-[#7a5a3c]"><T it="Nome" en="Name" /></span>
                <input required name="nome" autoComplete="name" className="field" />
              </label>
              <label className="block">
                <span className="mb-1 block text-[13px] font-semibold text-[#7a5a3c]"><T it="Telefono" en="Phone" /></span>
                <input required name="tel" type="tel" inputMode="tel" autoComplete="tel" className="field" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-1 block text-[13px] font-semibold text-[#7a5a3c]"><T it="Note (facoltative)" en="Notes (optional)" /></span>
                <input name="note" placeholder={lang === "it" ? "Allergie, seggiolone, tavolo fuori…" : "Allergies, high chair, outside table…"} className="field" />
              </label>
            </div>
          </Step>
        )}
      </div>

      <div className="mt-5 border-t border-[#e6dccb] pt-4">
        <button type="submit" disabled={!ready} className="btn btn-peperoncino w-full flex-col gap-0 py-3.5 text-[17px] disabled:cursor-not-allowed disabled:bg-[#e8d9c4] disabled:text-[#9a7d5d]">
          {ready ? (
            <>
              <span><T it="Prenota" en="Book" /></span>
              <span className="text-[14px] font-medium opacity-90">{who} · {when} · {label(chosen!)}</span>
            </>
          ) : big ? (
            <T it="Per i gruppi chiamaci" en="Groups: please call" />
          ) : (
            <T it="Scegli un orario" en="Pick a time" />
          )}
        </button>
      </div>
    </form>
    </div>
  );
}
