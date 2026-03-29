const MONSTRES = [
  {
    id: 1,
    nom: "Alatreon",
    espece: "Dragon ancien",
    element: ["dragon", "glace", "foudre", "feu", "eau"],
    lieuDeRencontre: "Vallée secrète",
    tailleMin: 2969.63,
    tailleMax: 3105.8,
    difficulterDeRencontre: 8,
  },
  {
    id: 2,
    nom: "Anjanath",
    espece: "Wyverne rapace",
    element: ["feu"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1448.88,
    tailleMax: 2008.68,
    difficulterDeRencontre: 3,
  },
  {
    id: 3,
    nom: "Acidic Glavenus",
    espece: "Wyverne de terre",
    element: ["acide"],
    lieuDeRencontre: "Terres de ruine",
    tailleMin: 1843.76,
    tailleMax: 2288.59,
    difficulterDeRencontre: 7,
  },
  {
    id: 4,
    nom: "Banbaro",
    espece: "Wyverne de terre",
    element: ["glace"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 2163.47,
    tailleMax: 2875.2,
    difficulterDeRencontre: 5,
  },
  {
    id: 5,
    nom: "Barioth",
    espece: "Wyverne volante",
    element: ["glace"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1456.21,
    tailleMax: 1942.88,
    difficulterDeRencontre: 6,
  },
  {
    id: 6,
    nom: "Barroth",
    espece: "Wyverne de terre",
    element: [],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1024.35,
    tailleMax: 1389.54,
    difficulterDeRencontre: 3,
  },
  {
    id: 7,
    nom: "Bazelgeuse",
    espece: "Wyverne volante",
    element: ["feu", "explosion"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1933.86,
    tailleMax: 2540.07,
    difficulterDeRencontre: 7,
  },
  {
    id: 8,
    nom: "Beotodus",
    espece: "Wyverne aquatique",
    element: ["glace"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1205.88,
    tailleMax: 1634.16,
    difficulterDeRencontre: 4,
  },
  {
    id: 9,
    nom: "Black Diablos",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1712.45,
    tailleMax: 2289.33,
    difficulterDeRencontre: 6,
  },
  {
    id: 10,
    nom: "Brachydios",
    espece: "Wyverne de terre",
    element: ["explosion"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 1789.32,
    tailleMax: 2341.17,
    difficulterDeRencontre: 7,
  },
  {
    id: 11,
    nom: "Coral Pukei-Pukei",
    espece: "Wyverne rapace",
    element: ["eau"],
    lieuDeRencontre: "Plateau de corail",
    tailleMin: 873.21,
    tailleMax: 1189.65,
    difficulterDeRencontre: 5,
  },
  {
    id: 12,
    nom: "Deviljho",
    espece: "Wyverne de terre",
    element: ["dragon"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 2059.32,
    tailleMax: 2713.86,
    difficulterDeRencontre: 7,
  },
  {
    id: 13,
    nom: "Diablos",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1678.23,
    tailleMax: 2219.45,
    difficulterDeRencontre: 5,
  },
  {
    id: 14,
    nom: "Dodogama",
    espece: "Wyverne de terre",
    element: ["feu"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 979.16,
    tailleMax: 1298.35,
    difficulterDeRencontre: 4,
  },
  {
    id: 15,
    nom: "Ebony Odogaron",
    espece: "Wyverne à crocs",
    element: ["dragon"],
    lieuDeRencontre: "Terres de ruine",
    tailleMin: 1156.73,
    tailleMax: 1543.68,
    difficulterDeRencontre: 7,
  },
  {
    id: 16,
    nom: "Fatalis",
    espece: "Dragon ancien",
    element: ["feu", "dragon"],
    lieuDeRencontre: "Château Schrade",
    tailleMin: 3123.41,
    tailleMax: 3587.22,
    difficulterDeRencontre: 10,
  },
  {
    id: 17,
    nom: "Fulgur Anjanath",
    espece: "Wyverne rapace",
    element: ["foudre"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1512.34,
    tailleMax: 2053.71,
    difficulterDeRencontre: 6,
  },
  {
    id: 18,
    nom: "Furious Rajang",
    espece: "Bête à crocs",
    element: ["foudre"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 1445.67,
    tailleMax: 1923.54,
    difficulterDeRencontre: 9,
  },
  {
    id: 19,
    nom: "Glavenus",
    espece: "Wyverne de terre",
    element: ["feu"],
    lieuDeRencontre: "Terres de ruine",
    tailleMin: 1789.45,
    tailleMax: 2312.67,
    difficulterDeRencontre: 6,
  },
  {
    id: 20,
    nom: "Gold Rathian",
    espece: "Wyverne volante",
    element: ["feu", "poison"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 1623.48,
    tailleMax: 2178.33,
    difficulterDeRencontre: 8,
  },
  {
    id: 21,
    nom: "Great Girros",
    espece: "Wyverne rapace",
    element: ["paralysie"],
    lieuDeRencontre: "Val putride",
    tailleMin: 672.34,
    tailleMax: 894.51,
    difficulterDeRencontre: 2,
  },
  {
    id: 22,
    nom: "Great Jagras",
    espece: "Bête à crocs",
    element: [],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 875.53,
    tailleMax: 1198.76,
    difficulterDeRencontre: 1,
  },
  {
    id: 23,
    nom: "Jyuratodus",
    espece: "Léviathan",
    element: ["eau"],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1345.67,
    tailleMax: 1756.89,
    difficulterDeRencontre: 3,
  },
  {
    id: 24,
    nom: "Kirin",
    espece: "Dragon ancien",
    element: ["foudre"],
    lieuDeRencontre: "Plateau de corail",
    tailleMin: 489.32,
    tailleMax: 627.84,
    difficulterDeRencontre: 6,
  },
  {
    id: 25,
    nom: "Kulu-Ya-Ku",
    espece: "Wyverne rapace",
    element: [],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 802.10,
    tailleMax: 1126.55,
    difficulterDeRencontre: 2,
  },
  {
    id: 26,
    nom: "Kulve Taroth",
    espece: "Dragon ancien",
    element: ["feu"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 3421.56,
    tailleMax: 3891.23,
    difficulterDeRencontre: 8,
  },
  {
    id: 27,
    nom: "Kushala Daora",
    espece: "Dragon ancien",
    element: ["vent"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1794.23,
    tailleMax: 2354.11,
    difficulterDeRencontre: 7,
  },
  {
    id: 28,
    nom: "Lavasioth",
    espece: "Wyverne aquatique",
    element: ["feu"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 1534.21,
    tailleMax: 2021.88,
    difficulterDeRencontre: 5,
  },
  {
    id: 29,
    nom: "Legiana",
    espece: "Wyverne volante",
    element: ["glace"],
    lieuDeRencontre: "Plateau de corail",
    tailleMin: 1512.34,
    tailleMax: 2089.67,
    difficulterDeRencontre: 5,
  },
  {
    id: 30,
    nom: "Lunastra",
    espece: "Dragon ancien",
    element: ["feu"],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1778.54,
    tailleMax: 2289.33,
    difficulterDeRencontre: 8,
  },
  {
    id: 31,
    nom: "Namielle",
    espece: "Dragon ancien",
    element: ["eau", "foudre"],
    lieuDeRencontre: "Terres coralliennes profondes",
    tailleMin: 2134.56,
    tailleMax: 2867.43,
    difficulterDeRencontre: 8,
  },
  {
    id: 32,
    nom: "Nargacuga",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1145.23,
    tailleMax: 1534.88,
    difficulterDeRencontre: 6,
  },
  {
    id: 33,
    nom: "Nergigante",
    espece: "Dragon ancien",
    element: ["dragon"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 1945.32,
    tailleMax: 2454.88,
    difficulterDeRencontre: 8,
  },
  {
    id: 34,
    nom: "Nightshade Paolumu",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Val putride",
    tailleMin: 956.78,
    tailleMax: 1298.43,
    difficulterDeRencontre: 5,
  },
  {
    id: 35,
    nom: "Odogaron",
    espece: "Wyverne à crocs",
    element: [],
    lieuDeRencontre: "Val putride",
    tailleMin: 1023.45,
    tailleMax: 1389.72,
    difficulterDeRencontre: 6,
  },
  {
    id: 36,
    nom: "Paolumu",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Plateau de corail",
    tailleMin: 843.21,
    tailleMax: 1134.56,
    difficulterDeRencontre: 3,
  },
  {
    id: 37,
    nom: "Pukei-Pukei",
    espece: "Wyverne rapace",
    element: ["poison"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 812.34,
    tailleMax: 1098.56,
    difficulterDeRencontre: 2,
  },
  {
    id: 38,
    nom: "Radobaan",
    espece: "Wyverne de terre",
    element: [],
    lieuDeRencontre: "Val putride",
    tailleMin: 1234.56,
    tailleMax: 1645.33,
    difficulterDeRencontre: 3,
  },
  {
    id: 39,
    nom: "Raging Brachydios",
    espece: "Wyverne de terre",
    element: ["explosion"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 2134.56,
    tailleMax: 2789.33,
    difficulterDeRencontre: 10,
  },
  {
    id: 40,
    nom: "Rajang",
    espece: "Bête à crocs",
    element: ["foudre"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1289.34,
    tailleMax: 1756.89,
    difficulterDeRencontre: 8,
  },
  {
    id: 41,
    nom: "Rathalos",
    espece: "Wyverne volante",
    element: ["feu", "poison"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1559.34,
    tailleMax: 2056.89,
    difficulterDeRencontre: 5,
  },
  {
    id: 42,
    nom: "Rathian",
    espece: "Wyverne volante",
    element: ["feu", "poison"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1559.34,
    tailleMax: 2056.89,
    difficulterDeRencontre: 5,
  },
  {
    id: 43,
    nom: "Ruiner Nergigante",
    espece: "Dragon ancien",
    element: ["dragon"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 2034.56,
    tailleMax: 2567.88,
    difficulterDeRencontre: 9,
  },
  {
    id: 44,
    nom: "Safi'jiiva",
    espece: "Dragon ancien",
    element: ["feu", "dragon"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 3289.45,
    tailleMax: 3756.23,
    difficulterDeRencontre: 9,
  },
  {
    id: 45,
    nom: "Savage Deviljho",
    espece: "Wyverne de terre",
    element: ["dragon"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 2134.56,
    tailleMax: 2845.33,
    difficulterDeRencontre: 8,
  },
  {
    id: 46,
    nom: "Shara Ishvalda",
    espece: "Dragon ancien",
    element: ["terre"],
    lieuDeRencontre: "Sommet du monde",
    tailleMin: 3012.34,
    tailleMax: 3456.78,
    difficulterDeRencontre: 9,
  },
  {
    id: 47,
    nom: "Shrieking Legiana",
    espece: "Wyverne volante",
    element: ["glace"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1623.45,
    tailleMax: 2189.67,
    difficulterDeRencontre: 7,
  },
  {
    id: 48,
    nom: "Silver Rathalos",
    espece: "Wyverne volante",
    element: ["feu"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 1634.56,
    tailleMax: 2189.33,
    difficulterDeRencontre: 8,
  },
  {
    id: 49,
    nom: "Stygian Zinogre",
    espece: "Wyverne à crocs",
    element: ["dragon"],
    lieuDeRencontre: "Terres de ruine",
    tailleMin: 1556.78,
    tailleMax: 2089.45,
    difficulterDeRencontre: 8,
  },
  {
    id: 50,
    nom: "Teostra",
    espece: "Dragon ancien",
    element: ["feu", "explosion"],
    lieuDeRencontre: "Désert de termites",
    tailleMin: 1760.34,
    tailleMax: 2263.89,
    difficulterDeRencontre: 7,
  },
  {
    id: 51,
    nom: "Tigrex",
    espece: "Wyverne volante",
    element: [],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1678.23,
    tailleMax: 2234.56,
    difficulterDeRencontre: 6,
  },
  {
    id: 52,
    nom: "Tobi-Kadachi",
    espece: "Wyverne à crocs",
    element: ["foudre"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1134.56,
    tailleMax: 1523.89,
    difficulterDeRencontre: 3,
  },
  {
    id: 53,
    nom: "Tzitzi-Ya-Ku",
    espece: "Wyverne rapace",
    element: [],
    lieuDeRencontre: "Plateau de corail",
    tailleMin: 834.23,
    tailleMax: 1134.56,
    difficulterDeRencontre: 3,
  },
  {
    id: 54,
    nom: "Uragaan",
    espece: "Wyverne de terre",
    element: ["feu"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 1456.78,
    tailleMax: 1934.56,
    difficulterDeRencontre: 5,
  },
  {
    id: 55,
    nom: "Vaal Hazak",
    espece: "Dragon ancien",
    element: ["dragon", "miasmes"],
    lieuDeRencontre: "Val putride",
    tailleMin: 2345.67,
    tailleMax: 2945.33,
    difficulterDeRencontre: 7,
  },
  {
    id: 56,
    nom: "Velkhana",
    espece: "Dragon ancien",
    element: ["glace"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 2134.56,
    tailleMax: 2867.89,
    difficulterDeRencontre: 8,
  },
  {
    id: 57,
    nom: "Viper Tobi-Kadachi",
    espece: "Wyverne à crocs",
    element: ["poison", "paralysie"],
    lieuDeRencontre: "Toundra givrée",
    tailleMin: 1145.67,
    tailleMax: 1543.89,
    difficulterDeRencontre: 5,
  },
  {
    id: 58,
    nom: "Xeno'jiiva",
    espece: "Dragon ancien",
    element: ["feu", "glace", "foudre", "eau", "dragon"],
    lieuDeRencontre: "Terre des anciens",
    tailleMin: 3456.78,
    tailleMax: 4012.34,
    difficulterDeRencontre: 9,
  },
  {
    id: 59,
    nom: "Yian Garuga",
    espece: "Wyverne rapace",
    element: ["feu", "poison"],
    lieuDeRencontre: "Forêt ancienne",
    tailleMin: 1423.45,
    tailleMax: 1945.67,
    difficulterDeRencontre: 7,
  },
  {
    id: 60,
    nom: "Derelict Yian Garuga",
    espece: "Wyverne rapace",
    element: ["feu", "poison"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 1512.34,
    tailleMax: 2089.67,
    difficulterDeRencontre: 9,
  },
  {
    id: 61,
    nom: "Zinogre",
    espece: "Wyverne à crocs",
    element: ["foudre"],
    lieuDeRencontre: "Terres directrices",
    tailleMin: 1456.78,
    tailleMax: 1978.34,
    difficulterDeRencontre: 7,
  },
];

// -- ÉTAT DU JEU --
let target = null;
let guesses = [];
let gameOver = false;
let streak = parseInt(localStorage.getItem("mhwdle_streak") || "0");
let acIndex = -1;

function avgTaille(m) {
  return (m.tailleMin + m.tailleMax) / 2;
}

function pickTarget() {
  // Monstre pseudo-aléatoire basé sur la date du jour
  const today = new Date();
  const seed =
    today.getFullYear() * 20 +
    (today.getMonth() + 1) * 100 +
    today.getDate();
  return MONSTRES[seed % MONSTRES.length];
  //   const seed = Math.random() * (62 - 1) + 1;
  //   return MONSTRES[seed % MONSTRES.length];
}

function initGame() {
  target = pickTarget();
  guesses = [];
  gameOver = false;
  document.getElementById("guesses-container").innerHTML = "";
  document.getElementById("grid-header").style.display = "none";
  document.getElementById("result-banner").classList.remove("visible");
  document.getElementById("search-input").value = "";
  document.getElementById("error-msg").textContent = "";
  document.getElementById("guess-btn").disabled = false;
  updateCounter();
  updateStreak();
}

function updateCounter() {
  document.getElementById("guess-counter").textContent =
    `${guesses.length} tentative${guesses.length !== 1 ? "s" : ""}`;
}

function updateStreak() {
  document.getElementById("streak-display").textContent = `Série : ${streak}`;
}

// -- COMPARISON LOGIC --
function compareName(guess, tgt) {
  if (guess.nom === tgt.nom) return "correct";
  return "wrong";
}

function compareEspece(guess, tgt) {
  if (guess.espece === tgt.espece) return "correct";
  return "wrong";
}

function compareElement(guess, tgt) {
  if (!tgt.element.length && !guess.element.length) return "correct";
  if (!tgt.element.length || !guess.element.length) return "wrong";
  const common = guess.element.filter((e) => tgt.element.includes(e));
  if (
    common.length === guess.element.length &&
    common.length === tgt.element.length
  )
    return "correct";
  if (common.length > 0) return "partial";
  return "wrong";
}

function compareLieu(guess, tgt) {
  if (guess.lieuDeRencontre === tgt.lieuDeRencontre) return "correct";
  return "wrong";
}

function compareTaille(guess, tgt) {
  const gAvg = avgTaille(guess);
  const tAvg = avgTaille(tgt);
  const diff = Math.abs(gAvg - tAvg);
  if (diff < 50) return "correct";
  if (diff < 400) return "partial";
  return "wrong";
}

function compareDiff(guess, tgt) {
  const d = Math.abs(guess.difficulterDeRencontre - tgt.difficulterDeRencontre);
  if (d === 0) return "correct";
  if (d === 1) return "partial";
  return "wrong";
}

function arrowDir(guessVal, tgtVal) {
  if (guessVal < tgtVal) return "up";
  if (guessVal > tgtVal) return "down";
  return "";
}

// -- RENDER --
function renderGuess(monster) {
  const container = document.getElementById("guesses-container");
  const tgt = target;

  // Show header
  document.getElementById("grid-header").style.display = "grid";

  const row = document.createElement("div");
  row.className = "guess-row";

  // Nom
  const nameResult = compareName(monster, tgt);
  const nameCell = makeCell(nameResult, monster.nom, "", "cell-name");

  // Espèce
  const especeResult = compareEspece(monster, tgt);
  const especeCell = makeCell(especeResult, monster.espece);

  // Éléments
  const elemResult = compareElement(monster, tgt);
  const elemLabel = monster.element.length
    ? monster.element.join(", ")
    : "Aucun";
  const elemCell = makeCell(elemResult, elemLabel);

  // Lieu
  const lieuResult = compareLieu(monster, tgt);
  const lieuShort =
    monster.lieuDeRencontre.length > 20
      ? monster.lieuDeRencontre.substring(0, 18) + "…"
      : monster.lieuDeRencontre;
  const lieuCell = makeCell(lieuResult, lieuShort);

  // Taille
  const tailleResult = compareTaille(monster, tgt);
  const tailleArrow =
    tailleResult !== "correct"
      ? arrowDir(avgTaille(monster), avgTaille(tgt))
      : "";
  const tailleLabel = Math.round(avgTaille(monster)) + " cm";
  const tailleCell = makeCell(tailleResult, tailleLabel, tailleArrow);

  // Difficulté
  const diffResult = compareDiff(monster, tgt);
  const diffArrow =
    diffResult !== "correct"
      ? arrowDir(monster.difficulterDeRencontre, tgt.difficulterDeRencontre)
      : "";
  const diffCell = makeCell(
    diffResult,
    monster.difficulterDeRencontre + " / 10",
    diffArrow,
  );

  row.appendChild(nameCell);
  row.appendChild(especeCell);
  row.appendChild(elemCell);
  row.appendChild(lieuCell);
  row.appendChild(tailleCell);
  row.appendChild(diffCell);
  container.prepend(row);
}

function makeCell(result, label, arrow = "", extraClass = "") {
  const cell = document.createElement("div");
  cell.className = `cell ${result} ${extraClass}`;
  if (arrow) {
    const arrowEl = document.createElement("span");
    arrowEl.className = `arrow ${arrow}`;
    arrowEl.textContent = arrow === "up" ? "▲" : "▼";
    cell.appendChild(arrowEl);
  }
  const text = document.createElement("span");
  text.textContent = label;
  cell.appendChild(text);
  return cell;
}

// -- GUESS ACTION --
function submitGuess() {
  if (gameOver) return;
  const input = document.getElementById("search-input");
  const val = input.value.trim();
  const errEl = document.getElementById("error-msg");

  const monster = MONSTRES.find(
    (m) => m.nom.toLowerCase() === val.toLowerCase(),
  );
  if (!monster) {
    errEl.textContent = "⚠ Monstre introuvable. Vérifiez l'orthographe.";
    return;
  }
  if (guesses.find((g) => g.id === monster.id)) {
    errEl.textContent = "⚠ Vous avez déjà deviné ce monstre !";
    return;
  }

  errEl.textContent = "";
  guesses.push(monster);
  renderGuess(monster);
  updateCounter();
  input.value = "";
  closeAutocomplete();

  if (monster.id === target.id) {
    // WIN
    gameOver = true;
    streak++;
    localStorage.setItem("mhwdle_streak", streak);
    updateStreak();
    showResult(true);
  }
}

function showResult(win) {
  const banner = document.getElementById("result-banner");
  const title = document.getElementById("result-title");
  const sub = document.getElementById("result-sub");
  const monsterEl = document.getElementById("result-monster");
  banner.classList.add("visible");
  document.getElementById("guess-btn").disabled = true;

  if (win) {
    title.textContent = "VICTOIRE !";
    title.style.color = "var(--green-text)";
    sub.textContent = `Trouvé en ${guesses.length} tentative${guesses.length > 1 ? "s" : ""} !`;
    monsterEl.textContent = `♦ ${target.nom} ♦`;
  } else {
    title.textContent = "DÉFAITE";
    title.style.color = "var(--red-text)";
    sub.textContent = "Le monstre était :";
    monsterEl.textContent = `♦ ${target.nom} ♦`;
    streak = 0;
    localStorage.setItem("mhwdle_streak", 0);
    updateStreak();
  }
}

// -- AUTOCOMPLETE --
function openAutocomplete(val) {
  const box = document.getElementById("autocomplete");
  if (!val) {
    closeAutocomplete();
    return;
  }
  const filtered = MONSTRES.filter((m) =>
    m.nom.toLowerCase().includes(val.toLowerCase()),
  ).slice(0, 10);
  if (!filtered.length) {
    closeAutocomplete();
    return;
  }

  box.innerHTML = "";
  acIndex = -1;
  filtered.forEach((m, i) => {
    const item = document.createElement("div");
    item.className = "autocomplete-item";
    const alreadyGuessed = guesses.find((g) => g.id === m.id);
    if (alreadyGuessed) item.classList.add("already-guessed");
    item.innerHTML = `<span class="item-name">${m.nom}</span><span class="item-espece">${m.espece}</span>`;
    item.addEventListener("mousedown", (e) => {
      e.preventDefault();
      document.getElementById("search-input").value = m.nom;
      closeAutocomplete();
    });
    box.appendChild(item);
  });
  box.classList.add("visible");
}

function closeAutocomplete() {
  document.getElementById("autocomplete").classList.remove("visible");
  acIndex = -1;
}

function navigateAc(dir) {
  const items = document.querySelectorAll(".autocomplete-item");
  if (!items.length) return;
  items.forEach((i) => i.classList.remove("active"));
  acIndex = (acIndex + dir + items.length) % items.length;
  items[acIndex].classList.add("active");
  document.getElementById("search-input").value =
    items[acIndex].querySelector(".item-name").textContent;
}

// -- EVENTS --
document.getElementById("search-input").addEventListener("input", (e) => {
  openAutocomplete(e.target.value);
});

document.getElementById("search-input").addEventListener("keydown", (e) => {
  const box = document.getElementById("autocomplete");
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (box.classList.contains("visible")) navigateAc(1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (box.classList.contains("visible")) navigateAc(-1);
  } else if (e.key === "Enter") {
    e.preventDefault();
    submitGuess();
  } else if (e.key === "Escape") closeAutocomplete();
});

document.getElementById("search-input").addEventListener("blur", () => {
  setTimeout(closeAutocomplete, 150);
});

document.getElementById("guess-btn").addEventListener("click", submitGuess);
document.getElementById("new-game-btn").addEventListener("click", initGame);

// -- START --
initGame();
