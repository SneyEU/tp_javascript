function controleTableau(tab) {
  if (!Array.isArray(tab)) return false;
  for (let i = 0; i < tab.length; i++) {
    if (typeof tab[i] !== "number") {
      return false;
    }
  }
  return true;
}

console.log("Tableau de nombres :", controleTableau([1, 2, 3]));
console.log("Tableau mixte :", controleTableau([1, "2", 3]));
console.log("Tableau vide :", controleTableau([]));