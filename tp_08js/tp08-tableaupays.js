const titreElement = document.querySelector("#titre");
const anneeElement = document.querySelector("#annee");
const corpsTableau = document.querySelector("#corps");

function afficherTableau() {
  const data = {
    polluant: "CO2",
    unite: "milliards de tonnes",
    annee: 2017,
    pays: [
      { nom: "Chine", valeur: 9.26, pourcentage: 28.2, code: "cn" },
      { nom: "États-Unis", valeur: 4.76, pourcentage: 14.5, code: "us" },
      { nom: "Inde", valeur: 2.16, pourcentage: 6.6, code: "in" },
    ],
  };

  titreElement.innerHTML = `${data.polluant} (${data.unite})`;
  anneeElement.innerHTML = `Année : ${data.annee}`;

  let contenu = "";
  for (let i = 0; i < data.pays.length; i++) {
    const p = data.pays[i];
    contenu += `
      <tr>
        <td><img src="https://flagcdn.com/24x18/${p.code}.png"> ${p.nom}</td>
        <td>${p.valeur}</td>
        <td>${p.pourcentage}%</td>
      </tr>
    `;
  }

  corpsTableau.innerHTML = contenu;
}
