import { processPayment } from "../model/data.js";

export function setupPayer(user, updateUI) {
    const btnPayer = document.getElementById("payer");
    const sectionPayer = document.getElementById("payersection");
    const btnValidePayer = document.getElementById("validePayer");
    const inputCode = document.getElementById("codeFacture");
    const inputMontant = document.getElementById("montantFacture");

    btnPayer.addEventListener("click", () => {
        if (sectionPayer.style.display === "block") {
            sectionPayer.style.display = "none";
        } else {
            sectionPayer.style.display = "block";
        }
    });

    btnValidePayer.addEventListener("click", () => {
        const code = inputCode.value;
        const montant = parseFloat(inputMontant.value);

        if (!code || isNaN(montant) || montant <= 0) {
            alert("Veuillez remplir correctement tous les champs.");
            return;
        }

        btnValidePayer.textContent = "Traitement...";
        btnValidePayer.disabled = true;

        processPayment(user.email, code, montant)
            .then(function(updatedUser) {
                user.compte = updatedUser.compte;
                user.transaction = updatedUser.transaction;

                sessionStorage.setItem("currentuser", JSON.stringify(user));

                updateUI();

                alert("Paiement effectué avec succès !");
                inputCode.value = "";
                inputMontant.value = "";
                sectionPayer.style.display = "none";
            })
            .catch(function(error) {
                alert(error);
            })
            .finally(function() {
                btnValidePayer.textContent = "Payer";
                btnValidePayer.disabled = false;
            });
    });
}
