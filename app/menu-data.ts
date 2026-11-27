// Menù completo, copiato da menu.edpgest.it/samarcanda il 27/11/2026 (01-ricerca/menu-grezzo.txt).
// Generato con uno script: i testi sono i loro, solo maiuscole sistemate. price null = prezzo non indicato.
export type Dish = { name: string; desc: string; price: string | null; veg?: boolean };
export type MenuGroup = { id: string; it: string; en: string; sections: { title: string | null; items: Dish[] }[] };

export const menu: MenuGroup[] = [
 {
  "id": "specialita",
  "it": "Specialità del mese",
  "en": "Specials",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Tagliolini al tartufo bianco d'alba",
      "desc": "Circa 7 grammi di tartufo bianco d'alba",
      "price": "28"
     },
     {
      "name": "Carpaccio di carne salada al forno con zucca e porcini trifolati",
      "desc": "",
      "price": "13"
     },
     {
      "name": "Nodino di vitello con burro e salvia",
      "desc": "Servito con patate al forno",
      "price": "22"
     },
     {
      "name": "Parmigiana di melanzane",
      "desc": "",
      "price": "13",
      "veg": true
     },
     {
      "name": "Crostata crema, pere e cioccolato",
      "desc": "",
      "price": "6",
      "veg": true
     },
     {
      "name": "Ravioli alla zucca su fonduta di fontina d'Aosta DOP e tartufo nero",
      "desc": "",
      "price": "16",
      "veg": true
     },
     {
      "name": "Tartufona",
      "desc": "Crema di burrata, crudo al tartufo e granella di nocciola",
      "price": "13"
     },
     {
      "name": "Zuccona",
      "desc": "Crema di zucca, speck, gorgonzola, noci e mozzarella",
      "price": "10"
     }
    ]
   }
  ]
 },
 {
  "id": "antipasti",
  "it": "Antipasti",
  "en": "Starters",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Carpaccio di carne salada al forno con zucca e porcini trifolati",
      "desc": "",
      "price": "13"
     },
     {
      "name": "Polpo spadellato su crema guacamole",
      "desc": "",
      "price": "14"
     },
     {
      "name": "Vitello tonnato",
      "desc": "Il vitello viene cotto a bassa temperatura e servito con salsa tonnata e capperi",
      "price": "13"
     },
     {
      "name": "Bruschetta",
      "desc": "Mozzarella di latte vaccino, pomodorini datterini, olio extravergine di oilva, sale e origano",
      "price": "5,50",
      "veg": true
     },
     {
      "name": "Bruschetta",
      "desc": "Mozzarella di latte vaccino, acciughe, olive taggiasche e basilico",
      "price": "5,50"
     },
     {
      "name": "Crudo affumicato della val vigezzo e mozzarella di bufala",
      "desc": "",
      "price": "12"
     },
     {
      "name": "Selezione di salumi e formaggi nostrani",
      "desc": "Coppa piacentina, mocetta ossolana, salame ai mirtilli, nostrano di Crodo, toma alle vinacce, bettelmat, marmellata al sedano e senape, melanzane sott'olio",
      "price": "12"
     }
    ]
   }
  ]
 },
 {
  "id": "primi",
  "it": "Primi",
  "en": "Pasta",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Gnocchetti di patate con ragu' di asino",
      "desc": "",
      "price": "12"
     },
     {
      "name": "Ravioli alla zucca su fonduta di fontina d'Aosta DOP e tartufo nero",
      "desc": "",
      "price": "16",
      "veg": true
     },
     {
      "name": "Spaghetti alla carbonara",
      "desc": "",
      "price": "10"
     },
     {
      "name": "Spaghetti con vongole lupino dell'Adriatico con aglio e prezzemolo",
      "desc": "",
      "price": "13"
     },
     {
      "name": "Tagliatelle caserecce alla bolognese",
      "desc": "",
      "price": "10,50"
     }
    ]
   }
  ]
 },
 {
  "id": "secondi",
  "it": "Secondi",
  "en": "Mains",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Costata irlanda alla griglia peso circa 500 gr",
      "desc": "Circa 30 giorni di frollatura",
      "price": "22"
     },
     {
      "name": "Fiorentina di manzo sashi finlandese euro 6x100grammi",
      "desc": "Pezzature da 1kg circa, viene pesata al tavolo",
      "price": null
     },
     {
      "name": "Nodino di vitello con burro e salvia",
      "desc": "Servito con patate al forno",
      "price": "22"
     },
     {
      "name": "Burger australia (200gr) con speck al ginepro, fontina d'alpeggio, cipolla caramellata e patatine chips",
      "desc": "Burger servito nel panino con patatine chips",
      "price": "15"
     },
     {
      "name": "Burger texas (200g), bacon, cheddar, zucchine grigliate servito con crocchette di patate",
      "desc": "Burger servito nel panino con crocchette di patate",
      "price": "15"
     },
     {
      "name": "Filetto di manzo al Gorgonzola e noci",
      "desc": "",
      "price": "23"
     },
     {
      "name": "Filetto di manzo alla griglia",
      "desc": "",
      "price": "21"
     },
     {
      "name": "Tagliata black angus stati uniti (250gr ca)",
      "desc": "Servita con salsa chimichurri. Il chimichurri è un tipo di salsa verde utilizzata, anche nella marinatura delle preparazioni, per la carne alla griglia. Originaria dell'Argentina è oggi utilizzata anche in altre nazioni latino americane, fino ad arrivare al Nicaragua.",
      "price": "21"
     },
     {
      "name": "Trancio di salmone fresco alla griglia",
      "desc": "",
      "price": "18"
     }
    ]
   },
   {
    "title": "Contorni",
    "items": [
     {
      "name": "Insalata mista",
      "desc": "",
      "price": "4",
      "veg": true
     },
     {
      "name": "Patata al cartoccio con burro",
      "desc": "",
      "price": "4",
      "veg": true
     },
     {
      "name": "Patatine fritte",
      "desc": "",
      "price": "4",
      "veg": true
     },
     {
      "name": "Verdure alla griglia",
      "desc": "Zucchine, melanzane, peperoni",
      "price": "4",
      "veg": true
     }
    ]
   }
  ]
 },
 {
  "id": "pizzeria",
  "it": "Pizzeria",
  "en": "Pizza",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Alaska",
      "desc": "Mozzarella, ricotta, salmone affumicato, asparagi, pepe rosa",
      "price": "9,50"
     },
     {
      "name": "Alpina",
      "desc": "Pomodoro, mozzarella, taleggio, speck, rucola",
      "price": "8"
     },
     {
      "name": "Alpina gustosa",
      "desc": "Pomodoro, mozzarella, gorgonzola, speck, rucola",
      "price": "8"
     },
     {
      "name": "Americana",
      "desc": "Pomodoro, mozzarella, salame dolce, uova, grana",
      "price": "8,50"
     },
     {
      "name": "Bomba",
      "desc": "Pomodoro, mozzarella, scamorza, salsiccia, cipolla, olio piccante",
      "price": "8"
     },
     {
      "name": "Boscaiola",
      "desc": "Mozzarella, porcini, salsiccia, burrata, crema al tartufo, rucola",
      "price": "12,50"
     },
     {
      "name": "Bufala",
      "desc": "Pomodoro, mozzarella, mozzarella di bufala",
      "price": "8",
      "veg": true
     },
     {
      "name": "Calzone farcito",
      "desc": "Pomodoro, mozzarella, champignon, carciofini, prosciutto cotto, olive, salame piccante",
      "price": "8,50"
     },
     {
      "name": "Calzone liscio",
      "desc": "Pomodoro, mozzarella",
      "price": "6",
      "veg": true
     },
     {
      "name": "Calzone ortolano",
      "desc": "Pomodoro, mozzarella, verdure grigliate",
      "price": "7,50",
      "veg": true
     },
     {
      "name": "Calzone prosciutto",
      "desc": "Pomodoro, mozzarella, prosciutto cotto",
      "price": "6,50"
     },
     {
      "name": "Capricciosa",
      "desc": "Pomodoro, origano, prosciutto cotto, mozzarella, champignon, carciofi, acciughe",
      "price": "8"
     },
     {
      "name": "Chicken pizza",
      "desc": "Pomodoro, mozzarella, straccetti di pollo al curry delhi",
      "price": "9"
     },
     {
      "name": "Crudo",
      "desc": "Pomodoro, mozzarella, crudo di parma",
      "price": "7,50"
     },
     {
      "name": "Decisa",
      "desc": "Pomodoro, mozzarella, pancetta, scamorza affumicata",
      "price": "7,50"
     },
     {
      "name": "Diavola",
      "desc": "Pomodoro, mozzarella, salame piccante",
      "price": "7"
     },
     {
      "name": "Dracula",
      "desc": "Pomodoro, mozzarella, salame piccante, olive, peperoni",
      "price": "8"
     },
     {
      "name": "Favolosa",
      "desc": "Pomodoro, mozzarella, rucola, pomodorini, crudo di parma, grana",
      "price": "9"
     },
     {
      "name": "Focaccia bianca",
      "desc": "Olio di oliva, sale, rosmarino",
      "price": "3",
      "veg": true
     },
     {
      "name": "Focaccia rossa",
      "desc": "Pomodoro, origano, grana",
      "price": "3,50",
      "veg": true
     },
     {
      "name": "Frutti di mare",
      "desc": "Pomodoro, frutti di mare",
      "price": "9"
     },
     {
      "name": "Golosa",
      "desc": "Pomodoro, mozzarella, nduja, cime di rapa, gorgonzola",
      "price": "8,50"
     },
     {
      "name": "Mare e monti",
      "desc": "Pomodoro, mozzarella, frutti di mare, porcini, taleggio, speck",
      "price": "9,50"
     },
     {
      "name": "Margherita",
      "desc": "Pomodoro, mozzarella",
      "price": "6",
      "veg": true
     },
     {
      "name": "Marinara",
      "desc": "Pomodoro, origano, olive, aglio",
      "price": "4,50",
      "veg": true
     },
     {
      "name": "Mediterranea",
      "desc": "Pomodoro san marzano, bufala a crudo, acciughe mar cantabrico, olive taggiasche, basilico",
      "price": "9,50"
     },
     {
      "name": "Napoli",
      "desc": "Pomodoro, mozzarella, acciughe, origano",
      "price": "6,50"
     },
     {
      "name": "Notturna",
      "desc": "Pomodoro, mozzarella, salsiccia dolce, peperoni",
      "price": "7,50"
     },
     {
      "name": "Ortolana",
      "desc": "Pomodoro, mozzarella, verdure grigliate",
      "price": "8",
      "veg": true
     },
     {
      "name": "Parmigiana",
      "desc": "Pomodoro, mozzarella, prosciutto cotto, melanzane, parmigiano",
      "price": "7,50"
     },
     {
      "name": "Patatine",
      "desc": "Pomodoro, mozzarella, patatine fritte",
      "price": "7",
      "veg": true
     },
     {
      "name": "Porcini",
      "desc": "Pomodoro, mozzarella, funghi porcini",
      "price": "7,50",
      "veg": true
     },
     {
      "name": "Prosciutto",
      "desc": "Pomodoro, mozzarella, prosciutto cotto",
      "price": "6,50"
     },
     {
      "name": "Prosciutto e funghi",
      "desc": "Pomodoro, mozzarella, prosciutto cotto, champignon",
      "price": "7"
     },
     {
      "name": "Pugliese",
      "desc": "Pomodoro, origano, cipolla, parmigiano",
      "price": "5",
      "veg": true
     },
     {
      "name": "Quattro formaggi",
      "desc": "Mozzarella, gorgonzola, scamorza, parmigiano",
      "price": "7,50",
      "veg": true
     },
     {
      "name": "Quattro stagioni",
      "desc": "Pomodoro, mozzarella, champignon, carciofini, prosciutto cotto",
      "price": "7,50"
     },
     {
      "name": "Romana",
      "desc": "Pomodoro, origano, mozzarella, acciughe, capperi, olive",
      "price": "7,50"
     },
     {
      "name": "Tartufona",
      "desc": "Crema di burrata, crudo al tartufo e granella di nocciola",
      "price": "13"
     },
     {
      "name": "Tipica",
      "desc": "Mozzarella, salsiccia, cime di rapa leggermente piccanti",
      "price": "7,50"
     },
     {
      "name": "Tonno e zola",
      "desc": "Pomodoro, mozzarella, tonno, gorgonzola",
      "price": "7,50"
     },
     {
      "name": "Trentina",
      "desc": "Mozzarella, taleggio, mele, pancetta, noci, miele",
      "price": "9"
     },
     {
      "name": "Valtellina",
      "desc": "Pomodoro, mozzarella, bresaola, rucola, grana",
      "price": "9"
     },
     {
      "name": "Würstel",
      "desc": "Pomodoro, mozzarella, würstel tedesco",
      "price": "6,50"
     },
     {
      "name": "Würstel e patatine",
      "desc": "Pomodoro, mozzarella, würstel tedesco, patatine fritte",
      "price": "7,50"
     },
     {
      "name": "Zola e mele",
      "desc": "Mozzarella, gorgonzola, mele",
      "price": "7",
      "veg": true
     },
     {
      "name": "Zuccona",
      "desc": "Crema di zucca, speck, gorgonzola, noci e mozzarella",
      "price": "10"
     }
    ]
   }
  ]
 },
 {
  "id": "panini",
  "it": "Panini e insalate",
  "en": "Sandwiches & salads",
  "sections": [
   {
    "title": "Panini e piadine",
    "items": [
     {
      "name": "Panino",
      "desc": "Speck fontina",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Speck e brie",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Prosciutto crudo fontina",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Prosciutto cotto mozzarella insalata",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Bresaola caprino rucola",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Salamella",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Tonno mozzarella insalata pomodoro",
      "price": "5,50"
     },
     {
      "name": "Panino",
      "desc": "Wurstel e krauti",
      "price": "5,50"
     },
     {
      "name": "Piadina",
      "desc": "Speck e fontina",
      "price": "5,50"
     },
     {
      "name": "Piadina",
      "desc": "Prosciutto crudo stracchino rucola",
      "price": "5,50"
     },
     {
      "name": "Piadina",
      "desc": "Prosciutto cotto fontina",
      "price": "5,50"
     },
     {
      "name": "Piadina",
      "desc": "Bresaola brie insalata",
      "price": "5,50"
     }
    ]
   },
   {
    "title": "Insalate",
    "items": [
     {
      "name": "Insalata",
      "desc": "Insalata, pomodoro datterino, mais, mozzarella di latte vaccino, tonno",
      "price": "6,50"
     },
     {
      "name": "Insalata",
      "desc": "Insalata, acciughe, grana, bacon, dressing, pane a cubetti",
      "price": "6,50"
     },
     {
      "name": "Insalata",
      "desc": "Insalata, salmone affumicato, feta greca, finocchi, pomodoro datterino",
      "price": "7"
     },
     {
      "name": "Insalata",
      "desc": "Insalata, bresaola, pecorino, rucola, pomodoro datterino",
      "price": "6,50"
     }
    ]
   },
   {
    "title": "Menù bambini",
    "items": [
     {
      "name": "Cotoletta di pollo alla milanese con patatine fritte",
      "desc": "",
      "price": "7,50"
     },
     {
      "name": "Hamburger con patatine fritte",
      "desc": "Servito nel panino",
      "price": "6"
     },
     {
      "name": "Pasta corta al pomodoro",
      "desc": "",
      "price": "5",
      "veg": true
     }
    ]
   }
  ]
 },
 {
  "id": "dolci",
  "it": "Dolci",
  "en": "Desserts",
  "sections": [
   {
    "title": null,
    "items": [
     {
      "name": "Cheesecake ai pistacchi con salsa ai lamponi",
      "desc": "",
      "price": "6",
      "veg": true
     },
     {
      "name": "Crostata crema, pere e cioccolato",
      "desc": "",
      "price": "6",
      "veg": true
     },
     {
      "name": "Gelato in coppetta 2 gusti",
      "desc": "",
      "price": "3,50",
      "veg": true
     },
     {
      "name": "Gelato in coppetta 3 gusti",
      "desc": "",
      "price": "5",
      "veg": true
     },
     {
      "name": "Panna cotta",
      "desc": "Disponibile al gusto di cioccolato, fragola o caramello",
      "price": "5",
      "veg": true
     },
     {
      "name": "Tiramisù al caffè",
      "desc": "",
      "price": "6",
      "veg": true
     },
     {
      "name": "Tortino caldo al cioccolato fondente dal cuore morbido con salsa ai lamponi",
      "desc": "",
      "price": "7",
      "veg": true
     }
    ]
   }
  ]
 },
 {
  "id": "bar",
  "it": "Cocktail",
  "en": "Cocktails",
  "sections": [
   {
    "title": "Cocktail",
    "items": [
     {
      "name": "Alexander",
      "desc": "Brandy, crema cacao, crema di latte 7 , cannella",
      "price": "6"
     },
     {
      "name": "Americano",
      "desc": "Bitter campari, martini rosso, seltz",
      "price": "6"
     },
     {
      "name": "Aperol spritz",
      "desc": "Aperol, prosecco, seltz",
      "price": "6"
     },
     {
      "name": "Black mojito",
      "desc": "Vodka, liquore liquirizia, lime, zucchero, menta, sprite",
      "price": "6"
     },
     {
      "name": "Bloody Mary",
      "desc": "Vodka, succo di pomodoro, sale al sedano, pepe, limone, tabasco, salsa worcester",
      "price": "6"
     },
     {
      "name": "Byron",
      "desc": "Recioto della valpolicella, vermouth professore, fragola, s. ananas",
      "price": "7"
     },
     {
      "name": "Caipiriña",
      "desc": "Cachaça, lime, zucchero (varianti con frutta)",
      "price": "6"
     },
     {
      "name": "Caipiroska",
      "desc": "Vodka, lime, zucchero (varianti con frutta)",
      "price": "6"
     },
     {
      "name": "Cosmopolitan",
      "desc": "Vodka, cointreau, lime, mirtillo, s. ananas",
      "price": "6"
     },
     {
      "name": "Daiquiri",
      "desc": "Rum, triple sec, succo di limone, sciroppo di zucchero, possibile averlo in variante frozen nei gusti: fragola, frutti di bosco, passion fruit, mango",
      "price": "6"
     },
     {
      "name": "Gin mule",
      "desc": "London dry gin, menta, ginger beer, lime, cetriolo",
      "price": "6"
     },
     {
      "name": "Grasshopper",
      "desc": "Crema di latte 7, crema cacao, crema menta verde",
      "price": "6"
     },
     {
      "name": "Hugo",
      "desc": "Prosecco, liquore al fiore di sambuco, menta, seltz",
      "price": "6"
     },
     {
      "name": "Kambong",
      "desc": "Marconi 44 poli, poli morbida, bitter campari, maracuja, cranberries",
      "price": "8"
     },
     {
      "name": "Long island ice tea",
      "desc": "Vodka, rum, gin, triple sec, s&s, coca cola",
      "price": "6"
     },
     {
      "name": "Mai tai",
      "desc": "Rum chiaro, rum scuro, s. arancia, orange curacao, orzata, granatina, lime",
      "price": "6"
     },
     {
      "name": "Manhattan",
      "desc": "Rye whisky, martini rosso, angostura",
      "price": "6"
     },
     {
      "name": "Martini mio",
      "desc": "Gin primo, vermouth dry opificio italia, rosmarino, essenza di limone",
      "price": "8"
     },
     {
      "name": "Messicano",
      "desc": "Bitter berto, vermouth rosso poli, zenzero pestato, ginger ale",
      "price": "7"
     },
     {
      "name": "Miuri",
      "desc": "Vermouth professore bianco, prosecco, kumquat liquer, seltz",
      "price": "7"
     },
     {
      "name": "Mojito",
      "desc": "Pampero blanco, pampero especial, lime, menta, zucchero, soda",
      "price": "6"
     },
     {
      "name": "Moscow mule",
      "desc": "Vodka, ginger beer, lime, zenzero fresco",
      "price": "6"
     },
     {
      "name": "Negroni",
      "desc": "London dry gin, bitter campari, martini rosso",
      "price": "6"
     },
     {
      "name": "Negroni premier",
      "desc": "Hendrick's gin, vermouth del professore, bitter berto",
      "price": "8"
     },
     {
      "name": "Negroni sbagliato",
      "desc": "Bitter campari, martini rosso, prosecco",
      "price": "6"
     },
     {
      "name": "Old fashioned",
      "desc": "Bourbon whiskey, martini rosso, zucchero, angostura, seltz",
      "price": "6"
     },
     {
      "name": "Piña colada",
      "desc": "Rhum scuro, malibu, sciroppo al cocco e succo ananas",
      "price": "6"
     },
     {
      "name": "Pimm's cup",
      "desc": "Pimm's n°1, menta, arancia, mela, lamponi, ginger ale",
      "price": "7"
     },
     {
      "name": "Select spritz",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Sex on the beach",
      "desc": "Vodka, peachtree, succo d’arancia, mirtillo",
      "price": "6"
     },
     {
      "name": "Singapore sling",
      "desc": "Gin, benedictine, cherry, lime, granatina, s. ananas, seltz",
      "price": "6"
     },
     {
      "name": "Titty",
      "desc": "Absolut mandarin, bols banana, s&s, s. arancia",
      "price": "6"
     },
     {
      "name": "Tropical julep",
      "desc": "Absolut tropics, menta, lime, zucchero, frutta fresca",
      "price": "6"
     },
     {
      "name": "Venturo spritz",
      "desc": "Liquore venturo, prosecco, ginger ale",
      "price": "6"
     },
     {
      "name": "White russian",
      "desc": "Vodka, kalhua, crema di latte",
      "price": "6"
     },
     {
      "name": "Wild",
      "desc": "Absolut redberry, frutti rossi, zucchero, s&s, s. mirtillo",
      "price": "6"
     }
    ]
   },
   {
    "title": "Gin & tonic",
    "items": [
     {
      "name": "Bombay tonic",
      "desc": "Gin bombay, schweppes tonic, limone",
      "price": "6"
     },
     {
      "name": "Bulldog tonic",
      "desc": "Gin bulldog, schweppes tonic, limone",
      "price": "8"
     },
     {
      "name": "Gin marconi poli 42 stile mediterraneo",
      "desc": "",
      "price": "8"
     },
     {
      "name": "Gin mare tonic",
      "desc": "Gin mare, mediterranean tonic, oliva, basilico",
      "price": "8"
     },
     {
      "name": "Gordon's tonic",
      "desc": "Gin gordon's schweppes tonic",
      "price": "6"
     },
     {
      "name": "Hendrick's tonic",
      "desc": "Gin hendrick's, mediterranean tonic, cetriolo, lime",
      "price": "7"
     },
     {
      "name": "Malfy rosa tonic",
      "desc": "Malfy rosa gin, pink grapefruit tonic, arancio",
      "price": "8"
     },
     {
      "name": "Poli 42 tonic",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Poli 44 agrumato",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Tanqueray tonic",
      "desc": "Gin tanqueray, schweppes tonic, limone",
      "price": "6"
     }
    ]
   },
   {
    "title": "Analcolici",
    "items": [
     {
      "name": "Spritz alcol zero",
      "desc": "Prosecco mionetto 0,0%, polini my spritz zero, ginger ale",
      "price": "6"
     },
     {
      "name": "Tanqueray 0.0 & tonic",
      "desc": "Tanqueray 0.0, pink grapefruit soda, arancia",
      "price": "6"
     },
     {
      "name": "Virgin mojito",
      "desc": "Menta fresca, lime, zucchero, ginger ale",
      "price": "6"
     },
     {
      "name": "Virgin mule",
      "desc": "Tanqueray o.o, ginger beer, menta fresca, cetriolo",
      "price": "6"
     }
    ]
   },
   {
    "title": "Bibite",
    "items": [
     {
      "name": "Chinotto lattina",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Coca cola bottiglia 33cl",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Coca cola zero bottiglia 33cl",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Fanta bottiglia 33cl",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Lemonsoda lattina",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Red bull",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Sprite bottiglia 33cl",
      "desc": "",
      "price": "3"
     },
     {
      "name": "The limone lattina",
      "desc": "",
      "price": "3"
     },
     {
      "name": "The pesca lattina",
      "desc": "",
      "price": "3"
     }
    ]
   }
  ]
 },
 {
  "id": "birre",
  "it": "Birre",
  "en": "Beers",
  "sections": [
   {
    "title": "Alla spina",
    "items": [
     {
      "name": "Birra gordon cold ipa 1,5 lt",
      "desc": "BELGIO 6% La Gordon Cold IPA è una birra prodotta a bassa fermentazione con una generosa luppolatura. Questo stile combina le caratteristiche delle lager (gusto secco e dissetante) e delle IPA (intenso bouquet aromatico rilasciato dai luppoli utilizzati).",
      "price": "20"
     },
     {
      "name": "Birra gordon cold ipa 1lt",
      "desc": "BELGIO 6% La Gordon Cold IPA è una birra prodotta a bassa fermentazione con una generosa luppolatura. Questo stile combina le caratteristiche delle lager (gusto secco e dissetante) e delle IPA (intenso bouquet aromatico rilasciato dai luppoli utilizzati).",
      "price": "14"
     },
     {
      "name": "Birra gordon cold ipa 33cl",
      "desc": "BELGIO 6% La Gordon Cold IPA è una birra prodotta a bassa fermentazione con una generosa luppolatura. Questo stile combina le caratteristiche delle lager (gusto secco e dissetante) e delle IPA (intenso bouquet aromatico rilasciato dai luppoli utilizzati).",
      "price": "5"
     },
     {
      "name": "Birra gordon cold ipa 50cl",
      "desc": "BELGIO 6% La Gordon Cold IPA è una birra prodotta a bassa fermentazione con una generosa luppolatura. Questo stile combina le caratteristiche delle lager (gusto secco e dissetante) e delle IPA (intenso bouquet aromatico rilasciato dai luppoli utilizzati).",
      "price": "7"
     },
     {
      "name": "Birra grolsch weisse 1,5lt",
      "desc": "Weisse dal gusto Fruttato, piacevole e ben saldo. Domina l’aroma di banana e pere williams.(OLANDA) 5,1%",
      "price": "19"
     },
     {
      "name": "Birra grolsch weisse 1lt",
      "desc": "Weisse dal gusto Fruttato, piacevole e ben saldo. Domina l’aroma di banana e pere williams.(OLANDA) 5,1%",
      "price": "13"
     },
     {
      "name": "Birra grolsch weisse 33cl",
      "desc": "Weisse dal gusto Fruttato, piacevole e ben saldo. Domina l’aroma di banana e pere williams.(OLANDA) 5,1%",
      "price": "4,30"
     },
     {
      "name": "Birra grolsch weisse 50cl",
      "desc": "Weisse dal gusto Fruttato, piacevole e ben saldo. Domina l’aroma di banana e pere williams.(OLANDA) 5,1%",
      "price": "6,50"
     },
     {
      "name": "Birra kozel premium lager 1,5lt",
      "desc": "Kozel Premium è la birra ceca più popolare al mondo, prodotta con tre malti selezionati e il luppolo aromatico ceco Premiant per un gusto equilibrato, un'ottima amarezza di benvenuto e il suo tipico corpo pieno. 4,6%",
      "price": "15"
     },
     {
      "name": "Birra kozel premium lager 1lt",
      "desc": "Kozel Premium è la birra ceca più popolare al mondo, prodotta con tre malti selezionati e il luppolo aromatico ceco Premiant per un gusto equilibrato, un'ottima amarezza di benvenuto e il suo tipico corpo pieno.4,6%",
      "price": "10"
     },
     {
      "name": "Birra kozel premium lager 33cl",
      "desc": "Kozel Premium è la birra ceca più popolare al mondo, prodotta con tre malti selezionati e il luppolo aromatico ceco Premiant per un gusto equilibrato, un'ottima amarezza di benvenuto e il suo tipico corpo pieno. 4,6%",
      "price": "3,80"
     },
     {
      "name": "Birra kozel premium lager 50cl",
      "desc": "Kozel Premium è la birra ceca più popolare al mondo, prodotta con tre malti selezionati e il luppolo aromatico ceco Premiant per un gusto equilibrato, un'ottima amarezza di benvenuto e il suo tipico corpo pieno. 4,6%",
      "price": "5,50"
     },
     {
      "name": "Birra leffe blonde 1,5LT",
      "desc": "CHIARA DOPPIO MALTO BELGA 6,6° Grazie a conoscenze tramandate di generazione in generazione e ingredienti disponibili nelle vicinanze del monastero, i monaci hanno sviluppato questo prodotto rinomato. La Leffe Blonde è una birra in stile abbazia rifermentata in bottiglia, leggermente speziata, secca e fruttata, dal gusto pieno e vellutato. Birra moderatamente corposa ma dissetante. Ottima se abbinata a salumi e formaggi, ma anche a piatti marinati o salmone affumicato",
      "price": "17"
     },
     {
      "name": "Birra leffe blonde 1lt",
      "desc": "CHIARA DOPPIO MALTO BELGA 6,6°. Grazie a conoscenze tramandate di generazione in generazione e ingredienti disponibili nelle vicinanze del monastero, i monaci hanno sviluppato questo prodotto rinomato. La Leffe Blonde è una birra in stile abbazia rifermentata in bottiglia, leggermente speziata, secca e fruttata, dal gusto pieno e vellutato. Birra moderatamente corposa ma dissetante. Ottima se abbinata a salumi e formaggi, ma anche a piatti marinati o salmone affumicato",
      "price": "12"
     },
     {
      "name": "Birra leffe blonde 33cl",
      "desc": "CHIARA DOPPIO MALTO BELGA 6,6°. Grazie a conoscenze tramandate di generazione in generazione e ingredienti disponibili nelle vicinanze del monastero, i monaci hanno sviluppato questo prodotto rinomato. La Leffe Blonde è una birra in stile abbazia rifermentata in bottiglia, leggermente speziata, secca e fruttata, dal gusto pieno e vellutato. Birra moderatamente corposa ma dissetante. Ottima se abbinata a salumi e formaggi, ma anche a piatti marinati o salmone affumicato",
      "price": "4,30"
     },
     {
      "name": "Birra leffe blonde 50cl",
      "desc": "CHIARA DOPPIO MALTO BELGA 6,6°. Grazie a conoscenze tramandate di generazione in generazione e ingredienti disponibili nelle vicinanze del monastero, i monaci hanno sviluppato questo prodotto rinomato. La Leffe Blonde è una birra in stile abbazia rifermentata in bottiglia, leggermente speziata, secca e fruttata, dal gusto pieno e vellutato. Birra moderatamente corposa ma dissetante. Ottima se abbinata a salumi e formaggi, ma anche a piatti marinati o salmone affumicato",
      "price": "6"
     },
     {
      "name": "Birra leffe rouge 1,5lt",
      "desc": "ROSSA DOPPIO MALTO (BELGIO) 6,6°. Leffe Rouge è una birra doppio malto dal colore ambrato, presenta una schiuma abbondante e persistente. L'olfatto è intenso e richiama il caffè tostato, con sentori di frutta candita e paglia bagnata. Il gusto rivela un corpo caldo e morbido, in cui il malto lascia il posto ad un retrogusto erbaceo. Il finale, lungo e persistente, lascia un senso di freschezza.",
      "price": "17"
     },
     {
      "name": "Birra leffe rouge 1lt",
      "desc": "ROSSA DOPPIO MALTO ( BELGIO) 6,6°. Leffe Rouge è una birra doppio malto dal colore ambrato, presenta una schiuma abbondante e persistente. L'olfatto è intenso e richiama il caffè tostato, con sentori di frutta candita e paglia bagnata. Il gusto rivela un corpo caldo e morbido, in cui il malto lascia il posto ad un retrogusto erbaceo. Il finale, lungo e persistente, lascia un senso di freschezza.",
      "price": "12"
     },
     {
      "name": "Birra leffe rouge 33cl",
      "desc": "ROSSA DOPPIO MALTO (BELGIO) 6,6°. Leffe Rouge è una birra doppio malto dal colore ambrato, presenta una schiuma abbondante e persistente. L'olfatto è intenso e richiama il caffè tostato, con sentori di frutta candita e paglia bagnata. Il gusto rivela un corpo caldo e morbido, in cui il malto lascia il posto ad un retrogusto erbaceo. Il finale, lungo e persistente, lascia un senso di freschezza.",
      "price": "4,30"
     },
     {
      "name": "Birra leffe rouge 50cl",
      "desc": "ROSSA DOPPIO MALTO (BELGIO) 6,6°. Leffe Rouge è una birra doppio malto dal colore ambrato, presenta una schiuma abbondante e persistente. L'olfatto è intenso e richiama il caffè tostato, con sentori di frutta candita e paglia bagnata. Il gusto rivela un corpo caldo e morbido, in cui il malto lascia il posto ad un retrogusto erbaceo. Il finale, lungo e persistente, lascia un senso di freschezza.",
      "price": "6"
     },
     {
      "name": "Birra stria 1,5 lt",
      "desc": "Italia. Corpo leggero, birra in stile lager di ispirazione tedesca con uso elegante di luppoli nobili europei. Note floreali, speziate e leggermente agrumate. Birrificio Toccalmatto alc. 4,8%Vol",
      "price": "20"
     },
     {
      "name": "Birra stria 1lt",
      "desc": "Italia. Corpo leggero, birra in stile lager di ispirazione tedesca con uso elegante di luppoli nobili europei. Note floreali, speziate e leggermente agrumate. Birrificio Toccalmatto alc. 4,8%Vol",
      "price": "13,50"
     },
     {
      "name": "Birra stria 33cl",
      "desc": "Italia. Corpo leggero, birra in stile lager di ispirazione tedesca con uso elegante di luppoli nobili europei. Note floreali, speziate e leggermente agrumate. Birrificio Toccalmatto alc. 4,8%Vol",
      "price": "4,50"
     },
     {
      "name": "Birra stria 50cl",
      "desc": "Italia. Corpo leggero, birra in stile lager di ispirazione tedesca con uso elegante di luppoli nobili europei. Note floreali, speziate e leggermente agrumate. Birrificio Toccalmatto alc. 4,8%Vol",
      "price": "7"
     }
    ]
   },
   {
    "title": "In bottiglia",
    "items": [
     {
      "name": "Birra chimay tappo blu 33cl",
      "desc": "ROSSA TRAPPISTA BELGA 9°. La Chimay Tappo Blu è la più scura tra le Trappiste Chimay. Questa birra belga corposa che profuma di cioccolato, spezie, e un leggero aroma floreale. Il suo sapore è equilibrato, ben strutturato, dove si ritrovano le sensazioni del suo profumo, aggiungendo però una nota maltata. Il retrogusto è un mix tra l’amaro quasi vinoso, e il caramello dato dai malti. E’ una birra che ben si presta all’invecchiamento (può invecchiare fino a 15-20 anni se per conservata), sviluppando note vinose che assomigliano a quelle del Porto; più si lascierà invecchiare più il suo sapore prenderà sfumature diverse. Si consiglia di versare la birra lentamente e lasciare il deposito dei lieviti sul fondo della bottiglia per non alterare l’aroma della Chimay Tappo Blu.",
      "price": "6,50"
     },
     {
      "name": "Birra corina 50cl",
      "desc": "Birrificio la tresca (italia, piemonte) 4,5%. Corina si ispira alle classiche german Pils e risulta già dal primo sorso irresistibilmente dissetante in parte grazie al basso grado alcolico. Il colore giallo paglierino derivante dall’utilizzo del malto pils accompagna e da sostegno ad una luppolatura tipica ma non invasiva che le dona un finale floreale e delicatamente erbaceo che ne invoglia la beva.",
      "price": "6,50"
     },
     {
      "name": "Birra ichnusa non filtrata 50cl",
      "desc": "",
      "price": "5"
     },
     {
      "name": "Birra la chouffe blonde 33cl",
      "desc": "BIONDA BELGA STRONG PALE ALE 8°. LA CHOUFFE rivela note agrumate al palato, seguite da un tocco rinfrescante e piacevolmente speziato che le conferisce grande leggerezza. Questa birra dorata, dal gusto leggermente luppolato, è stata la prima a uscire dai tini del birrificio Brasserie d’Achouffe 40 anni fa. Vincitrice di numerosi premi, negli anni ha conquistato gli amanti della birra di tutto il mondo con il suo gusto unico!",
      "price": "6"
     },
     {
      "name": "Birra lupalis 50cl",
      "desc": "Birrificio la tresca (italia, piemonte) 5,6%. Dal colore oro con riflessi ambrati la Lupalis è una birra ispirata alle American Pale e fortemente caratterizzata dall’uso dei luppoli americani, impiegati anche per un sapiente dry hopping. Il lungo finale americante ne incentiva la bevuta, rendendola appagante e dissetante.",
      "price": "7"
     },
     {
      "name": "Birra messina cristalli di sale 33cl",
      "desc": "Lager di puro malto, 5 °, dal colore dorato, luminoso e con una naturale opalescenza. Questa birra è fatta solo con malti chiari che le donano una schiuma compatta e persistente. Curiosità: Questa ricetta speciale nasce dall’ispirazione dei mastri birrai che hanno selezionato un ingrediente inaspettato: i cristalli di sale di Sicilia. Questo ingrediente, unito con maestria ai malti chiari e a un luppolo esclusivo, esalta al palato gradevoli note floreali e sensazioni fruttate, tipiche degli agrumi di Sicilia. Una delicata punta di sapidità, perfettamente bilanciata, dona a questa birra morbidezza, rotondità e finezza di gusto.",
      "price": "4"
     },
     {
      "name": "Birra oltre 50cl",
      "desc": "LA TRESCA (PIEMONTE) 8,5%. Prodotta con materie prime selezionate e di qualità. Il suo colore brillante, la schiuma pannosa ed i profumi fruttati ne preannunciano la pienezza data dal ricco sapore dei malti europei, protagonisti anche nella moderata dolcezza del finale. Il bilanciamento apportato dai luppoli ed il piacevole grado alcolico, invogliano pericolosamente la beva.",
      "price": "6,50"
     },
     {
      "name": "Birra palmita 50cl",
      "desc": "LA TRESCA (PIEMONTE) 5,4% Birra speciale ad alta fermentazione,non pastorizzata, si ispira alle classiche weiss tedesche, è dunque una birra caratterizzata dalla alta percentuale di malto di frumento presente nel grist dei malti utilizzati. Di colore oro carico, presenta una naturale torbidezza ed una schiuma pannosa fine e molto persistente. Durante la beva sprigiona, prima all'olfatto e poi al boccato, un sentore di banana caratteristica del suo stile. La sua intensa carbonazione la rende decisamente piacevole e dissetante, ideale per delle calde serate estive.",
      "price": "6,50"
     },
     {
      "name": "Birra peroni zero alcol",
      "desc": "",
      "price": "3,50"
     },
     {
      "name": "Birra punk ipa",
      "desc": "Indi apale ale scozia 5,6°. bionda leggera in stile ipa, inizialmente appare dolciastra con note caramellate, per poi presentare sapori fruttati, lasciando molto spazio al gusto dei luppoli",
      "price": "6"
     },
     {
      "name": "Birra punk ipa alchool free",
      "desc": "",
      "price": "3,50"
     },
     {
      "name": "Birra westmalle dubbel 33cl",
      "desc": "BELGIO TRAPPISTA DUBBEL 7°. La Westmalle Dubbel è la discendente della birra trappista destinata ai monaci di Westmalle già dal 1856, modificata nel 1926 e prodotta con il doppio degli ingredienti: da qui nacque il nome dubbel. Questa birra dal colore bruno scuro e dai riflessi rossastri presenta una schiuma color caffelatte abbondante e persistente. Dal gusto ricco e complesso, grazie alla rifermentazione in bottiglia, la Westmalle Dubbel sprigiona sentori di caramello, banana matura e spezie. L’aroma è piacevole e deciso, basato sul malto, cioccolato e frutta secca, con un retrogusto lungo e secco.",
      "price": "6,50"
     },
     {
      "name": "Birre standard 33cl in bottiglia",
      "desc": "Beck's, ceres, corona, heineken, menabrea, tennent's",
      "price": "3,50"
     },
     {
      "name": "Corona cero alcol zero",
      "desc": "Gusto corona alcol zero",
      "price": "3,50"
     }
    ]
   }
  ]
 },
 {
  "id": "vini",
  "it": "Vini",
  "en": "Wines",
  "sections": [
   {
    "title": "Rossi al calice",
    "items": [
     {
      "name": "Cabernet doc piave",
      "desc": "Cantina molon (veneto) 13,5%, ha un bouquet che ricorda il ribes e la mora, il sapore ha i toni tipicamente erbacei classici del cabernet.",
      "price": "5"
     },
     {
      "name": "Chianti Gineprone docg",
      "desc": "Col D'Orcia (Toscana)",
      "price": "4"
     },
     {
      "name": "Malvasia nera",
      "desc": "Cantina vecchia torre (Puglia)",
      "price": "4"
     },
     {
      "name": "Morellino di scansano",
      "desc": "Santa maria frescobaldi (toscana) 13,5%",
      "price": "5"
     },
     {
      "name": "Nero d'avola DOC",
      "desc": "Cantine Paolini (Sicilia). Nero d'Avola in purezza e dal colore rosso intenso, sprigiona profumi di mirtillo e bacche selvatiche con un gusto intenso e tannico. Alc. 12%",
      "price": "4,50"
     },
     {
      "name": "Sangiovese superiore solaris",
      "desc": "Zavalloni (Emilia Romagna) 14,5° MATURAZIONE: una parte del vino affina per 12 mesi in rovere, la restante parte del vino in acciaio con una maturazione complessiva di 18 mesi prima dell’imbottigliamento",
      "price": "5"
     },
     {
      "name": "Torremora primitivo",
      "desc": "Vetrera (puglia) 13,5%",
      "price": "5,50"
     },
     {
      "name": "Tramin rosso",
      "desc": "Tramin(Alto adige) - (pinot nero, schiava, merlot)",
      "price": "4"
     },
     {
      "name": "Violae monferrato rosso",
      "desc": "Tenuta Montemagno (Piemonte) blend di barbera e syrah 14,5%",
      "price": "4,50"
     }
    ]
   },
   {
    "title": "Bianchi al calice",
    "items": [
     {
      "name": "Albana secco calice",
      "desc": "",
      "price": "4"
     },
     {
      "name": "Chardonnay igt veneto",
      "desc": "Cantine molon (veneto) 12,5% vino dal colore giallo paglierino caratterizzato da sapori sapidi, agrumi e banana.",
      "price": "5"
     },
     {
      "name": "Gewurztraminer",
      "desc": "Erste - neue",
      "price": "5,50"
     },
     {
      "name": "Grillo branciforti",
      "desc": "Firriato (Sicilia) . Grillo in purezza dal colore giallo emana profumi di agrumi con sentori di pesca e albicocca e un gusto fresco e fruttato. Alc. 12,5%",
      "price": "4"
     },
     {
      "name": "Lugana calice",
      "desc": "Influssi di Luna (lombardia) 13% annata",
      "price": "5"
     },
     {
      "name": "Pinot grigio calice",
      "desc": "",
      "price": "5"
     },
     {
      "name": "Prosecco superiore docg extra dry",
      "desc": "Cà Salina (Veneto) 11° Perlage finissimo. Sapore pieno ed armonico. Leggermente amabile. Ideale per l’aperitivo e con i frutti di mare.",
      "price": "4"
     },
     {
      "name": "Rosato di negroamaro calice",
      "desc": "Cantina vecchia torre leverno (Puglia) 12,5%, intenso e delicato con sfumature di ciliegie e lamponi",
      "price": "4"
     },
     {
      "name": "Sauvignon calice",
      "desc": "Vispra (vigneti delle dolomiti) IGT 13% annata",
      "price": "5"
     }
    ]
   },
   {
    "title": "Bollicine",
    "items": [
     {
      "name": "Cà del Bosco cuvèe prestige",
      "desc": "Franciacorta Extra Brut 12,5% sboccatura estate",
      "price": "40"
     },
     {
      "name": "Prosecco superiore bortolomiol bandarossa",
      "desc": "Bortolomiol (veneto) millesimato",
      "price": "25"
     },
     {
      "name": "Prosecco superiore docg extra dry",
      "desc": "Cà Salina (Veneto) 11° Perlage finissimo. Sapore pieno ed armonico. Leggermente amabile. Ideale per l’aperitivo e con i frutti di mare.",
      "price": "19"
     },
     {
      "name": "Salgheri pinot brut millesimato",
      "desc": "Cantine molon (veneto) 12,5%, pinot nero in purezza vinificato bianco, È uno spumante deciso, equilibrato nelle sue componenti acide ed alcoliche, con bouquet di frutti maturi, mandorle tostate e albicocche. Immediati sono i sentori di lievito e pane. Superbo in bocca, complesso e pieno al palato.",
      "price": "28"
     }
    ]
   },
   {
    "title": "Rossi",
    "items": [
     {
      "name": "Amarone della Valpolicella",
      "desc": "Corte manara (Veneto) 16%",
      "price": "50"
     },
     {
      "name": "Èros igt veneto",
      "desc": "Cantina molon (veneto) 13%, affinamento da 6 a 8 mesi in barriques di secondo o terzo passaggio, i profumi sono pieni con note di piccoli frutti a bacca rossa (lampone, mora). Gusto morbido, leggermente strutturato, sapido e fruttato.",
      "price": "28"
     },
     {
      "name": "Barbera d'alba prunotto",
      "desc": "Prunotto (PIEMONTE) 14%",
      "price": "28"
     },
     {
      "name": "Barbera monferrato montej",
      "desc": "Az. Ag. villa Sparina - Gavi -(piemonte) 14%",
      "price": "24"
     },
     {
      "name": "Barolo",
      "desc": "Cantina Terre del Barolo 14%",
      "price": "38"
     },
     {
      "name": "Brunello di montalcino col d'orcia",
      "desc": "Col d'orcia (toscana) 14,5%, invecchiamo il nostro Brunello di Montalcino per ben 3 anni nelle botti grandi prima dell’imbottigliamento e conserviamo le bottiglie in cantina almeno 1 anno prima di immettere il vino sul mercato.",
      "price": "50"
     },
     {
      "name": "Cabernet doc piave",
      "desc": "Cantina molon (veneto) 13,5%, ha un bouquet che ricorda il ribes e la mora, il sapore ha i toni tipicamente erbacei classici del cabernet.",
      "price": "24"
     },
     {
      "name": "Chianti gineprone docg",
      "desc": "Col d'orcia(toscana)",
      "price": "18"
     },
     {
      "name": "Chianti riserva lische",
      "desc": "Soc. agricola san giorgio ( toscana) 14%",
      "price": "30"
     },
     {
      "name": "Costera cannonau argiolas",
      "desc": "Argiolas (sardegna) 14%",
      "price": "26"
     },
     {
      "name": "Dolcetto d alba le rondini",
      "desc": "Terre del barolo Piemonte (2023) 13%",
      "price": "18"
     },
     {
      "name": "Il Bruciato",
      "desc": "Antinori (Toscana)",
      "price": "33"
     },
     {
      "name": "Malvasia nera",
      "desc": "Cantina vecchia torre (Puglia)",
      "price": "20"
     },
     {
      "name": "Merlot doc venezia",
      "desc": "Cantina molon (veneto) 13%, ha un colore rosso rubino con riflessi violacei, il profumo è intenso, leggermente erbaceo, vinoso. Il sapore è pieno, robusto e asciutto.",
      "price": "24"
     },
     {
      "name": "Montepulciano d'abruzzo spelt",
      "desc": "LA VALENTINA ( ABRUZZO) 14%, 16 mesi parte in botti di rovere da 25 hl. ed in parte in barriques e tonneaux sia nuove sia di secondo passaggio. Sosta finale in botti di rovere da 25 hl. ed un anno in bottiglia prima della commercializzazione.",
      "price": "35"
     },
     {
      "name": "Morellino di Scansano",
      "desc": "Santa maria frescobaldi (Toscana) 13,5%",
      "price": "22"
     },
     {
      "name": "Morellino di scansano 375 ML",
      "desc": "Santa maria frescobaldi (Toscana)",
      "price": "11"
     },
     {
      "name": "Nearco col d'orcia",
      "desc": "Col d'orcia (toscana)15%, Vino di grande struttura, dotato di tannini maturi e persistenti. I sentori classici della barrique conducono ad un finale che si presenta dolce ed equilibrato",
      "price": "30"
     },
     {
      "name": "Nebbiolo d’alba doc tovasacco",
      "desc": "Tovasacco Serafino (Piemonte) 14%",
      "price": "30"
     },
     {
      "name": "Nero d'avola DOC",
      "desc": "Cantine Paolini (Sicilia). Nero d'Avola in purezza e dal colore rosso intenso, sprigiona profumi di mirtillo e bacche selvatiche con un gusto intenso e tannico. Alc. 12%",
      "price": "22"
     },
     {
      "name": "Ronchedone",
      "desc": "Cà dei frati (Lombardia)",
      "price": "30"
     },
     {
      "name": "Rosso di montalcino la rasina",
      "desc": "LA RASINA (TOSCANA) 14,5%, Al palato di buona struttura, intenso, tannico e sapido",
      "price": "30"
     },
     {
      "name": "Sangiovese superiore solaris",
      "desc": "Zavalloni(Emilia Romagna)MATURAZIONE: una parte del vino affina per 12 mesi in rovere, la restante parte del vino in acciaio con una maturazione complessiva di 18 mesi prima dell’imbottigliamento",
      "price": "23"
     },
     {
      "name": "Syrah",
      "desc": "Falesco (Lazio)",
      "price": "21"
     },
     {
      "name": "Syrah 375ml",
      "desc": "Falesco (Lazio)",
      "price": "10,50"
     },
     {
      "name": "Torremora primitivo",
      "desc": "Vetrera (puglia) 13,5%",
      "price": "26"
     },
     {
      "name": "Tramin rosso",
      "desc": "Tramin(Alto adige) - (pinot nero, schiava, merlot)",
      "price": "18"
     },
     {
      "name": "Valpolicella ripasso 375ml",
      "desc": "",
      "price": "11"
     },
     {
      "name": "Valpolicella ripasso le morete",
      "desc": "Az agricola manara (Veneto) 13,5%",
      "price": "22"
     },
     {
      "name": "Vento nel vento",
      "desc": "Cantina barone di bolaro (calabria) 14,5%, UVAGGIO: Nerello Calabrese, Sangiovese di Calabria, Magliocco, Gaglioppo, 24 mesi in barrique",
      "price": "45"
     },
     {
      "name": "Villa antinori 375ml",
      "desc": "Antinori (toscana) 2023 14%",
      "price": "14"
     },
     {
      "name": "Violae monferrato rosso",
      "desc": "Tenuta Montemagno (Piemonte) blend di barbera e syrah 14,5%",
      "price": "20"
     }
    ]
   },
   {
    "title": "Bianchi",
    "items": [
     {
      "name": "Albana secco",
      "desc": "",
      "price": "18"
     },
     {
      "name": "Chardonnay 375ml villa antinori",
      "desc": "Antinori ( toscana) 12%",
      "price": "10"
     },
     {
      "name": "Chardonnay igt veneto",
      "desc": "Cantina molon (veneto) 12,5%, vino dal colore giallo paglierino caratterizzato da sapori sapidi, agrumi e banana.",
      "price": "24"
     },
     {
      "name": "Gewurztraminer",
      "desc": "Erste neue (Trentino Alto-Adige)",
      "price": "25"
     },
     {
      "name": "Grillo branciforti",
      "desc": "Firriato (Sicilia) . Grillo in purezza dal colore giallo emana profumi di agrumi con sentori di pesca e albicocca e un gusto fresco e fruttato. Alc. 12,5%",
      "price": "18"
     },
     {
      "name": "Lugana ca dei frati",
      "desc": "Ca dei frati (lombardia) 13% annata",
      "price": "26"
     },
     {
      "name": "Lugana influssi di luna",
      "desc": "Influssi di Luna (lombardia) 13% annata",
      "price": "26"
     },
     {
      "name": "Lugana ottella 375ml",
      "desc": "Ottella (veneto) 12,5% annata",
      "price": "13"
     },
     {
      "name": "Pinot grigio biologico",
      "desc": "Col d'orcia (Toscana)",
      "price": "23"
     },
     {
      "name": "S'elegas nuragus di cagliari",
      "desc": "Argiolas (sardegna) 13,5%",
      "price": "20"
     },
     {
      "name": "Sauvignon vispra",
      "desc": "Vispra (vigneti delle dolomiti) IGT 13% annata",
      "price": "26"
     },
     {
      "name": "Sauvignon stein",
      "desc": "Nals margreid ( Sudtirol Alto-Adige )",
      "price": "28"
     }
    ]
   },
   {
    "title": "Rosati",
    "items": [
     {
      "name": "Rosato di negroamaro",
      "desc": "Cantina vecchia torre leverno (Puglia) 12,5%, intenso e delicato con sfumature di ciliegie e lamponi",
      "price": "19"
     }
    ]
   },
   {
    "title": "Da dessert",
    "items": [
     {
      "name": "Barolo chinato",
      "desc": "Terre del barolo",
      "price": "4"
     },
     {
      "name": "Picolit deli colli orientali del Friuli",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Recioto della Valpolicellla",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Vermouth rosso aromatico",
      "desc": "",
      "price": "4"
     }
    ]
   },
   {
    "title": "Senza alcol",
    "items": [
     {
      "name": "Fiano masso antico alcol zero",
      "desc": "Tenuta masso antico (puglia) 0% da uve fiano viene dealcolato tramite tecnologia a membrane, venduto a calice 5 a calice€ mionetto alcohol free 0.0% esprime in versione analcolica la freschezza e la piacevolezza delle bollicine mionetto",
      "price": "23"
     }
    ]
   }
  ]
 },
 {
  "id": "distillati",
  "it": "Distillati",
  "en": "Spirits",
  "sections": [
   {
    "title": "Liquori",
    "items": [
     {
      "name": "Amari classici",
      "desc": "Montenegro, jagermeister, lucano, averna, sambuca, unicum, cynar, braulio, ramazzotti, di saronno,",
      "price": "3,50"
     },
     {
      "name": "Amaro cactus",
      "desc": "Amaro al ROSMARINO, TIMO E PEPERONCINO Prodotto dall’OPIFICIO CATTANEO 25%",
      "price": "5"
     },
     {
      "name": "Amaro caporetto",
      "desc": "Amaro al GINEPRO, PIMPINELLA E CARCIOFO Prodotto dall’OPIFICIO CATTANEO 21%",
      "price": "5"
     },
     {
      "name": "Amaro importante jefferson",
      "desc": "Jefferson nasce in Calabria, in una terra che regala frutti ed erbe uniche al mondo. Jefferson era il capitano di una nave naufragata in Calabria nel 1871, trovò riparo da Giocondo al Vecchio Magazzino Doganale, e realizzò quello che era da lui definito Amaro Importante, questo è stato adattato e trasformato per renderlo eccellente ai nostri giorni. Ideale servito fresco o con ghiaccio, sorprendente in miscelazione come bitter o in supporto ai vermouth. Riconosciuto nel 2018 come miglior liquore al mondo ai World Liqueur Awards.",
      "price": "5"
     },
     {
      "name": "Amaro opla’",
      "desc": "Amaro all’ASSENZIO, MENTA PIPERITA E CARDAMOMO Prodotto dall’OPIFICIO CATTANEO 30%",
      "price": "5"
     },
     {
      "name": "Amaro taaac",
      "desc": "Amaro al CHINA, RABARBARO E CARDAMOMO Prodotto dall’OPIFICIO CATTANEO 25%",
      "price": "5"
     },
     {
      "name": "Limoncello",
      "desc": "Servito freddo",
      "price": "3"
     },
     {
      "name": "Liquore al mandarino",
      "desc": "",
      "price": "3,50"
     },
     {
      "name": "Liquore alla crema di pistacchio",
      "desc": "",
      "price": "3,50"
     },
     {
      "name": "Liquore alla liquirizia",
      "desc": "",
      "price": "3"
     },
     {
      "name": "Mirto rosso",
      "desc": "Servito freddo",
      "price": "3"
     }
    ]
   },
   {
    "title": "Grappe",
    "items": [
     {
      "name": "Grappa poli cleopatra di amarone",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Grappa poli cleopatra di moscato",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Grappa poli due barili",
      "desc": "Vinaccia di uva per prosecco invecchiata in due tipi di barili: barrique di rovere francese e di sherry px",
      "price": "6"
     },
     {
      "name": "Grappa poli morbida",
      "desc": "",
      "price": "4"
     },
     {
      "name": "Grappa poli secca",
      "desc": "Prodotta da uve merlot",
      "price": "4,50"
     },
     {
      "name": "Grappa sarpa poli barrique",
      "desc": "",
      "price": "4"
     },
     {
      "name": "Grappa tabacum montemagno",
      "desc": "Grappa barricata 36 mesi in botti di rovere e messa in infusione con foglie di tabacco",
      "price": "5"
     },
     {
      "name": "Prime uve nere poli",
      "desc": "",
      "price": "5"
     }
    ]
   },
   {
    "title": "Whisky",
    "items": [
     {
      "name": "Whiskey the whistler doppelbock rye",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Whisky Benromach speyside 10 years",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Whisky classici",
      "desc": "Jonnie walker et rossa, jack daniels, glen grant,",
      "price": "4"
     },
     {
      "name": "Whisky glasgow 1770 fresh & fruity",
      "desc": "",
      "price": "7"
     },
     {
      "name": "Whisky glasgow 1770 triple distilled",
      "desc": "Invecchiato in botti di quercia nuove",
      "price": "7"
     },
     {
      "name": "Whisky glenturret highland triple wood",
      "desc": "Invecchiato in botti di bourbon, botti sherry europee e americane",
      "price": "7"
     },
     {
      "name": "Whisky Penderyn madeira Galles",
      "desc": "",
      "price": "8"
     },
     {
      "name": "Whisky talisker skye",
      "desc": "",
      "price": "8"
     },
     {
      "name": "Whisky the whistler imperial stout finish",
      "desc": "Nelle botti che hanno contenuto lo sherry viene introdotta la birra ohara imperial stout per dare alla botte una nota di cioccolato e malto, successivamente viene invecchiato l'irish whisky nella botte, questo permette di trasmettere al whisky delle note di caffe, frutta secca e di granell di cacao",
      "price": "7"
     }
    ]
   },
   {
    "title": "Rum",
    "items": [
     {
      "name": "Pipa rum de goa",
      "desc": "India, invecchiato 2 anni in botti di porto, note di nocciole tostate e fichi",
      "price": "7"
     },
     {
      "name": "Rhum chairman's reserve white",
      "desc": "Aromatizzato al geranio e lemongrass",
      "price": "6"
     },
     {
      "name": "Rhum clement single batch 5 anni",
      "desc": "Martinica",
      "price": "7"
     },
     {
      "name": "Rhum Diplomatico",
      "desc": "Venezuela",
      "price": "6"
     },
     {
      "name": "Rhum don papa",
      "desc": "Filippine, intenso aroma di vaniglia",
      "price": "6"
     },
     {
      "name": "Rhum plantation pineapple infused",
      "desc": "Barbados",
      "price": "7"
     },
     {
      "name": "Rhum zacapa 23 anni",
      "desc": "Guatemala sistema solera",
      "price": "7"
     },
     {
      "name": "Ron anejo carupano 18 anni",
      "desc": "Venezuela, invecchiato in botti di rovere americano, Delicato al naso con aromi di frutta candita e moderate note di legno, mandorle e miele",
      "price": "7"
     },
     {
      "name": "Ron dos maderas 5+5",
      "desc": "Invecchiato 5 anni nei caraibi e 5 anni in spagna in botti ex sherry",
      "price": "6"
     },
     {
      "name": "Rum explorer 3 anni la reunion & mauritius",
      "desc": "Toni di cioccolato, eucalipto e miele, il tutto accompagnato da sentori delicati di caramello al burro salato.",
      "price": "7"
     }
    ]
   },
   {
    "title": "Cognac",
    "items": [
     {
      "name": "Calvados Chateau du Breuil",
      "desc": "",
      "price": "5"
     },
     {
      "name": "Cognac courvoisier vs",
      "desc": "",
      "price": "5"
     },
     {
      "name": "Cognac remy martin vsop",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Samalens bas armagnac vs",
      "desc": "",
      "price": "6"
     }
    ]
   },
   {
    "title": "Brandy",
    "items": [
     {
      "name": "Carlos primero",
      "desc": "",
      "price": "6"
     },
     {
      "name": "Gran duca d'alba",
      "desc": "",
      "price": "6"
     }
    ]
   },
   {
    "title": "Vodka",
    "items": [
     {
      "name": "Vodka abyssal",
      "desc": "Spagna, Per ottenere questa vodka di straordinario pregio, il vino viene sottoposto a triplice distillazione a 74° gradi: il risultato è un distillato esclusivo in cui si incontrano purezza e note aromatiche che solo lo sherry di qualità è capace di regalare. Prodotta di Spagna, dove l'antica cantina opera fin dal 1877, è un concentrato di purezza che richiama alla mente la profondità e il mistero degli abissi oceanici a cui il suo nome fa riferimento. Corposa e complessa, unisce morbidezza ed equilibrio ad un sapore difficile da dimenticare.",
      "price": "7"
     },
     {
      "name": "Vodka grey goose",
      "desc": "Grey Goose è una vodka francese che ha ridefinito il concetto di qualità. Nata nel 1997 a Cognac, la sua creazione è opera di François Thibault, un esperto Maître de Chai (Maestro di cantina), che ha dato vita ad una vodka ultra-premium, dal distintivo savoir-faire francese. Note degustative: Al naso emergono sottili note dolci e floreali. Assaggio dalla consistenza vellutata e rotonda, con un gusto pulito e fresco. Il finale è delicato, privo di sensazioni aggressive. Perché sceglierlo: Con il suo profilo aromatico inconfondibile, è ideale per essere apprezzata liscia o come base per cocktail di alta gamma.",
      "price": "7"
     }
    ]
   }
  ]
 }
];
