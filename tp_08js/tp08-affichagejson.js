function initialiserDonnees() {
  const titre = document.querySelector("#titre");
  const annee = document.querySelector("#annee");
  const liste = document.querySelector("#liste");

  const data = {
    polluant: "CO2",
    unite: "milliards de tonnes",
    annee: 2017,
    pays: [
      { nom: "Chine", valeur: 9.26, pourcentage: 28.2 },
      { nom: "États-Unis", valeur: 4.76, pourcentage: 14.5 }
    ]
  };

  titre.textContent = data.polluant + " (" + data.unite + ")";
  annee.textContent = "Année : " + data.annee;

  let html = "";
  for (let i = 0; i < data.pays.length; i++) {
    const p = data.pays[i];
    html += p.nom + " : " + p.valeur + " (" + p.pourcentage + "%)<br>";
  }
  liste.innerHTML = html;
}
