const listePays = document.querySelector("#listePays");

function chargerPaysInfos() {
  fetch("https://restcountries.com/v2/all?fields=name,capital,region,population,flag")
    .then(res => res.json())
    .then(data => {
      let contenu = "";
      for (let i = 0; i < data.length; i++) {
        const p = data[i];
        contenu += `
          <div style="margin-bottom: 10px;">
            <img src="${p.flag}" width="40">
            <strong>${p.name}</strong> (${p.region})<br>
            Capitale : ${p.capital || "—"}<br>
            Population : ${p.population.toLocaleString()} habitants
          </div>
        `;
      }
      listePays.innerHTML = contenu;
    })
    .catch(() => {
      listePays.innerHTML = "Erreur on ne peut pas charger les pays.";
    });
}
