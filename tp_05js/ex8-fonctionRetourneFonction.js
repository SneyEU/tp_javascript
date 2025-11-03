function creerMultiplicateur(n) {
  return function(nb) {
    return nb * n;
  };
}

const multiplierPar2 = creerMultiplicateur(2);
const multiplierPar3 = creerMultiplicateur(3);

console.log("multiplierPar2(5) :", multiplierPar2(5));
console.log("multiplierPar3(5) :", multiplierPar3(5));