function fonctionMaj(chaine) {
  if (typeof chaine !== "string") {
    throw new Error("Le paramètre doit être une chaîne !");
  }

  return chaine.toUpperCase();
}

try {
  console.log(fonctionMaj("bonjour"));
  console.log(fonctionMaj(123));
} catch (e) {
  console.error(e.message);
}