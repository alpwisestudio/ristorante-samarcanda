# Samarcanda · sito (mock)

Anteprima del sito per Samarcanda restaurant + lounge bar, Case Nuove (Somma Lombardo). È il concept A "Sotto i tendaggi" (`../03-design/template/a-tendaggi.html`).
Next.js 16 + Tailwind 4. Online: https://ristorante-samarcanda.vercel.app (repo alpwisestudio/ristorante-samarcanda, solo questa cartella via `git subtree split`).
Sul telefono la foto della sala occupa il primo schermo e il form ha una sezione sua sotto; piatti, sala e recensioni sono caroselli. `noindex`, con "Anteprima di Alpwise Studio" nel footer.

```bash
npm run dev -- --port 3119
```

## Dove stanno le cose
- `app/content.ts`: dati del locale, orari, piatti in evidenza, recensioni (con nome e fonte).
- `app/menu-data.ts`: il menù completo, 321 voci. È generato da `../01-ricerca/menu-grezzo.txt`, copiato da menu.edpgest.it il 27/11/2026. I testi sono i loro: ho sistemato solo le maiuscole e tolto i numeri degli allergeni.
- `app/menu.tsx`: le schede del menù, la ricerca per ingrediente e il filtro "solo vegetariani".
- `app/book-form.tsx`: il modulo di prenotazione **finto**, in quattro passi numerati: giorno (14 giorni da scorrere), persone (da 1 a 8, oltre si chiama), orario diviso tra pranzo e cena, e infine nome, telefono e note. Il tasto riassume la scelta. Non invia niente e mostra un messaggio di anteprima. Nel sito vero va `<div data-alpwise-book="samarcanda">` con `embed.js` di alpwise-book.
- `app/lang.tsx`: interruttore IT/EN. Senza una scelta salvata, segue la lingua del telefono. Il menù e le recensioni restano in italiano, mentre sezioni, form, orari e note sono tradotti.
- `public/img/`: foto vere. I piatti e il logo vengono da Instagram @samarcanda_lounge. Sala, BOB, spine, cortile e tagliere vengono dalle foto dei clienti su Google Maps.

## Animazioni
Un solo momento all'apertura: la sala si avvicina piano e titolo e form salgono. Allo scroll le sezioni compaiono e i festoni (i teli del soffitto) si aprono. Il pallino aperto/chiuso pulsa. Tutto si spegne con "riduci movimento".

## Da confermare con il locale
- Il logo in alta risoluzione: quello di Instagram è 150 px.
- I prezzi della fiorentina (a peso) e le specialità del mese, che cambiano ogni mese.
- Se il menù di edpgest si può collegare in automatico.
- Il permesso di usare le foto dei clienti di Google, oppure foto nuove della sala.
