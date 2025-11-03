let dataPays = [];
let ordreCroissant = true;
const corps = document.querySelector("#corps");
const colPop = document.querySelector("#colPop");

function chargerTableau() {
  fetch("https://restcountries.com/v2/all?fields=name,capital,region,population,flag")
    .then(res => res.json())
    .then(data => {
      dataPays = data;
      afficherTableau();
    })
    .catch(() => {
      corps.innerHTML = "<tr><td colspan='5'> Erreur de chargement</td></tr>";
    });
}

function afficherTableau() {
  let contenu = "";
  for (let p of dataPays) {
    contenu += `
      <tr>
        <td><img src="${p.flag}" width="30"></td>
        <td>${p.name}</td>
        <td>${p.capital || "—"}</td>
        <td>${p.region}</td>
        <td>${p.population.toLocaleString()}</td>
      </tr>
    `;
  }
  corps.innerHTML = contenu;
}

function trierPopulation() {
  ordreCroissant = !ordreCroissant;

  dataPays.sort((a, b) => ordreCroissant ? a.population - b.population : b.population - a.population);
  colPop.textContent = ordreCroissant ? "Population " : "Population ";
  afficherTableau();
}
