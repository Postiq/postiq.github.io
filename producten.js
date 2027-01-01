/* ==================================================================
   POSTIQ – JOUW PRODUCTEN
   Dit is het enige bestand dat je nodig hebt om je winkel te beheren.

   EEN POSTER TOEVOEGEN
   1. Zet je afbeelding in de map  afbeeldingen/posters
   2. Kopieer hieronder een heel blok, van  {  tot en met  },
   3. Plak het ertussen en pas de teksten aan.

   PRIJZEN AANPASSEN
   De prijzen staan één keer hieronder bij  prijzen  en gelden voor
   alle posters. Wil je voor één poster een andere prijs? Zet dan in
   dat blok een extra regel:
     prijzen: { los: { A4: 12.95, A3: 14.95, A2: 19.95 } },

   LET OP
   - Prijzen schrijf je met een PUNT:  12.95  (niet 12,95)
   - Teksten staan tussen "aanhalingstekens"
   - Achter elke regel en elk blok staat een komma
   - Elke poster heeft een eigen, unieke  id  (kleine letters,
     geen spaties). Dit wordt ook het webadres van de poster.

   STIJLEN waaruit je kunt kiezen:
   "Abstract", "Botanisch", "Natuur", "Modern", "Minimalistisch"

   LIJN is de collectie waar de poster bij hoort. De lijnen met hun
   uitleg staan hieronder bij  lijnen.

   populair: true  ->  staat op de homepage bij "Populair"
   nieuw: true     ->  staat op de homepage bij "Nieuw"
   (de eerste vier worden daar getoond)
   ================================================================== */

const instellingen = {
  // De link van je formulierdienst (zie HANDLEIDING.md, stap 6).
  // Is dit leeg, dan worden berichten NIET verstuurd.
  formulierLink: "https://formspree.io/f/xpprnvra",

  // Verkoopprijzen voor alle posters.
  prijzen: {
    los:   { A4: 9.95,  A3: 11.95, A2: 16.50 },
    lijst: { A4: 31.95, A3: 37.50, A2: 56.50 },
  },

  // Verzendkosten die de klant betaalt: één keer het hoogste bedrag uit
  // "eerste", plus per extra poster het bedrag uit "extra".
  verzendkosten: {
    eerste: { los: { A4: 3.45, A3: 6.45, A2: 6.45 }, lijst: { A4: 5.45, A3: 6.45, A2: 12.95 } },
    extra:  { los: { A4: 1.00, A3: 2.00, A2: 2.00 }, lijst: { A4: 1.00, A3: 2.00, A2: 4.00 } },
  },

  // Levertijd na betaling. Staat op de productpagina en in het mandje.
  levertijd: "4 tot 8 werkdagen",

  // Dit staat op de productpagina onder de knop.
  tekstLos: "Je ontvangt de poster zonder lijst.",
  tekstLijst: "Ingelijst in een zwarte lijst, met ophangsysteem.",
};

// Je collecties, in de volgorde waarin ze in de winkel staan.
const lijnen = [
  {
    naam: "Warm mid-century",
    tekst: "Organische vormen, heldere lijnen en warme aardetinten. Geïnspireerd op het interieur van de jaren vijftig en zestig.",
    sfeer: "afbeeldingen/interieur/hero-klein.webp",
    sfeerTekst: "Drie ingelijste posters boven een lichte bank",
  },
  {
    naam: "Schemer",
    tekst: "Dieren, bos en kust in linosnede-stijl, met donkere inkt, uitgesneden lijnen en een rand van papier.",
    sfeer: "afbeeldingen/interieur/schemer.webp",
    sfeerTekst: "Vier ingelijste posters op een plank tegen een donkere muur",
  },
];

