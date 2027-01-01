/* POSTIQ – werking van de winkel.
   Producten en instellingen staan in producten.js; hier hoef je niets te wijzigen. */
(() => {
  "use strict";

  const STIJLEN = ["Abstract", "Botanisch", "Natuur", "Modern", "Minimalistisch"];
  const MATEN = { A4: "21 × 29,7 cm", A3: "29,7 × 42 cm", A2: "42 × 59,4 cm" };
  // Plek van de lege lijst in elke kamerfoto, in procenten (links, boven, breedte, hoogte)
  const LIJST = {A4: [42.5, 22.571, 15.0, 17.029], A3: [39.357, 19.086, 21.286, 24.057], A2: [34.929, 14.057, 30.143, 34.057]};
  const SLEUTEL = "postiq-mandje";
  const MAX = 20;
  const UITVOERING = { los: "Losse poster", lijst: "Met zwarte lijst" };
  const ADVIES = {
    A4: "A4 staat mooi op een plank of in een groepje.",
    A3: "A3 werkt goed boven een bureau of nachtkastje.",
    A2: "A2 is geschikt voor boven de bank of een lege muur.",
  };

  const lijst = typeof posters !== "undefined" && Array.isArray(posters) ? posters : [];
  const opties = typeof instellingen !== "undefined" ? instellingen : {};
  const kies = (s, in_ = document) => in_.querySelector(s);
  const alle = (s, in_ = document) => [...in_.querySelectorAll(s)];
  const veilig = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const euro = (n) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);
  const zoek = (id) => lijst.find((p) => p.id === id);
  const bedrag = (p, uit, maat) => Number(p.prijzen?.[uit]?.[maat] ?? opties.prijzen?.[uit]?.[maat]) || 0;
  const maten = (p, uit = "los") => Object.keys(MATEN).filter((m) => bedrag(p, uit, m) > 0);
  const uitvoeringen = (p) => Object.keys(UITVOERING).filter((u) => maten(p, u).length);
  const vanaf = (p) => Math.min(...uitvoeringen(p).flatMap((u) => maten(p, u).map((m) => bedrag(p, u, m))));
  const verzend = (soort, uit, maat) => Number(opties.verzendkosten?.[soort]?.[uit]?.[maat]) || 0;
  const link = (p) => `poster.html?id=${encodeURIComponent(p.id)}`;
  const reeksen = typeof lijnen !== "undefined" && Array.isArray(lijnen) ? lijnen : [];
  const slug = (t) => String(t ?? "").toLowerCase().replace(/\s+/g, "-");
  const params = new URLSearchParams(location.search);

  /* ---------- Bouwstenen ---------- */
  const beeld = (p, alt = "", lui = true, klasse = "poster") =>
    `<img class="${klasse}" src="${veilig(p.afbeelding)}" alt="${veilig(alt)}" width="1200" height="1697"${lui ? ' loading="lazy"' : ""}>`;

  const kamer = (p, maat = "A2", klein = true, alt = "", uit = "los") => {
    const [l, t, b, h] = LIJST[maat];
    return `<div class="kamer"><img class="foto" src="afbeeldingen/interieur/kamer-${maat.toLowerCase()}${klein ? "-klein" : ""}.webp" alt="" loading="lazy" width="1400" height="1750"><img class="poster" src="${veilig(p.afbeelding)}" alt="${veilig(alt)}" loading="lazy" style="left:${l}%;top:${t}%;width:${b}%;height:${h}%">${uit === "lijst" ? `<span class="zwarte-lijst" style="left:${l}%;top:${t}%;width:${b}%;height:${h}%"></span>` : ""}</div>`;
  };

  const kaart = (p) => `<li class="kaart">
    <div class="vlak">${beeld(p, `Poster ${p.naam}`)}${kamer(p)}</div>
    <div class="kaart-info">
      <h3><a href="${link(p)}">${veilig(p.naam)}</a></h3>
      <span class="prijs">vanaf ${euro(vanaf(p))}</span>
      <span class="bekijk" aria-hidden="true">Bekijk poster</span>
    </div></li>`;

  /* ---------- Mandje: opslag ---------- */
  const lees = () => {
    try {
      const ruw = JSON.parse(localStorage.getItem(SLEUTEL));
      return (Array.isArray(ruw) ? ruw : [])
        .map((r) => r && { ...r, uit: r.uit || "los" })
        .filter((r) => r && zoek(r.id) && maten(zoek(r.id), r.uit).includes(r.maat))
        .map((r) => ({ id: r.id, uit: r.uit, maat: r.maat, aantal: Math.min(MAX, Math.max(1, parseInt(r.aantal, 10) || 1)) }));
    } catch { return []; }
  };
  let mandje = lees();
  const prijs = (r) => bedrag(zoek(r.id), r.uit, r.maat);
  const subtotaal = () => mandje.reduce((s, r) => s + Math.round(prijs(r) * 100) * r.aantal, 0) / 100;
  const verzending = (regels = mandje) => {
    if (!regels.length) return 0;
    const eerste = (r) => verzend("eerste", r.uit, r.maat), extra = (r) => verzend("extra", r.uit, r.maat);
    const hoogste = Math.max(...regels.map(eerste));
    const gratisExtra = Math.max(...regels.filter((r) => eerste(r) === hoogste).map(extra));
    return Math.round((hoogste - gratisExtra + regels.reduce((s, r) => s + extra(r) * r.aantal, 0)) * 100) / 100;
  };
  const totaal = () => Math.round((subtotaal() + verzending()) * 100) / 100;
  const bewaar = () => {
    try { localStorage.setItem(SLEUTEL, JSON.stringify(mandje)); } catch { /* privévenster: mandje werkt dan alleen op deze pagina */ }
    toon();
  };
  const voegToe = (id, uit, maat) => {
    const r = mandje.find((x) => x.id === id && x.uit === uit && x.maat === maat);
    if (r) r.aantal = Math.min(MAX, r.aantal + 1);
    else mandje.push({ id, uit, maat, aantal: 1 });
    bewaar();
  };

  /* ---------- Mandje: weergave ---------- */
  const regel = (r, i) => {
    const p = zoek(r.id), n = veilig(p.naam);
    return `<li class="regel${r.uit === "lijst" ? " in-lijst" : ""}" data-i="${i}">
      <a class="vlak" href="${link(p)}" tabindex="-1" aria-hidden="true">${beeld(p)}</a>
      <h3><a href="${link(p)}">${n}</a></h3>
      <span class="regel-bedrag">${euro(prijs(r) * r.aantal)}</span>
      <div class="regel-onder">
        <select data-doe="uit" aria-label="Uitvoering van ${n}">${uitvoeringen(p).map((u) => `<option value="${u}"${u === r.uit ? " selected" : ""}>${UITVOERING[u]}</option>`).join("")}</select>
        <select data-doe="maat" aria-label="Formaat van ${n}">${maten(p, r.uit).map((m) => `<option${m === r.maat ? " selected" : ""}>${m}</option>`).join("")}</select>
        <span class="aantal"><button type="button" data-doe="min" aria-label="Eén ${n} minder">−</button><span aria-label="Aantal">${r.aantal}</span><button type="button" data-doe="plus" aria-label="Eén ${n} meer"${r.aantal >= MAX ? " disabled" : ""}>+</button></span>
        <button type="button" class="verwijder" data-doe="weg" aria-label="${n} verwijderen">Verwijderen</button>
      </div></li>`;
  };

  const toon = () => {
    const n = mandje.reduce((s, r) => s + r.aantal, 0);
    toonErbij();
    alle("[data-aantal]").forEach((e) => { e.textContent = n; });
    alle("[data-mandje]").forEach((e) => {
      const lade = e.dataset.mandje === "lade";
      const som = `<dl class="post"><dt>Posters</dt><dd>${euro(subtotaal())}</dd></dl><dl class="post"><dt>Verzendkosten</dt><dd>${euro(verzending())}</dd></dl>${opties.levertijd ? `<dl class="post"><dt>Levertijd na betaling</dt><dd>${veilig(opties.levertijd)}</dd></dl>` : ""}<dl class="som"><dt>Totaal</dt><dd>${euro(totaal())}</dd></dl>`;
      if (!mandje.length) {
        e.className = lade ? "" : "leeg";
        e.innerHTML = lade ? `<p class="lade-kop">Je winkelmandje is leeg.</p>`
          : `<p>Je winkelmandje is nog leeg. Neem gerust de tijd om rond te kijken.</p><a class="knop" href="posters.html">Bekijk collectie</a>`;
        return;
      }
      const regels = `<ul class="regels">${mandje.map(regel).join("")}</ul>`;
      e.className = lade ? "lade-inhoud" : "mandje";
      e.innerHTML = lade
        ? `${regels}<div class="totaal">${som}<a class="knop" href="winkelmandje.html">Naar winkelmandje</a></div>`
        : `${regels}<div class="totaal">${som}<a class="knop" href="contact.html?bestelling=1">Bestelling aanvragen</a><p class="klein zacht">Online betalen is nog niet mogelijk. Je stuurt een aanvraag en betaalt nu niets.</p></div>`;
    });
  };

  // Passende posters onder het winkelmandje
  const toonErbij = () => {
    const vak = kies("[data-erbij]");
    if (!vak) return;
    const stijlen = mandje.map((r) => zoek(r.id).stijl);
    const over = lijst.filter((p) => !mandje.some((r) => r.id === p.id));
    const keuze = [...over.filter((p) => stijlen.includes(p.stijl)), ...over.filter((p) => !stijlen.includes(p.stijl))].slice(0, 4);
    vak.hidden = !mandje.length || !keuze.length;
    if (vak.hidden) return;
    const extra = verzending([...mandje, { uit: "los", maat: "A4", aantal: 1 }]) - verzending();
    kies("[data-erbij-tekst]").textContent = `Een losse A4 erbij kost ${euro(extra)} extra verzending.`;
    kies("[data-erbij-raster]").innerHTML = keuze.map(kaart).join("");
  };

  const wijzig = (e, doe) => {
    const li = e.target.closest(".regel");
    if (!li) return;
    const i = Number(li.dataset.i), r = mandje[i], vak = li.closest("[data-mandje]");
    if (doe === "plus") r.aantal = Math.min(MAX, r.aantal + 1);
    if (doe === "min") r.aantal > 1 ? r.aantal-- : mandje.splice(i, 1);
    if (doe === "weg") mandje.splice(i, 1);
    if (doe === "maat" || doe === "uit") {
      const nieuw = { ...r, [doe]: e.target.value };
      if (!maten(zoek(r.id), nieuw.uit).includes(nieuw.maat)) nieuw.maat = maten(zoek(r.id), nieuw.uit)[0];
      const zelfde = mandje.find((x) => x !== r && x.id === r.id && x.uit === nieuw.uit && x.maat === nieuw.maat);
      if (zelfde) { zelfde.aantal = Math.min(MAX, zelfde.aantal + r.aantal); mandje.splice(i, 1); }
      else Object.assign(r, nieuw);
    }
    bewaar();
    // Toetsenbordfocus behouden na het opnieuw tekenen
    (kies(`.regel[data-i="${Math.min(i, mandje.length - 1)}"] [data-doe="${doe}"]`, vak) || kies("a,button", vak))?.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-doe]");
    if (b) wijzig(e, b.dataset.doe);
  });
  document.addEventListener("change", (e) => { if (e.target.matches("select[data-doe]")) wijzig(e, e.target.dataset.doe); });
  addEventListener("storage", (e) => { if (e.key === SLEUTEL) { mandje = lees(); toon(); } });
  addEventListener("pageshow", (e) => { if (e.persisted) { mandje = lees(); toon(); } });

  const openLade = () => {
    let d = kies(".lade");
    if (!d) {
      document.body.insertAdjacentHTML("beforeend", `<dialog class="lade" aria-labelledby="lade-titel"><div class="lade-kop"><h2 id="lade-titel">Toegevoegd</h2><button type="button" data-sluit>Verder winkelen</button></div><div data-mandje="lade" style="display:contents"></div></dialog>`);
      d = kies(".lade");
      d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-sluit]")) d.close(); });
    }
    toon();
    d.showModal();
  };

  /* ---------- Menu op mobiel ---------- */
  const knop = kies(".menu-knop"), menu = kies(".menu");
  const zetMenu = (open) => {
    menu.classList.toggle("open", open);
    knop.setAttribute("aria-expanded", open);
    knop.textContent = open ? "Sluiten" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };
  knop?.addEventListener("click", () => zetMenu(!menu.classList.contains("open")));
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu?.classList.contains("open")) { zetMenu(false); knop.focus(); } });
  matchMedia("(min-width:761px)").addEventListener("change", () => zetMenu(false));

  /* ---------- Homepage ---------- */
  alle("[data-raster]").forEach((e) => {
    e.innerHTML = lijst.filter((p) => p[e.dataset.raster]).slice(0, 4).map(kaart).join("");
  });
  const stijlBeeld = kies("[data-stijlbeeld]");
  if (stijlBeeld) {
    const voorbeeld = (s) => lijst.find((p) => p.stijl === s);
    const start = voorbeeld("Botanisch") || lijst[0];
    if (start) stijlBeeld.innerHTML = kamer(start, "A2", false);
    alle("[data-stijl]").forEach((a) => {
      const toonStijl = () => { const p = voorbeeld(a.dataset.stijl); if (p) kies(".poster", stijlBeeld).src = p.afbeelding; };
      a.addEventListener("pointerenter", toonStijl);
      a.addEventListener("focus", toonStijl);
    });
  }

  /* ---------- Winkelpagina ---------- */
  const winkel = kies("[data-winkel]");
  if (winkel) {
    let stijl = STIJLEN.find((s) => s.toLowerCase() === params.get("stijl")) || "";
    let lijn = reeksen.find((l) => slug(l.naam) === params.get("lijn"))?.naam || "";
    const filters = kies(".filters"), sorteer = kies("#sorteer"), titel = kies("h1");
    filters.innerHTML = ["", ...STIJLEN].map((s) => `<button type="button" data-filter="${s}">${s || "Alles"}</button>`).join("");
    const teken = () => {
      let set = lijst.filter((p) => (!stijl || p.stijl === stijl) && (!lijn || p.lijn === lijn));
      if (sorteer.value === "nieuw") set.sort((a, b) => !!b.nieuw - !!a.nieuw);
      if (sorteer.value === "naam") set.sort((a, b) => a.naam.localeCompare(b.naam, "nl"));
      if (sorteer.value === "prijs") set.sort((a, b) => vanaf(a) - vanaf(b));
      const rooster = (groep, l) => {
        const kaarten = groep.map(kaart);
        if (l?.sfeer && groep.length > 6) kaarten.splice(4, 0, `<li class="sfeer"><img src="${veilig(l.sfeer)}" alt="${veilig(l.sfeerTekst)}" loading="lazy"></li>`);
        return `<ul class="raster groot">${kaarten.join("")}</ul>`;
      };
      const perLijn = reeksen.map((l) => [l, set.filter((p) => p.lijn === l.naam)]).filter(([, groep]) => groep.length);
      const rest = set.filter((p) => !reeksen.some((l) => l.naam === p.lijn));
      winkel.innerHTML = sorteer.value || !perLijn.length
        ? `<h2 class="onzichtbaar">Posters</h2>${rooster(set)}`
        : perLijn.map(([l, groep]) => `<div class="collectie"><h2${lijn ? ' class="onzichtbaar"' : ""}>${veilig(l.naam)}</h2><p>${veilig(l.tekst)}</p></div>${rooster(groep, l)}`).join("")
          + (rest.length ? `<div class="collectie"><h2>Meer posters</h2></div>${rooster(rest)}` : "");
      titel.textContent = stijl || lijn || "Alle posters";
      kies("[data-status]").textContent = lijst.length ? `${set.length} ${set.length === 1 ? "poster" : "posters"}` : "";
      kies("[data-geen]").hidden = set.length > 0;
      kies("[data-geen]").textContent = lijst.length ? "In deze stijl zijn er nu geen posters." : "De posters kunnen nu niet worden geladen. Probeer het later opnieuw.";
      alle("button", filters).forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === stijl && !(lijn && !stijl)));
    };
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      stijl = b.dataset.filter;
      lijn = "";
      history.replaceState(null, "", stijl ? `?stijl=${stijl.toLowerCase()}` : location.pathname);
      teken();
    });
    sorteer.addEventListener("change", teken);
    teken();
  }

  /* ---------- Productpagina ---------- */
  const product = kies("[data-product]");
  if (product) {
    const p = zoek(params.get("id"));
    if (!p) {
      product.className = "breed leeg winkelkop";
      product.innerHTML = `<h1>Poster niet gevonden</h1><p style="margin-top:24px">Deze poster bestaat niet of is niet meer beschikbaar.</p><a class="knop" href="posters.html">Bekijk collectie</a>`;
    } else {
      const uits = uitvoeringen(p);
      let uit = uits[0], maat = maten(p, uit).includes("A3") ? "A3" : maten(p, uit)[0], weergave = "poster";
      document.title = `${p.naam} – POSTIQ`;
      kies('meta[name="description"]').content = p.beschrijving;
      kies("[data-kruimel]").innerHTML = `<a href="posters.html">Alle posters</a> / <a href="posters.html?stijl=${veilig(p.stijl.toLowerCase())}">${veilig(p.stijl)}</a>`;
      product.innerHTML = `
        <div class="galerij"><div class="miniaturen"></div><div class="podium"></div></div>
        <div class="productinfo">
          <h1>${veilig(p.naam)}</h1>
          <p class="productprijs" aria-live="polite"><span data-prijs></span><span class="klein zacht" data-verzend></span></p>
          <p>${veilig(p.beschrijving)}</p>
          <form><fieldset class="maten"><legend>Uitvoering</legend>
            <div class="maten-rij twee">${uits.map((u) => `<label><input type="radio" name="uit" value="${u}"${u === uit ? " checked" : ""}><b>${UITVOERING[u]}</b><span>vanaf ${euro(Math.min(...maten(p, u).map((x) => bedrag(p, u, x))))}</span></label>`).join("")}</div>
          </fieldset><fieldset class="maten"><legend>Formaat</legend><button type="button" class="in-kamer">Bekijk in de kamer</button>
            <div class="maten-rij" data-maten></div>
            <p class="klein zacht" data-advies></p>
          </fieldset><button class="knop">Toevoegen aan winkelmandje</button></form>
          <p class="klein zacht" data-levering></p>
        </div>`;
      const podium = kies(".podium"), mini = kies(".miniaturen");
      mini.innerHTML = [["poster", "Poster"], ["kamer", "In de kamer"], ["detail", "Detail"]].map(([w, t]) => `<button type="button" data-weergave="${w}" aria-label="${t}"></button>`).join("");
      kies('[data-weergave="poster"]').innerHTML = `<div class="vlak">${beeld(p)}</div>`;
      kies('[data-weergave="detail"]').innerHTML = `<div class="vlak">${beeld(p, "", true, "detail")}</div>`;
      const werkBij = () => {
        const m = maten(p, uit);
        if (!m.includes(maat)) maat = m[0];
        kies("[data-maten]").innerHTML = m.map((x) => `<label><input type="radio" name="maat" value="${x}"${x === maat ? " checked" : ""}><b>${x}</b><span>${MATEN[x]}</span></label>`).join("");
        kies("[data-prijs]").textContent = euro(bedrag(p, uit, maat));
        kies("[data-verzend]").textContent = `+ ${euro(verzend("eerste", uit, maat))} verzendkosten`;
        kies("[data-advies]").textContent = ADVIES[maat];
        kies("[data-levering]").textContent = `${uit === "lijst" ? opties.tekstLijst : opties.tekstLos}${opties.levertijd ? ` Levertijd: ${opties.levertijd} na betaling.` : ""}`;
        product.classList.toggle("ingelijst", uit === "lijst");
        kies('[data-weergave="kamer"]').innerHTML = kamer(p, maat, true, "", uit);
        podium.innerHTML = weergave === "poster" ? beeld(p, `Poster ${p.naam}`, false)
          : weergave === "detail" ? beeld(p, `Detail van poster ${p.naam}`, false, "detail")
          : kamer(p, maat, false, `Poster ${p.naam} op ${maat} in een interieur`, uit);
        alle("button", mini).forEach((b) => b.setAttribute("aria-pressed", b.dataset.weergave === weergave));
      };
      mini.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { weergave = b.dataset.weergave; werkBij(); } });
      kies(".in-kamer").addEventListener("click", () => { weergave = "kamer"; werkBij(); podium.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
      kies("form", product).addEventListener("change", (e) => {
        if (e.target.name === "uit") uit = e.target.value; else maat = e.target.value;
        werkBij();
        kies(`input[name="${e.target.name}"]:checked`, product).focus({ preventScroll: true });
      });
      kies("form", product).addEventListener("submit", (e) => { e.preventDefault(); voegToe(p.id, uit, maat); openLade(); });
      werkBij();
      const past = (x) => (x.lijn === p.lijn ? 2 : 0) + (x.stijl === p.stijl ? 1 : 0);
      const meer = lijst.filter((x) => x !== p).sort((a, b) => past(b) - past(a)).slice(0, 4);
      kies("[data-meer]").innerHTML = meer.map(kaart).join("");
      kies("[data-meer-sectie]").hidden = !meer.length;
    }
  }

  /* ---------- Contact ---------- */
  const form = kies("[data-contact]");
  if (form) {
    const status = kies(".status"), bericht = form.elements.bericht;
    if (params.has("bestelling") && mandje.length) {
      kies("h1").textContent = "Bestelling aanvragen";
      kies("[data-inleiding]").textContent = "Je bestelling staat al in het bericht. Vul je naam, e-mailadres en bezorgadres in en verstuur de aanvraag. Je betaalt nu nog niets.";
      bericht.value = `Ik wil graag bestellen:\n${mandje.map((r) => `${r.aantal} × ${zoek(r.id).naam}, ${r.maat}, ${UITVOERING[r.uit].toLowerCase()} (${euro(prijs(r) * r.aantal)})`).join("\n")}\nVerzendkosten: ${euro(verzending())}\nTotaal: ${euro(totaal())}\n\nBezorgadres:\n`;
      bericht.rows = mandje.length + 8;
    }
    const controleer = (v) => {
      const leeg = !v.value.trim();
      const tekst = leeg ? { naam: "Vul je naam in.", email: "Vul je e-mailadres in.", bericht: "Schrijf een bericht." }[v.name]
        : v.name === "email" && !/^\S+@\S+\.\S{2,}$/.test(v.value.trim()) ? "Dit e-mailadres klopt niet. Voorbeeld: naam@voorbeeld.nl" : "";
      v.setAttribute("aria-invalid", !!tekst);
      kies(`#fout-${v.name}`).textContent = tekst;
      return !tekst;
    };
    const velden = ["naam", "email", "bericht"].map((n) => form.elements[n]);
    velden.forEach((v) => v.addEventListener("input", () => { if (v.getAttribute("aria-invalid") === "true") controleer(v); }));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.textContent = "";
      const fout = velden.filter((v) => !controleer(v));
      if (fout.length) return fout[0].focus();
      if (!/^https:\/\//.test(opties.formulierLink || "")) {
        status.textContent = "Je bericht is niet verstuurd. Dit formulier is nog niet in gebruik.";
        return;
      }
      const b = kies("button", form);
      b.disabled = true; b.textContent = "Versturen…";
      try {
        const r = await fetch(opties.formulierLink, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = "Bedankt, je bericht is verstuurd.";
      } catch {
        status.textContent = "Het versturen is niet gelukt. Je tekst staat er nog; probeer het zo opnieuw.";
      }
      b.disabled = false; b.textContent = "Versturen";
    });
  }

  toon();
})();
