const TAUX = 0.015;
const NUMERO = "24176243556";

const input = document.getElementById("montant");
const bouton = document.getElementById("calculer");

const mInitial = document.getElementById("mInitial");
const pourcentage = document.getElementById("pourcentage");
const frais = document.getElementById("frais");
const net = document.getElementById("net");
const mad = document.getElementById("mad");
const erreur = document.getElementById("erreur");
const whatsapp = document.getElementById("whatsapp");

function formatNombre(nombre) {
    return Math.round(nombre).toLocaleString("fr-FR");
}

function calculerSimulation() {

    erreur.textContent = "";

    let montant = input.value.replace(/\s/g, "").replace(/,/g, "");

    montant = parseFloat(montant);

    if (isNaN(montant)) {
        return;
    }

    if (montant < 5000) {
        erreur.textContent = "Le montant minimum est de 5 000 FCFA.";
        return;
    }

    let tauxFrais = 0;

    if (montant >= 5000 && montant <= 99999) {
        tauxFrais = 3;
    } else if (montant >= 100000 && montant <= 300000) {
        tauxFrais = 2;
    } else if (montant >= 300001 && montant <= 500000) {
        tauxFrais = 1;
    } else {
        tauxFrais = 0;
    }

    let montantFrais = montant * tauxFrais / 100;

    let montantNet = montant - montantFrais;

    let montantMAD = montantNet * TAUX;

    mInitial.innerHTML = formatNombre(montant) + " FCFA";

    pourcentage.innerHTML = tauxFrais + " %";

    frais.innerHTML = formatNombre(montantFrais) + " FCFA";

    net.innerHTML = formatNombre(montantNet) + " FCFA";

    mad.innerHTML = formatNombre(montantMAD) + " MAD";

    const message =
`Bonjour Your Money.
Je souhaite envoyer ${formatNombre(montant)} FCFA.
Après simulation, le bénéficiaire recevra ${formatNombre(montantMAD)} MAD.
Je souhaite poursuivre le transfert.`;

    whatsapp.href =
`https://wa.me/${NUMERO}?text=${encodeURIComponent(message)}`;

}

bouton.addEventListener("click", calculerSimulation);

input.addEventListener("input", function () {

    let valeur = this.value.replace(/\D/g, "");

    if (valeur === "") {
        this.value = "";
        return;
    }

    this.value = parseInt(valeur).toLocaleString("fr-FR");

});