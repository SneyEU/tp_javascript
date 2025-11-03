function moyenne(tableau) {
  if (!Array.isArray(tableau)) {
    throw new Error("Le paramètre doit être un tableau !");
  }

  for (let i = 0; i < tableau.length; i++) {
    if (typeof tableau[i] !== "number" || isNaN(tableau[i])) {
      throw new Error("Le tableau doit contenir uniquement des nombres !");
    }
  }

  let somme = 0;
  for (let i = 0; i < tableau.length; i++) {
    somme += tableau[i];
  }

  return tableau.length > 0 ? somme / tableau.length : 0;
}

try {
  console.log("Moyenne :", moyenne([10, 20, 30]));
  console.log("Erreur type :", moyenne([10, "abc", 30]));
  console.log("Erreur structure :", moyenne("pasUnTableau"));
} catch (e) {
  console.error(e.message);
}