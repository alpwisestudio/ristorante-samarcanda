import Image from "next/image";
import { BookForm } from "./book-form";
import { featured, hours, ratings, reviews, shop } from "./content";
import { LangToggle, T } from "./lang";
import { Menu } from "./menu";
import { OpenStatus } from "./open-status";
import { StickyBar } from "./sticky-bar";

const d = (s: number) => ({ ["--d" as string]: `${s}s` });

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 py-3.5">
        <div className="wrap flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2.5">
            <Image src="/img/logo.jpg" alt="" width={46} height={46} className="rounded-full" priority />
            <span className="display text-[22px]">Samarcanda</span>
          </a>
          <nav className="hidden gap-7 text-[15px] font-medium md:flex">
            <a href="#menu" className="hover:text-zafferano"><T it="Menù" en="Menu" /></a>
            <a href="#sala" className="hover:text-zafferano"><T it="La sala" en="The place" /></a>
            <a href="#dove" className="hover:text-zafferano"><T it="Dove siamo" en="Find us" /></a>
          </nav>
          <LangToggle />
        </div>
      </header>

      <main id="top">
        {/* La sala con i teli sul soffitto, e il form per prenotare già qui */}
        <section className="relative flex min-h-[100svh] items-end overflow-hidden md:min-h-[860px]">
          <Image src="/img/sala-tendaggi.jpg" alt="La sala del Samarcanda con i teli bianchi sul soffitto e le colonne dorate" fill priority sizes="100vw" className="sala-foto object-cover object-[60%_30%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(42_23_13/.6)_0%,rgb(42_23_13/.42)_30%,rgb(42_23_13/.72)_58%,var(--legno)_100%)]" />
          <div className="wrap relative z-10 grid w-full gap-7 pb-10 pt-28 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] md:items-end md:gap-14 md:pb-16">
            <div>
              <h1 className="display sale text-[clamp(56px,14vw,136px)] leading-[.92] md:text-[min(7vw,112px)]" style={d(0.3)}>Samarcanda</h1>
              <p className="sale mt-4 max-w-[30ch] text-[19px] text-telo/95 md:text-[21px]" style={d(0.55)}>
                <T it="Pizza, carne e pesce sotto i teli della nostra sala. A due passi da Malpensa." en="Pizza, grill and seafood under the drapes of our dining room. Just by Malpensa." />
              </p>
              <div className="sale mt-5 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-telo/85" style={d(0.75)}>
                <span>{shop.street}, Case Nuove</span>
                <OpenStatus />
              </div>
              <div className="sale mt-7 grid grid-cols-2 gap-2.5 md:hidden" style={d(0.9)}>
                <a href="#prenota" className="btn btn-peperoncino whitespace-nowrap px-3 py-4 text-[16px]"><T it="Prenota un tavolo" en="Book a table" /></a>
                <a href="#menu" className="btn btn-linea whitespace-nowrap px-3 py-4 text-[16px]"><T it="Guarda il menù" en="See the menu" /></a>
              </div>
            </div>
            <div className="sale hidden min-w-0 md:block" style={d(0.9)}>
              <BookForm />
            </div>
          </div>
        </section>

        {/* Sul telefono il form ha una sezione tutta sua, sotto la foto */}
        <section id="prenota" className="scroll-mt-3 px-3 pb-10 md:hidden">
          <BookForm />
        </section>

        {/* Menù: alcuni piatti fotografati e poi tutto il menù, cercabile */}
        <section id="menu" className="on-telo scroll-mt-4 bg-telo pb-16 pt-20 text-legno md:pb-20 md:pt-24">
          <div className="wrap">
            <h2 data-reveal className="display text-[clamp(40px,8vw,68px)] leading-none"><T it="Dalla nostra cucina" en="From our kitchen" /></h2>
            <p data-reveal className="mt-3 max-w-[46ch] text-[#5b4330]" style={d(0.1)}>
              <T
                it={<>Antipasti, primi, carne alla griglia, quasi cinquanta pizze e un bar con cocktail e birre alla spina. <span className="text-[#8c6a46]">Impasto integrale con 1 € in più.</span></>}
                en={<>Starters, pasta, grilled meat, almost fifty pizzas and a bar with cocktails and draught beer. <span className="text-[#8c6a46]">Wholemeal dough for €1 extra.</span></>}
              />
            </p>
            <div className="scorri -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-x-14 md:gap-y-9 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
              {featured.map((f, i) => (
                <article key={f.name} data-reveal style={d((i % 3) * 0.08)} className="w-[68%] shrink-0 snap-start md:grid md:w-auto md:grid-cols-[120px_1fr] md:items-center md:gap-4">
                  <Image src={f.img} alt={f.name} width={400} height={400} className="aspect-square w-full rounded-[22px] object-cover md:rounded-full" />
                  <div className="mt-3 md:mt-0">
                    <h3 className="font-semibold leading-snug">{f.name}</h3>
                    <p className="mt-0.5 text-[15px] leading-snug text-[#6b5240]"><T it={f.note.it} en={f.note.en} /></p>
                    <p className="display mt-1.5 text-[22px] text-peperoncino">{f.price} €</p>
                  </div>
                </article>
              ))}
            </div>
            <h3 data-reveal className="display mt-16 text-[clamp(30px,5vw,44px)] leading-none"><T it="Tutto il menù" en="Full menu" /></h3>
            <Menu />
          </div>
        </section>
        <div data-reveal className="festone festone-telo" aria-hidden />

        {/* La sala, il cortile e BOB */}
        <section id="sala" className="scroll-mt-4 pb-20 pt-14 md:pt-16">
          <div className="wrap grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
            <div>
              <h2 data-reveal className="display text-[clamp(40px,8vw,68px)] leading-none"><T it="La sala" en="The place" /></h2>
              <p data-reveal className="mt-4 max-w-[46ch] text-telo/85" style={d(0.1)}>
                <T it="Pareti calde, colonne dorate, teli bianchi sul soffitto e musica chillout. D'estate si cena anche nel cortile." en="Warm walls, golden columns, white drapes on the ceiling and chillout music. In summer we also serve in the courtyard." />
              </p>
              <div data-reveal className="mt-10 grid grid-cols-[110px_1fr] items-center gap-5 border-t border-oro/40 pt-8 md:grid-cols-[130px_1fr]">
                <Image src="/img/bob.jpg" alt="BOB, il robot che porta i piatti" width={260} height={340} className="aspect-[3/4] w-full rounded-full object-cover object-[50%_35%]" />
                <div>
                  <h3 className="display text-[28px] leading-tight"><T it="Ti presentiamo BOB" en="Meet BOB" /></h3>
                  <p className="mt-2 text-[16px] text-telo/85"><T it="Il nostro robot porta i piatti dalla cucina alla sala. Poi arriva il cameriere." en="Our robot brings the dishes from the kitchen to the dining room. Then a waiter takes over." /></p>
                </div>
              </div>
            </div>
            <div className="scorri -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-[1.3fr_1fr] md:grid-rows-[270px_270px] md:gap-3.5 md:overflow-visible md:px-0 md:pb-0">
              {[
                { src: "/img/cortile.jpg", alt: "Il cortile con la tenda e le sedie gialle", it: "Il cortile", en: "The courtyard", cls: "aspect-[4/5] md:row-span-2 md:aspect-auto" },
                { src: "/img/spine.jpg", alt: "Le spine della birra intagliate nel bambù", it: "Birre alla spina", en: "Draught beer", cls: "aspect-[4/5] md:aspect-auto" },
                { src: "/img/tagliere.jpg", alt: "Tagliere di salumi e formaggi", it: "Salumi e formaggi nostrani, 12 €", en: "Local cured meats and cheeses, €12", cls: "aspect-[4/5] md:aspect-auto" },
              ].map((p, i) => (
                <figure key={p.src} data-reveal style={d(i * 0.1)} className={`relative w-[80%] shrink-0 snap-start overflow-hidden rounded-[18px] md:w-auto ${p.cls}`}>
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 900px) 40vw, 100vw" className="object-cover" />
                  <figcaption className="absolute bottom-3 left-3 rounded-lg bg-legno/80 px-3 py-1.5 text-[13px]"><T it={p.it} en={p.en} /></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Recensioni vere, con nome e fonte */}
        <section className="bg-legno-2 py-16 md:py-20">
          <div className="wrap">
            <h2 data-reveal className="display text-[clamp(40px,8vw,68px)] leading-none"><T it="Chi è passato di qui" en="What guests say" /></h2>
            <div className="scorri -mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-9 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible md:px-0">
              {reviews.map((r, i) => (
                <blockquote key={r.who} data-reveal style={d(i * 0.1)} className="w-[85%] shrink-0 snap-start rounded-[18px] bg-legno p-5 md:w-auto md:rounded-none md:border-l-[3px] md:border-zafferano md:bg-transparent md:p-0 md:pl-5">
                  <p className="display text-[20px] leading-[1.35] md:text-[21px]">&ldquo;{r.text}&rdquo;</p>
                  <footer className="mt-3 text-sm text-oro">{r.who} · {r.where}</footer>
                </blockquote>
              ))}
            </div>
            <div data-reveal className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-telo/85 md:mt-10">
              {ratings.map((r) => (
                <span key={r.score}><b className="display mr-1.5 text-[32px] font-normal text-telo">{r.score}</b><T it={r.it} en={r.en} /></span>
              ))}
            </div>
          </div>
        </section>
        <div data-reveal className="festone festone-legno2" aria-hidden />

        {/* Dove siamo */}
        <section id="dove" className="scroll-mt-4 pb-10 pt-14">
          <div className="wrap">
            <h2 data-reveal className="display text-[clamp(40px,8vw,68px)] leading-none"><T it="Dove siamo" en="Find us" /></h2>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_1fr_1.3fr]">
              <div data-reveal>
                <h3 className="mb-1.5 text-sm font-semibold text-oro"><T it="Indirizzo" en="Address" /></h3>
                <p>{shop.street}<br />{shop.city}</p>
                <p className="mt-3 text-[15px] text-oro">
                  <T it="A pochi minuti a piedi dagli hotel di Case Nuove, vicino all'aeroporto di Malpensa." en="A few minutes' walk from the Case Nuove hotels, near Malpensa airport." />
                </p>
                <a href={shop.maps} target="_blank" rel="noopener" className="btn btn-linea mt-5 py-2.5 text-[15px]"><T it="Indicazioni" en="Directions" /></a>
              </div>
              <div data-reveal style={d(0.1)}>
                <h3 className="mb-1.5 text-sm font-semibold text-oro"><T it="Orari" en="Opening hours" /></h3>
                <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1">
                  {hours.map((h) => (
                    <div key={h.time} className="contents"><dt><T it={h.it} en={h.en} /></dt><dd>{h.time}</dd></div>
                  ))}
                </dl>
                <OpenStatus className="mt-3 text-[15px] text-telo/80" />
                <h3 className="mb-1.5 mt-6 text-sm font-semibold text-oro"><T it="Telefono" en="Phone" /></h3>
                <p><a href={shop.phoneHref} className="underline underline-offset-4">{shop.phone}</a></p>
                <p className="mt-1.5"><a href={shop.instagram} target="_blank" rel="noopener" className="underline underline-offset-4">Instagram @samarcanda_lounge</a></p>
              </div>
              <div data-reveal style={d(0.2)} className="h-[260px] overflow-hidden rounded-[18px] bg-legno-2 md:h-full md:min-h-[260px]">
                <iframe title="Mappa: Samarcanda, via Gustavo Moreno 25" src={shop.mapsEmbed} loading="lazy" className="size-full border-0 [filter:sepia(.35)_saturate(.8)]" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-wrap justify-between gap-2 border-t border-oro/35 pb-28 pt-6 text-[13px] text-telo/60 md:pb-8">
        <span>{shop.fullName} · {shop.street}, {shop.city}</span>
        <span>Anteprima di Alpwise Studio</span>
      </footer>

      <StickyBar />
    </>
  );
}
