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

   populair: true  ->  staat op de homepage bij "Populair"
   nieuw: true     ->  staat op de homepage bij "Nieuw"
   (de eerste vier worden daar getoond)

   teKoop: false   ->  wel te zien, maar niet te bestellen
   teKoop: true    ->  te bestellen (ook als je de regel weglaat)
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

  // Dit staat op de productpagina onder de knop.
  tekstLos: "Je ontvangt de poster zonder lijst.",
  tekstNietTeKoop: "Dit ontwerp is niet te koop. Nieuwe posters volgen binnenkort.",
  tekstLijst: "Ingelijst in een zwarte lijst, met ophangsysteem.",
};

const posters = [

  {
    id: "penseelstreek",
    naam: "Penseelstreek",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/penseelstreek.webp",
    beschrijving: "Eén ronde beweging met een droge kwast, gedragen door een brede baan zand. De haren van de kwast blijven zichtbaar tot waar de verf opraakt.",
    populair: true,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "mistbergen",
    naam: "Mistbergen",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/mistbergen.webp",
    beschrijving: "Acht bergruggen die langzaam oplossen in de ochtendmist. Van bijna zwart op de voorgrond tot warm beige aan de horizon.",
    populair: true,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "olijftak",
    naam: "Olijftak",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/olijftak.webp",
    beschrijving: "Een olijftak met rijpe vruchten, getekend als in een oud botanisch handboek. Gedempt groen op een crèmekleurige achtergrond.",
    populair: true,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "trappenhuis",
    naam: "Trappenhuis",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/trappenhuis.webp",
    beschrijving: "Laag zonlicht op een lichte muur, een trap en een donkere boog. Architectuur teruggebracht tot een paar vlakken.",
    populair: false,
    nieuw: true,
    teKoop: false,
  },

  {
    id: "maanlicht",
    naam: "Maanlicht",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/maanlicht.webp",
    beschrijving: "Volle maan boven een kalme zee. Een donkere poster die rust brengt en mooi uitkomt op een lichte muur.",
    populair: false,
    nieuw: true,
    teKoop: false,
  },

  {
    id: "ginkgo",
    naam: "Ginkgo",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/ginkgo.webp",
    beschrijving: "Drie ginkgobladeren in goudbruin, kastanje en zand. De fijne nerven zie je pas als je dichterbij komt.",
    populair: false,
    nieuw: true,
    teKoop: false,
  },

  {
    id: "stille-vormen",
    naam: "Stille vormen",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/stille-vormen.webp",
    beschrijving: "Een boog, een zon en twee bladvormen boven golvende aarde. Warme kleuren met de zachte korrel van zeefdruk.",
    populair: false,
    nieuw: true,
    teKoop: false,
  },

  {
    id: "een-lijn",
    naam: "Eén lijn",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/een-lijn.webp",
    beschrijving: "Een vaas met een bloem, getekend met zo min mogelijk lijnen. Meer heeft deze poster niet nodig.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "ritme",
    naam: "Ritme",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/ritme.webp",
    beschrijving: "Cirkels, halve cirkels en kwarten in een vast raster. Een grafisch patroon met een knipoog naar het midden van de vorige eeuw.",
    populair: true,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "varenblad",
    naam: "Varenblad",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/varenblad.webp",
    beschrijving: "Lichte varens op diep donkerbruin, geïnspireerd op vroege fotogrammen waarbij planten direct op papier werden belicht.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "duinen",
    naam: "Duinen",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/duinen.webp",
    beschrijving: "Strijklicht over zand, met ribbels die door de wind zijn getrokken. Weids, warm en stil.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "horizon",
    naam: "Horizon",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/horizon.webp",
    beschrijving: "Een ondergaande zon op een strakke lijn. Twee vlakken, één vorm en veel ruimte.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "evenwicht",
    naam: "Evenwicht",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/evenwicht.webp",
    beschrijving: "Vijf gestapelde stenen die elkaar precies in balans houden. Aardetinten op gebroken wit.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "bogen",
    naam: "Bogen",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/bogen.webp",
    beschrijving: "Bogen in bogen, van donkerbruin naar zand. Een krachtige vorm die ook van een afstand overeind blijft.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "pluimgras",
    naam: "Pluimgras",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/pluimgras.webp",
    beschrijving: "Vijf gedroogde pluimen, haar voor haar getekend. Zacht van kleur en makkelijk te combineren.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

  {
    id: "stilleven",
    naam: "Stilleven",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/stilleven.webp",
    beschrijving: "Een donkere vaas, een kom en drie gedroogde bloemen in laat middaglicht.",
    populair: false,
    nieuw: false,
    teKoop: false,
  },

];
