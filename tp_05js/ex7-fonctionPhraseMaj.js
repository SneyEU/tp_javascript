function majusculePremiereLettre(chaine) {
  return chaine.charAt(0).toUpperCase() + chaine.slice(1);
}

function phraseMaj(phrase) {
  let mots = phrase.split(" ");
  let resultat = [];

  for (let i = 0; i < mots.length; i++) {
    let motMaj = majusculePremiereLettre(mots[i]);
    resultat.push(motMaj);
  }

  return resultat.join(" ");
}

console.log("phraseMaj('bonjour tout le monde') :", phraseMaj("bonjour tout le monde"));