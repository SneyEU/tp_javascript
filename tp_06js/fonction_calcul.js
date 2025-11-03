function calcul(a, b, operation) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Les paramètres doivent être des nombres");
  }

  switch (operation) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) {
        throw new Error("Division par zéro");
      }
      return a / b;
    default:
      throw new Error("Opération inconnue");
  }
}

try {
  console.log("Résultat :", calcul(10, 5, "+"));
  console.log("Erreur type :", calcul("a", 5, "+"));
} catch (e) {
  console.error(e.message);
}