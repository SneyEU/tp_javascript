function phraseMaj(phrase) {
  if (typeof phrase !== "string") {
    throw new Error("Le paramètre doit être une chaîne !");
  }

  let mots = phrase.split(" ");
  let majMots = [];

  for (let i = 0; i < mots.length; i++) {
    let mot = mots[i];
    let majMot = mot.charAt(0).toUpperCase() + mot.slice(1).toLowerCase();
    majMots.push(majMot);
  }

  return majMots.join(" ");
}

try {
  console.log(phraseMaj("bonjour tout le monde"));
  console.log(phraseMaj(999));
} catch (e) {
  console.error(e.message);
}