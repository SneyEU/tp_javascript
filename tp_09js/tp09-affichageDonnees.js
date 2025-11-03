const resultatElement = document.querySelector("#resultat");

function chargerDonnees() {
  fetch("https://restcountries.com/v2/all?fields=name,languages,region,flag,population,currencies")
    .then(res => {
      if (!res.ok) {
        throw new Error("Erreur réseau");
      }
      return res.json();
    })
    .then(data => {
      afficherDonnees(data);
    })
    .catch(error => {
      resultatElement.innerHTML = "Chargement des données impossible.";
      console.error(error);
    });
}

function afficherDonnees(data) {
  let contenu = "";
  data.forEach(pays => {
    contenu += `
      <p>
        <img src="${pays.flag}" width="30">
        <strong>${pays.name}</strong> - ${pays.region}
      </p>
    `;
  });
  resultatElement.innerHTML = contenu;
}
