const nom = document.querySelector("#nom");
const prenom = document.querySelector("#prenom");
const dateNaissance = document.querySelector("#dateNaissance");
const messageElement = document.querySelector("#message");

function verifierFormulaire() {
  messageElement.innerHTML = "";

  if (nom.value === "" || prenom.value === "" || dateNaissance.value === "") {
    messageElement.style.color = "red";
    messageElement.innerHTML = "Tous les champs doivent être remplis.";
  } else {
    messageElement.style.color = "green";
    messageElement.innerHTML = "Formulaire envoyé";
  }
}