# Handleiding POSTIQ

Je beheert de hele winkel met één bestand: **`producten.js`**. Alles kan gewoon in je browser op github.com; je hoeft niets te installeren.

Na elke wijziging staat de nieuwe versie binnen een paar minuten online op https://postiq.github.io/. Zie je nog de oude versie? Ververs dan met Ctrl + F5 (Mac: Cmd + Shift + R).

## 1. Iets wijzigen (naam, prijs, beschrijving)

1. Open `producten.js` op GitHub en klik rechtsboven op het potlood.
2. Pas de tekst tussen de aanhalingstekens aan.
3. Klik op **Commit changes** en bevestig.

Een product ziet er zo uit:

```js
{
  id: "nazomer",
  naam: "Nazomer",
  lijn: "Warm mid-century",
  stijl: "Botanisch",
  afbeelding: "afbeeldingen/posters/nazomer.webp",
  beschrijving: "Een donkere tak voor ronde vormen.",
  populair: true,
  nieuw: false,
},
```

Let op deze drie dingen:

- Prijzen met een **punt**: `12.95`, niet `12,95`.
- Laat de aanhalingstekens en de komma's aan het eind staan. Gebruik binnen een tekst geen dubbele aanhalingstekens (`"`).
- **Prijzen en verzendkosten** staan één keer bovenin `producten.js` en gelden voor alle posters. `los` is de poster zonder lijst, `lijst` is met zwarte lijst.
- Wil je voor één poster een andere prijs? Zet dan in dat productblok een extra regel, bijvoorbeeld `prijzen: { los: { A4: 12.95, A3: 14.95, A2: 19.95 } },`.
- Verandert Fotofabriek de prijzen of verzendtarieven? Pas dan ook jouw bedragen aan, anders verdwijnt je winst.

## 2. Je eigen poster toevoegen

**Afbeelding klaarmaken**

- Alleen het ontwerp zelf, zonder lijst of achtergrond.
- Staand, in A-verhouding, bijvoorbeeld **1200 × 1697 pixels**.
- JPG, PNG of WebP, liefst kleiner dan 500 KB. Verkleinen kan gratis op squoosh.app.
- Bestandsnaam met kleine letters en zonder spaties: `mijn-poster.jpg`.

Zet nooit je originele drukbestand online, want bezoekers kunnen afbeeldingen downloaden.

**Uploaden**

1. Open op GitHub de map `afbeeldingen/posters`.
2. Klik op **Add file → Upload files**, sleep je afbeelding erin en klik op **Commit changes**.

**In de winkel zetten**

1. Open `producten.js` en klik op het potlood.
2. Kopieer een heel productblok, van `{` tot en met `},`, en plak het boven een ander blok.
3. Geef het een nieuwe, unieke `id` en vul de rest in. Bij `afbeelding` zet je `afbeeldingen/posters/mijn-poster.jpg`.
4. Klik op **Commit changes**.

De productpagina, de filters en de foto van je poster in de kamer worden automatisch gemaakt.

## 3. Een afbeelding vervangen

Upload de nieuwe afbeelding (zie stap 2) en zet de nieuwe bestandsnaam bij `afbeelding`. Hoofdletters en `.jpg` of `.webp` moeten precies kloppen.

## 4. Een poster verwijderen

Verwijder in `producten.js` het hele blok, van `{` tot en met `},`.

## 5. Homepage en volgorde

- `lijn` is de collectie van de poster. De namen en uitleg van je lijnen staan in `producten.js` bij `lijnen`. Schrijf de naam op beide plekken precies hetzelfde. De teksten over de lijnen op de homepage staan in `index.html`.
- `populair: true` zet een poster bij "Populair", `nieuw: true` bij "Nieuw". De eerste vier worden getoond.
- De volgorde in `producten.js` is de volgorde in de winkel.
- De sfeerfoto's staan in `afbeeldingen/interieur`. Je vervangt ze door een eigen foto met **dezelfde bestandsnaam** te uploaden. Vervang ook de versie met `-klein` in de naam. Laat de bestanden die met `kamer-` beginnen staan: daar worden je posters automatisch in geplaatst.

## 6. Het contactformulier aansluiten

Het formulier verstuurt pas berichten als je het koppelt. Ook bestelaanvragen uit het winkelmandje gaan via dit formulier.

1. Maak een gratis account op https://formspree.io met het e-mailadres waarop je berichten wilt ontvangen.
2. Maak een nieuw formulier en kopieer de link. Die lijkt op `https://formspree.io/f/abcdwxyz`.
3. Plak de link bovenin `producten.js` bij `formulierLink: ""`, tussen de aanhalingstekens.
4. Stuur jezelf een testbericht.

## 7. Werkt er iets niet?

Zijn alle posters verdwenen, dan zit er een typefout in `producten.js`. Meestal is het een vergeten komma of aanhalingsteken. Open het bestand op GitHub, klik op **History** en bekijk wat er het laatst is veranderd.
