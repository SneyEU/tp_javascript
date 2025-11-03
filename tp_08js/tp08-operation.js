const n1 = document.querySelector("#nombre1");
const n2 = document.querySelector("#nombre2");
const operateur = document.querySelector("#operateur");
const resultatElement = document.querySelector("#resultat");
const errorElement = document.querySelector("#error");


function calculer() {
    resultatElement.innerHTML = "";
    errorElement.innerHTML = "";

    const nombre1 = Number(n1.value);
    const nombre2 = Number(n2.value);

    if (isNaN(nombre1) && isNaN(nombre2)) {
        errorElement.innerHTML = "Vous devez saisir un nombre";
        return;
    }

    let resultat;

    if (operateur.value === "+") {
        resultat = nombre1 + nombre2;
        resultatElement.innerHTML = `Le résultat de l'addition est : ${resultat}`;
    } else if (operateur.value === "-") {
        resultat = nombre1 - nombre2;
        resultatElement.innerHTML = `Le résultat de la soustraction est : ${resultat}`;
    } else if (operateur.value === "*") {
        resultat = nombre1 * nombre2;
        resultatElement.innerHTML = `Le résultat de la multiplication est : ${resultat}`;
    } else if (operateur.value === "/") {
        if (nombre2 === 0) {
            errorElement.innerHTML = "Impossible de diviser par zéro";
            return;
        }
        resultat = nombre1 / nombre2;
        resultatElement.innerHTML = `Le résultat de la division est : ${resultat}`;
    }
}