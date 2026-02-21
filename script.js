// Enregistrement Étudiants
if (document.getElementById("formEtudiant")) {
document.getElementById("formEtudiant").addEventListener("submit", function(e){
e.preventDefault();

let nom = document.getElementById("nom").value;
let matricule = document.getElementById("matricule").value;
let promotion = document.getElementById("promotion").value;

let etudiants = JSON.parse(localStorage.getItem("etudiants")) || [];

etudiants.push({nom, matricule, promotion});
localStorage.setItem("etudiants", JSON.stringify(etudiants));

alert("Étudiant enregistré !");
this.reset();
afficherEtudiants();
});
}

function afficherEtudiants(){
let liste = document.getElementById("listeEtudiants");
if(!liste) return;

liste.innerHTML="";
let etudiants = JSON.parse(localStorage.getItem("etudiants")) || [];

etudiants.forEach(e=>{
let li = document.createElement("li");
li.textContent = e.nom + " - " + e.matricule + " - " + e.promotion;
liste.appendChild(li);
});
}
afficherEtudiants();


// Enregistrement Paiements
if (document.getElementById("formPaiement")) {
document.getElementById("formPaiement").addEventListener("submit", function(e){
e.preventDefault();

let matricule = document.getElementById("matriculePaiement").value;
let montant = document.getElementById("montant").value;
let date = document.getElementById("datePaiement").value;

let paiements = JSON.parse(localStorage.getItem("paiements")) || [];

paiements.push({matricule, montant, date});
localStorage.setItem("paiements", JSON.stringify(paiements));

alert("Paiement enregistré !");
this.reset();
});
}


// Affichage Paiements
function afficherPaiements(){
let liste = document.getElementById("listePaiements");
if(!liste) return;

liste.innerHTML="";
let paiements = JSON.parse(localStorage.getItem("paiements")) || [];

paiements.forEach(p=>{
let li = document.createElement("li");
li.textContent = "Matricule: " + p.matricule + " | Montant: $" + p.montant + " | Date: " + p.date;
liste.appendChild(li);
});
}
afficherPaiements();