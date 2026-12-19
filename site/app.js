const $ = selector => document.querySelector(selector);
const jours = etapes.flatMap(etape => etape.jours);
const km = jours.reduce((total, jour) => total + (jour.km || 0), 0);
const minutes = jours.reduce((total, jour) => total + (jour.minutes || 0), 0);
const duree = n => `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, "0")}`;
const euros = n => n.toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: 0 });

function menu(ouvert) {
  $("#menu").setAttribute("aria-expanded", ouvert);
  $("nav").classList.toggle("visible", ouvert);
}

$("#menu").onclick = () => menu(!$("nav").classList.contains("visible"));
$("header").addEventListener("click", event => {
  if (!event.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("nav").classList.contains("visible")) {
    menu(false);
    $("#menu").focus();
  }
});

const liens = [...document.querySelectorAll("nav a")];
function navigation() {
  const courant = liens.filter(lien => $(lien.hash).getBoundingClientRect().top <= 120).at(-1);
  const bas = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;
  for (const lien of liens) {
    if (lien === (bas ? liens.at(-1) : courant)) lien.setAttribute("aria-current", "location");
    else lien.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", navigation);
navigation();

function journee(jour) {
  const infos = [];
  if (jour.marche) infos.push(`Marche : ${jour.marche}`);
  if (jour.route) infos.push(`Voiture : ${jour.km} km · ${duree(jour.minutes)}`);
  return `<article>
    <h3>J${jours.indexOf(jour) + 1} · ${jour.titre}</h3>
    <strong>${infos.join(" — ")}</strong>
    <p>${jour.programme}</p>
  </article>`;
}

etapes.forEach((etape, index) => {
  const debut = jours.indexOf(etape.jours[0]) + 1;
  const fin = jours.indexOf(etape.jours.at(-1)) + 1;
  const nuits = etape.jours.length - (fin === jours.length ? 1 : 0);
  $("#etapes").insertAdjacentHTML("beforeend", `
    <button class="card" data-etape="${index}">
      <span class="photo"><span>Jours ${debut} à ${fin}</span></span>
      <span class="description">
        <span>${etape.region} · ${nuits} nuits</span>
        <strong>${etape.ville}</strong>
      </span>
      <svg><use href="#fleche"/></svg>
    </button>`);
});

document.querySelectorAll("[data-etape]").forEach(button => {
  button.onclick = () => {
    const etape = etapes[button.dataset.etape];
    $("#region").textContent = etape.region;
    $("#ville").textContent = etape.ville;
    $("#logement").textContent = etape.logement;
    $("#jours").innerHTML = etape.jours.map(journee).join("");
    $("#programme").showModal();
    $("#programme").scrollTop = 0;
  };
});

const vues = document.querySelectorAll(".switch button");
vues.forEach((choix, index) => {
  choix.onclick = () => {
    $("#etapes").classList.toggle("liste", index === 1);
    vues.forEach(vue => vue.setAttribute("aria-pressed", vue === choix));
  };
});
document.querySelectorAll("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dialog.close();
});

function itineraire(route) {
  const params = new URLSearchParams({
    api: 1, travelmode: "driving", origin: route[0], destination: route.at(-1)
  });
  if (route.length > 2) params.set("waypoints", route.slice(1, -1).join("|"));
  return `https://www.google.com/maps/dir/?${params}`;
}

$("#distance").textContent = `≈ ${km} km`;
$("#km").textContent = `${km} km`;
$("#temps").textContent = duree(minutes);
const aPied = [];
jours.forEach((jour, index) => {
  const numero = index + 1;
  $("#jour").add(new Option(`J${numero} · ${jour.titre}`, numero));
  if (!jour.route) {
    aPied.push(`J${numero}`);
    return;
  }
  $("#trajets tbody").insertAdjacentHTML("beforeend", `<tr>
    <th>J${numero}</th><td>${jour.route.join(" → ")}</td>
    <td>${jour.km} km</td><td>${duree(jour.minutes)}</td>
    <td><a href="${itineraire(jour.route)}" aria-label="Itinéraire du jour ${numero} sur Google Maps">Google Maps ↗</a></td>
  </tr>`);
});
$("#sans-voiture").textContent = `${aPied.length} jours sans voiture : ${aPied.join(", ")}.`;

const depenses = [
  ["Appartements", "7 nuits à 220 € + 6 nuits à 250 €", 7 * 220 + 6 * 250],
  ["Repas et courses", "35 € par adulte et par jour", 35 * 4 * jours.length],
  ["Location de voiture", "75 € par jour, assurance incluse", 75 * jours.length],
  ["Carburant", `${km} km + 10 % de détours, 7 L/100 km à 1,90 €/L`, Math.ceil(km * 1.1 * 0.07 * 1.9)],
  ["Péages et parkings", "Forfait pour la voiture, accès aux Tre Cime compris", 200],
  ["Remontées, bus et visites", "260 € par adulte", 260 * 4]
];
const sousTotal = depenses.reduce((somme, poste) => somme + poste[2], 0);
const reserve = Math.ceil(sousTotal / 10);
depenses.push(["Imprévus", "10 % du sous-total, arrondis à l’euro supérieur", reserve]);
$("#budget tbody").innerHTML = depenses.map(([poste, base, montant]) =>
  `<tr><th>${poste}</th><td>${base}</td><td>${euros(montant)}</td></tr>`).join("");
$("#total").textContent = euros(sousTotal + reserve);
$("#part").textContent = euros((sousTotal + reserve) / 4);

const notes = new Map();
const cle = numero => `dolomites:jour:${numero}`;
const local = "Notes enregistrées dans ce navigateur uniquement, sans synchronisation.";
const temporaire = "Stockage indisponible. Imprimez vos notes avant de quitter la page.";
function lire(numero) {
  if (notes.has(numero)) return notes.get(numero);
  try {
    return localStorage.getItem(cle(numero)) || "";
  } catch {
    return "";
  }
}

function afficherJour() {
  const numero = $("#jour").value;
  $("#resume").textContent = jours[numero - 1].programme;
  $("#note").value = lire(numero);
  $("#statut").textContent = notes.has(numero) ? temporaire : "Les notes restent sur cet appareil. Pensez à conserver une copie PDF.";
}
$("#ouvrir").onclick = () => {
  afficherJour();
  $("#carnet").showModal();
};
$("#jour").onchange = afficherJour;
$("#note").oninput = () => {
  const numero = $("#jour").value;
  const texte = $("#note").value;
  try {
    if (texte) localStorage.setItem(cle(numero), texte);
    else localStorage.removeItem(cle(numero));
    notes.delete(numero);
    $("#statut").textContent = local;
  } catch {
    notes.set(numero, texte);
    $("#statut").textContent = temporaire;
  }
};

$("#imprimer").onclick = () => window.print();
window.addEventListener("beforeprint", () => {
  const papier = $("#papier div");
  papier.replaceChildren();
  for (const etape of etapes) {
    papier.insertAdjacentHTML("beforeend", `<h2>${etape.ville}</h2><p>${etape.logement}</p>`);
    for (const jour of etape.jours) {
      papier.insertAdjacentHTML("beforeend", journee(jour));
      if (!$("#carnet").open) continue;
      const texte = lire(String(jours.indexOf(jour) + 1));
      if (texte) {
        const note = document.createElement("blockquote");
        note.textContent = texte;
        papier.lastElementChild.append(note);
      }
    }
  }
});
window.addEventListener("afterprint", () => $("#papier div").replaceChildren());
