function bonjourUntel(nom) {
  if (typeof nom !== "string") {
    throw new Error("Le paramètre doit être une chaîne !");
  }

  console.log(`Bonjour ${nom} !`);
}

try {
  bonjourUntel("Alice");
  bonjourUntel(42);
} catch (e) {
  console.error(e.message);
}