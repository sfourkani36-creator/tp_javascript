const comptesUtilisateurs = [
  {
    nom: "Ali",
    email: "ali@gmail.com",
    password: "ali",
    compte: {
      numcompte: "789642",
      solde: 12500,
      devise: "MAD"
    },
    transaction: [{
      type: "-",
      name: "virement",
      date: "24/12/2025",
      amount: "2000"
    }, {
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    }, {
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  },
  {
    nom: "Ghita",
    email: "ghita.r@outlook.fr",
    password: "password123",
    compte: {
      numcompte: "24545",
      solde: 90000,
      devise: "£"
    },
    transaction: [{
      type: "+",
      name: "depot",
      date: "22/12/2025",
      amount: "1500"
    }, {
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    }, {
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  },
  {
    nom: "Aya",
    email: "aya@yahoo.com",
    password: "secure_pass_45",
    compte: {
      numcompte: "29853",
      solde: 14040,
      devise: "$"
    },
    transaction: [{
      type: "-",
      name: "achat en ligne",
      date: "23/12/2025",
      amount: "450"
    }, {
      type: "+",
      name: "salaire",
      date: "1/12/2025",
      amount: "18000"
    }, {
      type: "-",
      name: "virement",
      date: "31/12/2025",
      amount: "7000"
    }]
  }
];

function finduser(email, password) {
  return comptesUtilisateurs.find(user => user.email === email && user.password === password);
}

function finduserBynumcompte(nom, num) {
  return comptesUtilisateurs.find(user => user.nom === nom && user.compte.numcompte === num);
}

function creatTransaction(type, name, date, amount) {
  return {
    type: type,
    name: name,
    date: date,
    amount: amount
  };
}

// Promise-based functions

function processTransfer(senderEmail, receiverName, receiverAccount, amount) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const sender = comptesUtilisateurs.find(u => u.email === senderEmail);
      const receiver = comptesUtilisateurs.find(u => u.nom === receiverName && u.compte.numcompte === receiverAccount);

      if (!sender) {
        reject("Erreur: Expéditeur non trouvé.");
        return;
      }

      if (!receiver) {
        reject("Destinataire introuvable.");
        return;
      }

      if (sender.compte.solde < amount) {
        reject("Solde insuffisant.");
        return;
      }

      // Execute Transfer
      sender.compte.solde -= amount;
      sender.transaction.push(creatTransaction("-", "Virement à " + receiver.nom, new Date().toLocaleDateString(), amount.toString()));

      receiver.compte.solde += amount;
      receiver.transaction.push(creatTransaction("+", "Virement de " + sender.nom, new Date().toLocaleDateString(), amount.toString()));

      resolve(sender); // Return updated sender
    }, 1000);
  });
}

function processRecharge(userEmail, amount) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const user = comptesUtilisateurs.find(u => u.email === userEmail);

      if (!user) {
        reject("Utilisateur non trouvé.");
        return;
      }

      if (amount <= 0) {
        reject("Montant invalide.");
        return;
      }

      user.compte.solde += amount;
      user.transaction.push(creatTransaction("+", "Recharge", new Date().toLocaleDateString(), amount.toString()));

      resolve(user);
    }, 1000);
  });
}

function processPayment(userEmail, billCode, amount) {
  return new Promise(function(resolve, reject) {
    setTimeout(function() {
      const user = comptesUtilisateurs.find(u => u.email === userEmail);

      if (!user) {
        reject("Utilisateur non trouvé.");
        return;
      }

      if (amount <= 0) {
        reject("Montant invalide.");
        return;
      }

      if (user.compte.solde < amount) {
        reject("Solde insuffisant.");
        return;
      }

      user.compte.solde -= amount;
      user.transaction.push(creatTransaction("-", "Paiement Facture: " + billCode, new Date().toLocaleDateString(), amount.toString()));

      resolve(user);
    }, 1000);
  });
}

export {
  finduser,
  finduserBynumcompte,
  creatTransaction,
  processTransfer,
  processRecharge,
  processPayment
};