const posters = [

  {
    id: "stille-reiger",
    naam: "Stille reiger",
    lijn: "Warm mid-century",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/stille-reiger.webp",
    beschrijving: "Een reiger op één poot in ondiep water, voor een grote zon in terracotta. Achter de vogel buigen drie rietstengels mee.",
    populair: true,
    nieuw: false,
  },

  {
    id: "nazomer",
    naam: "Nazomer",
    lijn: "Warm mid-century",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/nazomer.webp",
    beschrijving: "Een donkere tak met zeven bladeren voor ronde vormen in terracotta en zand, als planten in laag avondlicht.",
    populair: true,
    nieuw: false,
  },

  {
    id: "meander",
    naam: "Meander",
    lijn: "Warm mid-century",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/meander.webp",
    beschrijving: "Vijf banen stromen als een rivier van boven naar beneden. Ronde vormen liggen er als stenen langs de oever.",
    populair: true,
    nieuw: false,
  },

  {
    id: "leeshoek",
    naam: "Leeshoek",
    lijn: "Warm mid-century",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/leeshoek.webp",
    beschrijving: "Een zwarte fauteuil met bruine armleuningen onder een hanglamp. Voor een plek waar je graag blijft zitten.",
    populair: true,
    nieuw: false,
  },

  {
    id: "late-vijgen",
    naam: "Late vijgen",
    lijn: "Warm mid-century",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/late-vijgen.webp",
    beschrijving: "Een donkere, hele vijg achter een opengesneden vijg vol zaadjes. Een groot beeld voor de keuken of eetkamer.",
    populair: false,
    nieuw: false,
  },

  {
    id: "maantoren",
    naam: "Maantoren",
    lijn: "Warm mid-century",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/maantoren.webp",
    beschrijving: "Bogen, een schaal en een kegel, in evenwicht gestapeld onder een volle maan. De donkerste poster uit de collectie.",
    populair: false,
    nieuw: false,
  },

  {
    id: "klaproos",
    naam: "Klaproos",
    lijn: "Warm mid-century",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/klaproos.webp",
    beschrijving: "Een klaproos in terracotta en diepbruin, met een zaaddoos op een lange steel ernaast.",
    populair: false,
    nieuw: false,
  },

  {
    id: "middagzon",
    naam: "Middagzon",
    lijn: "Warm mid-century",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/middagzon.webp",
    beschrijving: "Een trap langs een terracotta muur, met een boog in de schaduw en een schuine baan zonlicht.",
    populair: false,
    nieuw: false,
  },

  {
    id: "twee-kommen",
    naam: "Twee kommen",
    lijn: "Warm mid-century",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/twee-kommen.webp",
    beschrijving: "Een grote zwarte kom en een kleine in terracotta, samen op tafel voor een ronde nis.",
    populair: false,
    nieuw: false,
  },

  {
    id: "op-de-heuvel",
    naam: "Op de heuvel",
    lijn: "Warm mid-century",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/op-de-heuvel.webp",
    beschrijving: "Een boom met platte kronen op een heuvel. Een licht pad slingert ernaartoe.",
    populair: false,
    nieuw: false,
  },

  {
    id: "nachtuil",
    naam: "Nachtuil",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/nachtuil.webp",
    beschrijving: "Een uil met grote ogen op een tak, recht voor de volle maan. Hij kijkt je aan, waar je ook staat.",
    populair: false,
    nieuw: true,
  },

  {
    id: "in-het-gras",
    naam: "In het gras",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/in-het-gras.webp",
    beschrijving: "Een haas zit rechtop in het hoge gras, oren omhoog, met een lage zon achter zich.",
    populair: false,
    nieuw: true,
  },

  {
    id: "voor-de-wind",
    naam: "Voor de wind",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/voor-de-wind.webp",
    beschrijving: "Een houten zeilboot met volle zeilen op een donkere zee. De zon straalt over de hele lucht.",
    populair: false,
    nieuw: true,
  },

  {
    id: "slapende-vos",
    naam: "Slapende vos",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/slapende-vos.webp",
    beschrijving: "Een vos ligt opgerold te slapen, met de staart om zich heen. Een rustige poster voor de slaapkamer.",
    populair: false,
    nieuw: true,
  },

  {
    id: "lichtbaken",
    naam: "Lichtbaken",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/lichtbaken.webp",
    beschrijving: "Een vuurtoren op een rots. Twee lichtbundels snijden door de nacht.",
    populair: false,
    nieuw: false,
  },

  {
    id: "hoogzomer",
    naam: "Hoogzomer",
    lijn: "Schemer",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/hoogzomer.webp",
    beschrijving: "Een grote zonnebloem in oker en bruin, met honderden kleine pitten tegen een donkere achtergrond.",
    populair: false,
    nieuw: false,
  },

  {
    id: "drie-vissen",
    naam: "Drie vissen",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/drie-vissen.webp",
    beschrijving: "Drie vissen met getekende schubben in zacht groen water. De middelste zwemt de andere kant op.",
    populair: false,
    nieuw: false,
  },

  {
    id: "herfstgrond",
    naam: "Herfstgrond",
    lijn: "Schemer",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/herfstgrond.webp",
    beschrijving: "Drie paddenstoelen in het donker, met stippen op de hoed en fijne lijnen eronder.",
    populair: false,
    nieuw: false,
  },

  {
    id: "winterbos",
    naam: "Winterbos",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/winterbos.webp",
    beschrijving: "Dennen in de sneeuw onder een bleke winterzon, met heuvels op de achtergrond.",
    populair: false,
    nieuw: false,
  },

  {
    id: "eerste-zwaluwen",
    naam: "Eerste zwaluwen",
    lijn: "Schemer",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/eerste-zwaluwen.webp",
    beschrijving: "Drie zwaluwen in een okergele avondlucht, hoog boven het veld.",
    populair: false,
    nieuw: false,
  },

];
