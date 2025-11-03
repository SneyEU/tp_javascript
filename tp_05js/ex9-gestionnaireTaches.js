function creerGestionnaire() {
  return {
    taches: [],
    ajouterTache(description) {
      this.taches.push({ description: description, terminee: false });
    },
    terminerTache(index) {
      this.taches[index].terminee = true;
    },
    afficherTaches() {
      for (let i = 0; i < this.taches.length; i++) {
        let tache = this.taches[i];
        console.log(`${i + 1}. ${tache.description} - ${tache.terminee ? "Terminée" : "Non terminée"}`);
      }
    }
  };
}

const gestionnaire = creerGestionnaire();
gestionnaire.ajouterTache("Faire les courses");
gestionnaire.ajouterTache("Réviser JavaScript");
gestionnaire.terminerTache(1);
gestionnaire.afficherTaches();