import { processTransfer } from "../model/data.js";
import { setupRecharge } from "./recharge.js";
import { setupPayer } from "./payer.js";

const user = JSON.parse(sessionStorage.getItem("currentuser"));

if (!user) {
    window.location.href = "/src/view/index.html";
}

const welcome_message = document.getElementById("welcome_message");
welcome_message.textContent = "Bonjour " + user.nom;

const balance = document.getElementById("balance");

function updateBalanceDisplay() {
    balance.textContent = user.compte.solde + " " + user.compte.devise;
}
updateBalanceDisplay();

function remplir(transactions) {
    const tbody = document.getElementById("recents");
    tbody.innerHTML = "";
    
    transactions.forEach(t => {
        const newrow = tbody.insertRow();
        const datecell = newrow.insertCell(0);
        const descriptioncell = newrow.insertCell(1);
        const typecell = newrow.insertCell(2);
        const amountcell = newrow.insertCell(3);
        
        datecell.textContent = t.date;
        descriptioncell.textContent = t.name;
        typecell.textContent = t.type;
        amountcell.textContent = t.amount;
        
        if (t.type === "+") {
            typecell.style.color = "green";
        } else {
            typecell.style.color = "red";
        }
    });
}

remplir(user.transaction);

const btnlogout = document.getElementById("logout");
btnlogout.onclick = function() {
    sessionStorage.clear();
    window.location.href = "/src/view/index.html";
};

const choix = document.getElementById("choix");
choix.addEventListener("change", () => {
    const tbody = document.getElementById("recents");
    let filtered = [];
    
    if (choix.value == "entrés") {
        filtered = user.transaction.filter(t => t.type == "+");
    } else if (choix.value == "sorties") {
        filtered = user.transaction.filter(t => t.type == "-");
    } else {
        filtered = user.transaction;
    }
    remplir(filtered);
});

const btntransefrer = document.getElementById("transferer");
const transferersection = document.getElementById("transferersection");

btntransefrer.addEventListener("click", () => {
    if (transferersection.style.display === "block") {
        transferersection.style.display = "none";
    } else {
        transferersection.style.display = "block";
    }
});

const inputnamedestination = document.getElementById("name");
const inputnumcomptedestination = document.getElementById("numcompte");
const inputmontant = document.getElementById("Montant");
const btnvalide = document.getElementById("valide");

btnvalide.addEventListener("click", () => {
    const nom = inputnamedestination.value;
    const num = inputnumcomptedestination.value;
    const Montant = parseFloat(inputmontant.value); 
    
    if (!nom || !num || isNaN(Montant) || Montant <= 0) {
        alert("Veuillez remplir correctement tous les champs.");
        return;
    }

    btnvalide.textContent = "Traitement...";
    btnvalide.disabled = true;

    processTransfer(user.email, nom, num, Montant)
        .then(function(updatedUser) {
            // Update local user object properties
            user.compte = updatedUser.compte;
            user.transaction = updatedUser.transaction;

            // Update Session Storage
            sessionStorage.setItem("currentuser", JSON.stringify(user));
            
            // Update UI
            updateBalanceDisplay();
            remplir(user.transaction);
            
            alert("Virement effectué avec succès !");
            
            // Reset inputs and hide section
            inputnamedestination.value = "";
            inputnumcomptedestination.value = "";
            inputmontant.value = "";
            transferersection.style.display = "none";
        })
        .catch(function(error) {
            alert(error);
        })
        .finally(function() {
            btnvalide.textContent = "Valider";
            btnvalide.disabled = false;
        });
});

function refreshUI() {
    updateBalanceDisplay();
    remplir(user.transaction);
}

setupRecharge(user, refreshUI);
setupPayer(user, refreshUI);
