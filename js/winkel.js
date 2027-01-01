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

  const lijst = typeof posters !== "undefined" && Array.isArray(posters) ? posters : [];
  const opties = typeof instellingen !== "undefined" ? instellingen : {};
  const kies = (s, in_ = document) => in_.querySelector(s);
  const alle = (s, in_ = document) => [...in_.querySelectorAll(s)];
  const veilig = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const euro = (n) => new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(n);
  const zoek = (id) => lijst.find((p) => p.id === id);
  const maten = (p) => Object.keys(MATEN).filter((m) => Number(p.prijzen?.[m]) > 0);
  const vanaf = (p) => Math.min(...maten(p).map((m) => Number(p.prijzen[m])));
  const link = (p) => `poster.html?id=${encodeURIComponent(p.id)}`;
  const params = new URLSearchParams(location.search);

  /* ---------- Bouwstenen ---------- */
  const beeld = (p, alt = "", lui = true, klasse = "poster") =>
    `<img class="${klasse}" src="${veilig(p.afbeelding)}" alt="${veilig(alt)}" width="1200" height="1697"${lui ? ' loading="lazy"' : ""}>`;

  const kamer = (p, maat = "A2", klein = true, alt = "") => {
    const [l, t, b, h] = LIJST[maat];
    return `<div class="kamer"><img class="foto" src="afbeeldingen/interieur/kamer-${maat.toLowerCase()}${klein ? "-klein" : ""}.webp" alt="" loading="lazy" width="1400" height="1750"><img class="poster" src="${veilig(p.afbeelding)}" alt="${veilig(alt)}" loading="lazy" style="left:${l}%;top:${t}%;width:${b}%;height:${h}%"></div>`;
  };

  const kaart = (p) => `<li class="kaart">
    <div class="vlak">${beeld(p, `Poster ${p.naam}`)}${kamer(p)}</div>
    <div class="kaart-info">
      <h3><a href="${link(p)}">${veilig(p.naam)}</a></h3>
      <span class="prijs">${maten(p).length > 1 ? "vanaf " : ""}${euro(vanaf(p))}</span>
      <span class="bekijk" aria-hidden="true">Bekijk poster</span>
    </div></li>`;

  /* ---------- Mandje: opslag ---------- */
  const lees = () => {
    try {
      const ruw = JSON.parse(localStorage.getItem(SLEUTEL));
      return (Array.isArray(ruw) ? ruw : [])
        .filter((r) => r && zoek(r.id) && maten(zoek(r.id)).includes(r.maat))
        .map((r) => ({ id: r.id, maat: r.maat, aantal: Math.min(MAX, Math.max(1, parseInt(r.aantal, 10) || 1)) }));
    } catch { return []; }
  };
  let mandje = lees();
  const prijs = (r) => Number(zoek(r.id).prijzen[r.maat]);
  const totaal = () => mandje.reduce((s, r) => s + Math.round(prijs(r) * 100) * r.aantal, 0) / 100;
  const bewaar = () => {
    try { localStorage.setItem(SLEUTEL, JSON.stringify(mandje)); } catch { /* privévenster: mandje werkt dan alleen op deze pagina */ }
    toon();
  };
  const voegToe = (id, maat) => {
    const r = mandje.find((x) => x.id === id && x.maat === maat);
    if (r) r.aantal = Math.min(MAX, r.aantal + 1);
    else mandje.push({ id, maat, aantal: 1 });
    bewaar();
  };

  /* ---------- Mandje: weergave ---------- */
  const regel = (r, i) => {
    const p = zoek(r.id), n = veilig(p.naam);
    return `<li class="regel" data-i="${i}">
      <a class="vlak" href="${link(p)}" tabindex="-1" aria-hidden="true">${beeld(p)}</a>
      <h3><a href="${link(p)}">${n}</a></h3>
      <span class="regel-bedrag">${euro(prijs(r) * r.aantal)}</span>
      <div class="regel-onder">
        <select data-doe="maat" aria-label="Formaat van ${n}">${maten(p).map((m) => `<option${m === r.maat ? " selected" : ""}>${m}</option>`).join("")}</select>
        <span class="aantal"><button type="button" data-doe="min" aria-label="Eén ${n} minder">−</button><span aria-label="Aantal">${r.aantal}</span><button type="button" data-doe="plus" aria-label="Eén ${n} meer"${r.aantal >= MAX ? " disabled" : ""}>+</button></span>
        <button type="button" class="verwijder" data-doe="weg" aria-label="${n} verwijderen">Verwijderen</button>
      </div></li>`;
  };

  const toon = () => {
    const n = mandje.reduce((s, r) => s + r.aantal, 0);
    alle("[data-aantal]").forEach((e) => { e.textContent = n; });
    alle("[data-mandje]").forEach((e) => {
      const lade = e.dataset.mandje === "lade";
      const som = `<dl><dt>Totaal</dt><dd>${euro(totaal())}</dd></dl>`;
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
        : `${regels}<div class="totaal">${som}<p class="klein zacht">${veilig(opties.verzendTekst)}</p><a class="knop" href="contact.html?bestelling=1">Bestelling aanvragen</a><p class="klein zacht">Online betalen is nog niet mogelijk. Je stuurt een aanvraag en betaalt nu niets.</p></div>`;
    });
  };

  const wijzig = (e, doe) => {
    const li = e.target.closest(".regel");
    if (!li) return;
    const i = Number(li.dataset.i), r = mandje[i], vak = li.closest("[data-mandje]");
    if (doe === "plus") r.aantal = Math.min(MAX, r.aantal + 1);
    if (doe === "min") r.aantal > 1 ? r.aantal-- : mandje.splice(i, 1);
    if (doe === "weg") mandje.splice(i, 1);
    if (doe === "maat") {
      const zelfde = mandje.find((x) => x !== r && x.id === r.id && x.maat === e.target.value);
      if (zelfde) { zelfde.aantal = Math.min(MAX, zelfde.aantal + r.aantal); mandje.splice(i, 1); }
      else r.maat = e.target.value;
    }
    bewaar();
    // Toetsenbordfocus behouden na het opnieuw tekenen
    (kies(`.regel[data-i="${Math.min(i, mandje.length - 1)}"] [data-doe="${doe}"]`, vak) || kies("a,button", vak))?.focus();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-doe]");
    if (b) wijzig(e, b.dataset.doe);
  });
  document.addEventListener("change", (e) => { if (e.target.dataset.doe === "maat") wijzig(e, "maat"); });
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
    const filters = kies(".filters"), sorteer = kies("#sorteer"), titel = kies("h1");
    filters.innerHTML = ["", ...STIJLEN].map((s) => `<button type="button" data-filter="${s}">${s || "Alles"}</button>`).join("");
    const teken = () => {
      let set = lijst.filter((p) => !stijl || p.stijl === stijl);
      if (sorteer.value === "nieuw") set.sort((a, b) => !!b.nieuw - !!a.nieuw);
      if (sorteer.value === "naam") set.sort((a, b) => a.naam.localeCompare(b.naam, "nl"));
      if (sorteer.value === "prijs") set.sort((a, b) => vanaf(a) - vanaf(b));
      const kaarten = set.map(kaart);
      if (!stijl && set.length > 6) kaarten.splice(4, 0, `<li class="sfeer"><img src="afbeeldingen/interieur/hero-klein.webp" alt="Drie ingelijste posters boven een lichte bank" loading="lazy"></li>`);
      winkel.innerHTML = kaarten.join("");
      titel.textContent = stijl || "Alle posters";
      kies("[data-status]").textContent = lijst.length ? `${set.length} ${set.length === 1 ? "poster" : "posters"}` : "";
      kies("[data-geen]").hidden = set.length > 0;
      kies("[data-geen]").textContent = lijst.length ? "In deze stijl zijn er nu geen posters." : "De posters kunnen nu niet worden geladen. Probeer het later opnieuw.";
      alle("button", filters).forEach((b) => b.setAttribute("aria-pressed", b.dataset.filter === stijl));
    };
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      stijl = b.dataset.filter;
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
      const m = maten(p);
      let maat = m.includes("A3") ? "A3" : m[0], weergave = "poster";
      document.title = `${p.naam} – POSTIQ`;
      kies('meta[name="description"]').content = p.beschrijving;
      kies("[data-kruimel]").innerHTML = `<a href="posters.html">Alle posters</a> / <a href="posters.html?stijl=${veilig(p.stijl.toLowerCase())}">${veilig(p.stijl)}</a>`;
      product.innerHTML = `
        <div class="galerij"><div class="miniaturen"></div><div class="podium"></div></div>
        <div class="productinfo">
          <h1>${veilig(p.naam)}</h1>
          <p class="productprijs" aria-live="polite"></p>
          <p>${veilig(p.beschrijving)}</p>
          <form><fieldset class="maten"><legend>Formaat</legend><button type="button" class="in-kamer">Bekijk in de kamer</button>
            <div class="maten-rij">${m.map((x) => `<label><input type="radio" name="maat" value="${x}"${x === maat ? " checked" : ""}><b>${x}</b><span>${MATEN[x]}</span></label>`).join("")}</div>
          </fieldset><button class="knop">Toevoegen aan winkelmandje</button></form>
          <p class="klein zacht">${veilig(opties.lijstTekst)}</p>
        </div>`;
      const podium = kies(".podium"), mini = kies(".miniaturen");
      mini.innerHTML = [["poster", "Poster"], ["kamer", "In de kamer"], ["detail", "Detail"]].map(([w, t]) => `<button type="button" data-weergave="${w}" aria-label="${t}"></button>`).join("");
      kies('[data-weergave="poster"]').innerHTML = `<div class="vlak">${beeld(p)}</div>`;
      kies('[data-weergave="detail"]').innerHTML = `<div class="vlak">${beeld(p, "", true, "detail")}</div>`;
      const werkBij = () => {
        kies(".productprijs").textContent = euro(p.prijzen[maat]);
        kies('[data-weergave="kamer"]').innerHTML = kamer(p, maat);
        podium.innerHTML = weergave === "poster" ? beeld(p, `Poster ${p.naam}`, false)
          : weergave === "detail" ? beeld(p, `Detail van poster ${p.naam}`, false, "detail")
          : kamer(p, maat, false, `Poster ${p.naam} op ${maat} in een interieur`);
        alle("button", mini).forEach((b) => b.setAttribute("aria-pressed", b.dataset.weergave === weergave));
      };
      mini.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { weergave = b.dataset.weergave; werkBij(); } });
      kies(".in-kamer").addEventListener("click", () => { weergave = "kamer"; werkBij(); podium.scrollIntoView({ block: "nearest", behavior: "smooth" }); });
      kies(".maten").addEventListener("change", (e) => { maat = e.target.value; werkBij(); });
      kies("form", product).addEventListener("submit", (e) => { e.preventDefault(); voegToe(p.id, maat); openLade(); });
      werkBij();
      const meer = [...lijst.filter((x) => x !== p && x.stijl === p.stijl), ...lijst.filter((x) => x.stijl !== p.stijl)].slice(0, 4);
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
      kies("[data-inleiding]").textContent = "Je bestelling staat al in het bericht. Vul je gegevens in en verstuur de aanvraag. Je betaalt nu nog niets.";
      bericht.value = `Ik wil graag bestellen:\n${mandje.map((r) => `${r.aantal} × ${zoek(r.id).naam}, ${r.maat} (${euro(prijs(r) * r.aantal)})`).join("\n")}\nTotaal: ${euro(totaal())}\n\n`;
      bericht.rows = mandje.length + 6;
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
