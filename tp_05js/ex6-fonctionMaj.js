function majusculePremiereLettre(chaine) {
  return chaine.charAt(0).toUpperCase() + chaine.slice(1);
}

console.log("majusculePremiereLettre('bonjour') :", majusculePremiereLettre("bonjour"));