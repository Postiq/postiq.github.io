/* ==================================================================
   POSTIQ – JOUW PRODUCTEN
   Dit is het enige bestand dat je nodig hebt om je winkel te beheren.

   EEN POSTER TOEVOEGEN
   1. Zet je afbeelding in de map  afbeeldingen/posters
   2. Kopieer hieronder een heel blok, van  {  tot en met  },
   3. Plak het ertussen en pas de teksten aan.

   LET OP
   - Prijzen schrijf je met een PUNT:  12.95  (niet 12,95)
   - Teksten staan tussen "aanhalingstekens"
   - Achter elke regel en elk blok staat een komma
   - Elke poster heeft een eigen, unieke  id  (kleine letters,
     geen spaties). Dit wordt ook het webadres van de poster.

   STIJLEN waaruit je kunt kiezen:
   "Abstract", "Botanisch", "Natuur", "Modern", "Minimalistisch"

   populair: true  ->  staat op de homepage bij "Populair"
   nieuw: true     ->  staat op de homepage bij "Nieuw"
   (de eerste vier worden daar getoond)
   ================================================================== */

const instellingen = {
  // De link van je formulierdienst (zie HANDLEIDING.md, stap 6).
  // Is dit leeg, dan worden berichten NIET verstuurd.
  formulierLink: "https://formspree.io/f/xpprnvra",

  // Dit staat onder elke poster en in het winkelmandje.
  lijstTekst: "De lijst op de foto's is ter inspiratie en wordt niet meegeleverd.",
  verzendTekst: "Exclusief eventuele verzendkosten.",
};

const posters = [

  {
    id: "penseelstreek",
    naam: "Penseelstreek",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/penseelstreek.webp",
    beschrijving: "Eén ronde beweging met een droge kwast, gedragen door een brede baan zand. De haren van de kwast blijven zichtbaar tot waar de verf opraakt.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: true,
    nieuw: false,
  },

  {
    id: "mistbergen",
    naam: "Mistbergen",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/mistbergen.webp",
    beschrijving: "Acht bergruggen die langzaam oplossen in de ochtendmist. Van bijna zwart op de voorgrond tot warm beige aan de horizon.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: true,
    nieuw: false,
  },

  {
    id: "olijftak",
    naam: "Olijftak",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/olijftak.webp",
    beschrijving: "Een olijftak met rijpe vruchten, getekend als in een oud botanisch handboek. Gedempt groen op een crèmekleurige achtergrond.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: true,
    nieuw: false,
  },

  {
    id: "trappenhuis",
    naam: "Trappenhuis",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/trappenhuis.webp",
    beschrijving: "Laag zonlicht op een lichte muur, een trap en een donkere boog. Architectuur teruggebracht tot een paar vlakken.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: true,
  },

  {
    id: "maanlicht",
    naam: "Maanlicht",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/maanlicht.webp",
    beschrijving: "Volle maan boven een kalme zee. Een donkere poster die rust brengt en mooi uitkomt op een lichte muur.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: true,
  },

  {
    id: "ginkgo",
    naam: "Ginkgo",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/ginkgo.webp",
    beschrijving: "Drie ginkgobladeren in goudbruin, kastanje en zand. De fijne nerven zie je pas als je dichterbij komt.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: true,
  },

  {
    id: "stille-vormen",
    naam: "Stille vormen",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/stille-vormen.webp",
    beschrijving: "Een boog, een zon en twee bladvormen boven golvende aarde. Warme kleuren met de zachte korrel van zeefdruk.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: true,
  },

  {
    id: "een-lijn",
    naam: "Eén lijn",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/een-lijn.webp",
    beschrijving: "Een vaas met een bloem, getekend met zo min mogelijk lijnen. Meer heeft deze poster niet nodig.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "ritme",
    naam: "Ritme",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/ritme.webp",
    beschrijving: "Cirkels, halve cirkels en kwarten in een vast raster. Een grafisch patroon met een knipoog naar het midden van de vorige eeuw.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: true,
    nieuw: false,
  },

  {
    id: "varenblad",
    naam: "Varenblad",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/varenblad.webp",
    beschrijving: "Lichte varens op diep donkerbruin, geïnspireerd op vroege fotogrammen waarbij planten direct op papier werden belicht.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "duinen",
    naam: "Duinen",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/duinen.webp",
    beschrijving: "Strijklicht over zand, met ribbels die door de wind zijn getrokken. Weids, warm en stil.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "horizon",
    naam: "Horizon",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/horizon.webp",
    beschrijving: "Een ondergaande zon op een strakke lijn. Twee vlakken, één vorm en veel ruimte.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "evenwicht",
    naam: "Evenwicht",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/evenwicht.webp",
    beschrijving: "Vijf gestapelde stenen die elkaar precies in balans houden. Aardetinten op gebroken wit.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "bogen",
    naam: "Bogen",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/bogen.webp",
    beschrijving: "Bogen in bogen, van donkerbruin naar zand. Een krachtige vorm die ook van een afstand overeind blijft.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "pluimgras",
    naam: "Pluimgras",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/pluimgras.webp",
    beschrijving: "Vijf gedroogde pluimen, haar voor haar getekend. Zacht van kleur en makkelijk te combineren.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

  {
    id: "stilleven",
    naam: "Stilleven",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/stilleven.webp",
    beschrijving: "Een donkere vaas, een kom en drie gedroogde bloemen in laat middaglicht.",
    prijzen: { A4: 12.95, A3: 19.95, A2: 29.95 },
    populair: false,
    nieuw: false,
  },

];
