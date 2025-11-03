function moyenne(tab) {
  if (!Array.isArray(tab)) return "Erreur : le paramètre doit être un tableau.";
  if (tab.length === 0) return 0;

  for (let i = 0; i < tab.length; i++) {
    if (typeof tab[i] !== "number") {
      return "Erreur : un élément du tableau n'est pas un nombre.";
    }
  }

  let somme = 0;
  for (let i = 0; i < tab.length; i++) {
    somme += tab[i];
  }

  return somme / tab.length;
}

console.log("Moyenne [10, 20, 30] :", moyenne([10, 20, 30]));
console.log("Moyenne [] :", moyenne([]));
console.log("Moyenne ['a', 20] :", moyenne(["a", 20]));