const stenoStream = document.getElementById("stenoStream");
const textStream = document.getElementById("textStream");

/*
  Simulation d’une audience judiciaire
  Sténographie inspirée de la pratique Grandjean
  (abréviations plausibles, voyelles implicites, accords)
*/

const segments = [
  {
    steno: "L- PRSN S PRST A L- ODN-S",
    text: "La personne se présente à l’audience."
  },
  {
    steno: "L- PRSDN DMD L- IDNT-T",
    text: "Le président demande l’identité de la personne."
  },
  {
    steno: "L- PRSN DKL-R S-N NM",
    text: "La personne déclare son nom."
  },
  {
    steno: "L- PRSDN DMD S-L KNR-SNS FTS",
    text: "Le président demande si elle reconnaît les faits."
  },
  {
    steno: "L- PRSN RPND NGTV-M",
    text: "La personne répond négativement."
  },
  {
    steno: "L- PRSDN DMD S-L A DKS-M",
    text: "Le président demande si elle a des documents."
  },
  {
    steno: "L- PRSN RPND K-L N-A AKN DKM",
    text: "La personne répond qu’elle n’a aucun document."
  },
  {
    steno: "L- PR-KR PRND L- PRL",
    text: "Le procureur prend la parole."
  },
  {
    steno: "L- PR-KR DKL-R K- L- FTS SNT EBL-S",
    text: "Le procureur déclare que les faits sont établis."
  },
  {
    steno: "L- PRSDN L-V L- S-N",
    text: "Le président lève la séance."
  }
];

let index = 0;

setInterval(() => {
  if (index >= segments.length) return;

  // Affichage sténographique (flux machine)
  stenoStream.textContent += segments[index].steno + "\n";

  // Affichage transcription officielle (flux humain)
  textStream.innerHTML += `<p>${segments[index].text}</p>`;

  index++;
}, 2300);