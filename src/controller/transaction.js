const user = JSON.parse(sessionStorage.getItem("currentuser"));

if (!user) {
    window.location.href = "/src/view/index.html";
}

function remplir(userData) {
    const tbody = document.getElementById("recents");
    tbody.innerHTML = "";

    userData.transaction.forEach(transaction => {
        const newrow = tbody.insertRow();
        const datecell = newrow.insertCell(0);
        const descriptioncell = newrow.insertCell(1);
        const typecell = newrow.insertCell(2);
        const amountcell = newrow.insertCell(3);

        datecell.textContent = transaction.date;
        descriptioncell.textContent = transaction.name;
        typecell.textContent = transaction.type;
        amountcell.textContent = transaction.amount;
    });
}

remplir(user);

const choix = document.getElementById("choix");
choix.addEventListener("change", () => {
    const tbody = document.getElementById("recents");
    tbody.innerHTML = "";

    const filteredTransactions = user.transaction.filter(transaction => {
        if (choix.value === "entrés") {
            return transaction.type === "+";
        } else if (choix.value === "sorties") {
            return transaction.type === "-";
        } else {
            return true;
        }
    });

    filteredTransactions.forEach(transaction => {
        const newrow = tbody.insertRow();
        const datecell = newrow.insertCell(0);
        const descriptioncell = newrow.insertCell(1);
        const typecell = newrow.insertCell(2);
        const amountcell = newrow.insertCell(3);

        datecell.textContent = transaction.date;
        descriptioncell.textContent = transaction.name;
        typecell.textContent = transaction.type;
        amountcell.textContent = transaction.amount;
    });
});

const btnlogout = document.getElementById("logout");
btnlogout.onclick = function() {
    sessionStorage.clear();
    window.location.href = "/src/view/index.html";
};