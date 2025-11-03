function calculerAge(dateNaissance) {
  const naissance = new Date(dateNaissance);
  const aujourdHui = new Date();

  let ageAnnees = aujourdHui.getFullYear() - naissance.getFullYear();
  let ageMois = aujourdHui.getMonth() - naissance.getMonth();

  if (ageMois < 0) {
    ageAnnees--;
    ageMois += 12;
  }

  console.log(`Vous avez ${ageAnnees} ans et ${ageMois} mois.`);
}

calculerAge("2000-01-01");
    