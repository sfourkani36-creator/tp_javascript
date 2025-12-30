import { processRecharge } from "../model/data.js";

export function setupRecharge(user, updateUI) {
    const btnRecharge = document.getElementById("recharger");
    const sectionRecharge = document.getElementById("rechargersection");
    const btnValideRecharge = document.getElementById("valideRecharge");
    const inputMontant = document.getElementById("montantRecharge");

    btnRecharge.addEventListener("click", () => {
        if (sectionRecharge.style.display === "block") {
            sectionRecharge.style.display = "none";
        } else {
            sectionRecharge.style.display = "block";
        }
    });

    btnValideRecharge.addEventListener("click", () => {
        const montant = parseFloat(inputMontant.value);

        if (isNaN(montant) || montant <= 0) {
            alert("Veuillez entrer un montant valide.");
            return;
        }

        btnValideRecharge.textContent = "Traitement...";
        btnValideRecharge.disabled = true;

        processRecharge(user.email, montant)
            .then(function(updatedUser) {
                user.compte = updatedUser.compte;
                user.transaction = updatedUser.transaction;

                sessionStorage.setItem("currentuser", JSON.stringify(user));

                updateUI();

                alert("Recharge effectuée avec succès !");
                inputMontant.value = "";
                sectionRecharge.style.display = "none";
            })
            .catch(function(error) {
                alert(error);
            })
    });
}
