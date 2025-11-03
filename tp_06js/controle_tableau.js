function controleTableau(tab) {
  if (!Array.isArray(tab)) {
    throw new Error("Le paramètre doit être un tableau !");
  }

  for (let i = 0; i < tab.length; i++) {
    if (typeof tab[i] !== "number" || isNaN(tab[i])) {
      throw new Error("Le tableau doit contenir uniquement des nombres !");
    }
  }

  console.log("Tableau valide :", tab);
}

try {
  controleTableau([1, 2, 3]);
  controleTableau([1, "b", 3]);
} catch (e) {
  console.error(e.message);
}