"use client";

import { useMemo, useState } from "react";
import { menu, type Dish } from "./menu-data";
import { T, useLang } from "./lang";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function Row({ d, i }: { d: Dish; i: number }) {
  return (
    <li className="riga-in break-inside-avoid grid grid-cols-[1fr_auto] gap-x-4 border-b border-legno/12 py-3.5" style={{ ["--i" as string]: i }}>
      <div>
        <p className="font-semibold leading-snug">
          {d.name}
          {d.veg && <span title="Vegetariano / Vegetarian" className="ml-1.5 inline-block rounded-full bg-[#5f7f3a]/15 px-1.5 text-[12px] font-semibold text-[#4d6a2c]">veg</span>}
        </p>
        {d.desc && <p className="mt-0.5 text-[15px] leading-snug text-[#6b5240]">{d.desc}</p>}
      </div>
      <p className="display whitespace-nowrap text-[20px] text-peperoncino">{d.price ? `${d.price} €` : "—"}</p>
    </li>
  );
}

export function Menu() {
  const lang = useLang();
  const [tab, setTab] = useState(menu[0].id);
  const [q, setQ] = useState("");
  const [veg, setVeg] = useState(false);

  const query = norm(q.trim());
  const results = useMemo(() => {
    if (!query && !veg) return null;
    return menu
      .flatMap((g) => g.sections.flatMap((s) => s.items.map((d) => ({ d, g: lang === "it" ? g.it : g.en }))))
      .filter(({ d }) => (!veg || d.veg) && (!query || norm(`${d.name} ${d.desc}`).includes(query)));
  }, [query, veg, lang]);

  const group = menu.find((g) => g.id === tab)!;

  return (
    <div className="mt-10">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <span className="sr-only"><T it="Cerca nel menù" en="Search the menu" /></span>
          <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#9a7d5d]" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} type="search" placeholder={lang === "it" ? "Cerca: tartufo, bufala, spritz…" : "Search: truffle, burrata, spritz…"} className="w-full rounded-full border-[1.5px] border-[#d9cdb8] bg-white py-3 pl-12 pr-4 text-[16px] outline-none focus:border-legno" />
        </label>
        <button type="button" onClick={() => setVeg(!veg)} aria-pressed={veg} className={`chip self-start !px-4 !py-3 md:self-auto ${veg ? "chip-on" : ""}`}>
          <T it="Solo vegetariani" en="Vegetarian only" />
        </button>
      </div>

      {results ? (
        <div className="mt-6">
          <p className="text-sm text-[#7a5a3c]">
            {results.length === 0 ? (
              <T it="Nessun piatto trovato. Prova con un ingrediente diverso." en="Nothing found. Try another ingredient." />
            ) : (
              <T it={`${results.length} risultati`} en={`${results.length} results`} />
            )}
          </p>
          <ul className="mt-2 md:columns-2 md:gap-14">
            {results.slice(0, 60).map(({ d, g }, i) => (
              <Row key={`${g}-${d.name}-${i}`} d={{ ...d, desc: [g, d.desc].filter(Boolean).join(" · ") }} i={i} />
            ))}
          </ul>
        </div>
      ) : (
        <>
          <div role="tablist" aria-label="Sezioni del menù" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
            {menu.map((g) => (
              <button key={g.id} role="tab" type="button" aria-selected={tab === g.id} onClick={() => setTab(g.id)} className={`chip shrink-0 !px-4 ${tab === g.id ? "chip-zafferano" : ""}`}>
                {lang === "it" ? g.it : g.en}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="mt-4" key={tab}>
            {group.id === "pizzeria" && (
              <p className="mb-2 rounded-xl bg-zafferano/20 px-4 py-3 text-[15px]"><T it="Tutte le pizze anche con impasto integrale, 1 € in più." en="Every pizza also comes with wholemeal dough, €1 extra." /></p>
            )}
            {group.sections.map((s, si) => (
              <section key={si} className="mt-4">
                {s.title && group.sections.length > 1 && <h3 className="display mb-1 mt-6 text-[24px]">{s.title}</h3>}
                <ul className="md:columns-2 md:gap-14">
                  {s.items.map((d, i) => (
                    <Row key={i} d={d} i={i} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </>
      )}
      <p className="mt-8 text-sm text-[#7a5a3c]">
        <T it="Coperto e servizio 2 €. In cucina si lavorano prodotti con glutine: chiedi pure per gli allergeni." en="Cover and service €2. Gluten is used in our kitchen: ask us about allergens." />
      </p>
    </div>
  );
}
