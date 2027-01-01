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
  tekstLijst: "Ingelijst in een zwarte lijst, met ophangsysteem.",
};

const posters = [

  {
    id: "stille-reiger",
    naam: "Stille reiger",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/stille-reiger.webp",
    beschrijving: "Een reiger op één poot in ondiep water, voor een grote zon in terracotta. Achter de vogel buigen drie rietstengels mee.",
    populair: true,
    nieuw: false,
  },

  {
    id: "nazomer",
    naam: "Nazomer",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/nazomer.webp",
    beschrijving: "Een donkere tak met zeven bladeren voor ronde vormen in terracotta en zand, als planten in laag avondlicht.",
    populair: true,
    nieuw: false,
  },

  {
    id: "meander",
    naam: "Meander",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/meander.webp",
    beschrijving: "Vijf banen stromen als een rivier van boven naar beneden. Ronde vormen liggen er als stenen langs de oever.",
    populair: true,
    nieuw: false,
  },

  {
    id: "leeshoek",
    naam: "Leeshoek",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/leeshoek.webp",
    beschrijving: "Een zwarte fauteuil met bruine armleuningen onder een hanglamp. Voor een plek waar je graag blijft zitten.",
    populair: true,
    nieuw: false,
  },

  {
    id: "late-vijgen",
    naam: "Late vijgen",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/late-vijgen.webp",
    beschrijving: "Een donkere, hele vijg achter een opengesneden vijg vol zaadjes. Een groot beeld voor de keuken of eetkamer.",
    populair: false,
    nieuw: true,
  },

  {
    id: "maantoren",
    naam: "Maantoren",
    stijl: "Abstract",
    afbeelding: "afbeeldingen/posters/maantoren.webp",
    beschrijving: "Bogen, een schaal en een kegel, in evenwicht gestapeld onder een volle maan. De donkerste poster uit de collectie.",
    populair: false,
    nieuw: true,
  },

  {
    id: "klaproos",
    naam: "Klaproos",
    stijl: "Botanisch",
    afbeelding: "afbeeldingen/posters/klaproos.webp",
    beschrijving: "Een klaproos in terracotta en diepbruin, met een zaaddoos op een lange steel ernaast.",
    populair: false,
    nieuw: true,
  },

  {
    id: "middagzon",
    naam: "Middagzon",
    stijl: "Modern",
    afbeelding: "afbeeldingen/posters/middagzon.webp",
    beschrijving: "Een trap langs een terracotta muur, met een boog in de schaduw en een schuine baan zonlicht.",
    populair: false,
    nieuw: true,
  },

  {
    id: "twee-kommen",
    naam: "Twee kommen",
    stijl: "Minimalistisch",
    afbeelding: "afbeeldingen/posters/twee-kommen.webp",
    beschrijving: "Een grote zwarte kom en een kleine in terracotta, samen op tafel voor een ronde nis.",
    populair: false,
    nieuw: false,
  },

  {
    id: "op-de-heuvel",
    naam: "Op de heuvel",
    stijl: "Natuur",
    afbeelding: "afbeeldingen/posters/op-de-heuvel.webp",
    beschrijving: "Een boom met platte kronen op een heuvel. Een licht pad slingert ernaartoe.",
    populair: false,
    nieuw: false,
  },

];
