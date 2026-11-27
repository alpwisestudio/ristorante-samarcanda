// Tutti i testi del sito. Fonti in ../../01-ricerca/fonti.md.
// Regola: solo testi e dati veri (menù edpgest, scheda Google, recensioni con nome e fonte).

export const shop = {
  name: "Samarcanda",
  fullName: "Samarcanda restaurant + lounge bar",
  street: "Via Gustavo Moreno 25",
  city: "Case Nuove, Somma Lombardo (VA)",
  phone: "0331 1771144",
  phoneHref: "tel:+3903311771144",
  email: "samarcandalounge@hotmail.it",
  instagram: "https://www.instagram.com/samarcanda_lounge/",
  menuEdp: "https://menu.edpgest.it/samarcanda/",
  maps: "https://www.google.com/maps/place/Samarcanda+restaurant%2Blounge+bar/@45.6377411,8.7101917,17z",
  mapsEmbed: "https://www.google.com/maps?q=Samarcanda+restaurant+lounge+bar,+Via+Gustavo+Moreno+25,+Somma+Lombardo&output=embed",
};

// Orari da Google. Giorni: 0 = domenica.
// Lun–Ven 12–14 e 19–23, Sab–Dom 19–23.
export const lunch = { from: 12 * 60, to: 14 * 60 };
export const dinner = { from: 19 * 60, to: 23 * 60 };
export const slotsFor = (day: number) => (day === 0 || day === 6 ? [dinner] : [lunch, dinner]);

export const hours = [
  { it: "Lunedì – venerdì", en: "Monday – Friday", time: "12–14 · 19–23" },
  { it: "Sabato e domenica", en: "Saturday & Sunday", time: "19–23" },
];

// Piatti in evidenza: foto dal loro Instagram, nomi e prezzi dal menù.
export const featured = [
  { img: "/img/ravioli-zucca.jpg", name: "Ravioli alla zucca su fonduta di fontina d'Aosta DOP e tartufo nero", note: { it: "Specialità del mese · vegetariano", en: "This month's special · vegetarian" }, price: "16" },
  { img: "/img/vitello-tonnato.jpg", name: "Vitello tonnato", note: { it: "Cotto a bassa temperatura, salsa tonnata e capperi", en: "Slow-cooked veal, tuna sauce, capers" }, price: "13" },
  { img: "/img/tagliata-chimichurri.jpg", name: "Tagliata di black angus, circa 250 g", note: { it: "Servita con salsa chimichurri", en: "Served with chimichurri" }, price: "21" },
  { img: "/img/mediterranea.jpg", name: "Mediterranea", note: { it: "San Marzano, bufala a crudo, acciughe del Cantabrico, taggiasche, basilico", en: "San Marzano tomato, buffalo mozzarella, Cantabrian anchovies, olives, basil" }, price: "9,50" },
  { img: "/img/carbonara.jpg", name: "Spaghetti alla carbonara", note: { it: "Primi piatti", en: "Pasta" }, price: "10" },
  { img: "/img/burger-texas.jpg", name: "Burger texas", note: { it: "200 g, bacon, cheddar, zucchine grigliate, crocchette di patate", en: "200 g, bacon, cheddar, grilled courgettes, potato croquettes" }, price: "15" },
];

// Recensioni vere da Tripadvisor (lette il 27/11/2026).
export const reviews = [
  { text: "Posto super carino e accogliente. Abbiamo preso due pizze e con solo un euro abbiamo scelto l'impasto integrale, molto buone.", who: "LudovicaL", where: "Tripadvisor, novembre 2026" },
  { text: "I ragazzi che accolgono i clienti e servono ai tavoli, sempre cordiali e sorridenti. Una cosa per niente scontata per un ristorante che accoglie moltissimi clienti occasionali.", who: "Renzo C", where: "Tripadvisor, settembre 2026" },
  { text: "Probabilmente il miglior pasto in aeroporto che abbiamo mai consumato.", who: "Pip V", where: "Tripadvisor, luglio 2026 (tradotta da Tripadvisor)" },
];

export const ratings = [
  { score: "4,5", it: "su Google, 4.055 recensioni", en: "on Google, 4,055 reviews" },
  { score: "4,2", it: "su Tripadvisor, Travellers' Choice 2026", en: "on Tripadvisor, Travellers' Choice 2026" },
];
