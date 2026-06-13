// Plateau initial du Songo
let plateau = {
    N1: 5,
    N2: 5,
    N3: 5,
    N4: 5,
    N5: 5,
    N6: 5,
    N7: 5,

    S1: 5,
    S2: 5,
    S3: 5,
    S4: 5,
    S5: 5,
    S6: 5,
    S7: 5
};

// Scores
let scoreNord = 0;
let scoreSud = 0;

// Tour courant
let tour = "Sud";

// Mise à jour de l'affichage
function afficherPlateau() {

    for (let caseId in plateau) {

        const bouton = document.getElementById(caseId);

        bouton.innerHTML = `
            <span>${caseId}</span>
            <strong>${plateau[caseId]}</strong>
        `;
    }

    document.getElementById("scoreNord").textContent = scoreNord;
    document.getElementById("scoreSud").textContent = scoreSud;
    document.getElementById("tour").textContent = tour;
}

// Historique
function ajouterHistorique(message) {

    const liste = document.getElementById("listeHistorique");

    const item = document.createElement("li");

    item.textContent = message;

    liste.appendChild(item);
}

function priseEnChaine(derniereCase, ordre) {

    let position = ordre.indexOf(derniereCase);

    let totalCapture = 0;

    let casesCapturees = [];

    let caseProtegee = (tour === "Sud") ? "N1" : "S1";

    while (position >= 0) {

        let caseCourante = ordre[position];

        if (tour === "Sud" && ! caseCourante.startsWith("N")) {
            
            break;
        }

        if (tour === "Nord" && ! caseCourante.startsWith("S")) {
            break;
        }

        let graines = plateau[caseCourante];

        if (caseCourante === caseProtegee && totalCapture === 0) {
            break;
        }

        if (graines >= 2 && graines <= 4) {

            totalCapture += graines;

            casesCapturees.push({
                caseId: caseCourante,
                graines: graines
            });

            position--;

        } else {

            break;
        }   
    }

    casesCapturees.forEach(c => {
        plateau[c.caseId] = 0;
    });

    let adversaire = (tour === "Sud") ? "N" : "S";

    if (campVide(adversaire)) {
        
        casesCapturees.forEach(c => {
            plateau[c.caseId] = c.graines;
        });

        ajouterHistorique("Capture annulée : camp adverse vide");

        alert("Capture interdite : vous ne pouvez pas affamez l'adversaire.");

        return;
    }

    if (totalCapture > 0) {
        if (tour === "Sud") {
            scoreSud += totalCapture;
        } else {
            scoreNord += totalCapture;
        }
        
        ajouterHistorique(tour + " capture " + totalCapture + " graines");

        alert(tour + " capture " + totalCapture + " graines !"); 
    }
        
}

function campVide(camp) {

    let total = 0;

    for (let caseId in plateau) {
        
        if (caseId.startsWith(camp)) {
            total += plateau[caseId];
        }
    }

    return total === 0;
}

function doitNourrir() {
    
    adversaire;
    if (tour === "Sud") {
        adversaire = "N";
    } else {
        adversaire = "S";
    }

    return campVide(adversaire);
}

// Gestion des clics
function jouer(caseId) {

    let nombreGraines = plateau[caseId];

    let grenier = nombreGraines > 13;

    if (tour === "Sud" && ! caseId.startsWith("S")) {
        alert("C'est au tour du joueur Sud !");
        return;
    }
    if (tour === "Nord" && ! caseId.startsWith("N")) {
        alert("C'est au tour du joueur Nord !");
        return;
    }

    if (nombreGraines === 0) {
        alert("Cette case est vide !");
        return;
    }

    plateau[caseId] = 0;

    const ordre = ["N1", "N2", "N3", "N4", "N5", "N6", "N7", "S1", "S2", "S3", "S4", "S5", "S6", "S7"];

    let position = ordre.indexOf(caseId); 

    while (nombreGraines > 0) {

        position = (position + 1) % ordre.length;

        let caseSuivante = ordre[position];

        if (caseSuivante === caseId) {
            continue;
        }

        plateau[caseSuivante]++;
        nombreGraines--;
    } 

    let derniereCase = ordre[position];

    let estCampAdverse = false;

    if (tour === "Sud" && derniereCase.startsWith("N")) {
        estCampAdverse = true;
    }

    if (tour === "Nord" && derniereCase.startsWith("S")) {
        estCampAdverse = true;
    }

    if (estCampAdverse) {

        let grainesCaseFinale = plateau[derniereCase];

        let caseProtegee = (tour === "Sud") ? "N1" : "S1";

        if (grainesCaseFinale >= 2 && grainesCaseFinale <= 4 && derniereCase !== caseProtegee) {

            priseEnChaine(derniereCase, ordre) ;
        }   
    }

    async function chargerEtat() {
        const reponse = await fetch("etat.php");
        const data = await reponse.json();
        console.log(data);
    }

    setInterval(chargerEtat, 1000);

    document.getElementById("dernierCoup").textContent =
        "Case jouée : " + caseId;

    ajouterHistorique("Le joueur " + tour + " a joué " + caseId);

    if (scoreSud >= 40) {
        afficherPlateau();
        alert("Victoire du joueur Sud !");
        return;
    }

    if (scoreNord >= 40) {
        afficherPlateau();
        alert("Victoire du joueur Nord !");
        return;
    }

    if (tour === "Sud") {
        tour = "Nord";
    } else {
        tour = "Sud";
    }

    if (grainesRestantes() < 10) {
        
        alert("Fin de partie : moins de 10 graines.");

        return;
    }
    
    afficherPlateau();
    // Les règles du Songo seront ajoutées ici
}

function grainesRestantes() {
    
    let total = 0;

    for (let caseId in plateau) {
        total += plateau[caseId];
    }

    return total;
}

// Ajout des événements
const toutesLesCases = document.querySelectorAll(".case");

toutesLesCases.forEach(caseJeu => {

    caseJeu.addEventListener("click", function () {

        jouer(this.id);

    });

});

// Bouton connexion
document
.getElementById("btnConnecter")
.addEventListener("click", function () {

    const lien = document.getElementById("lien").value;

    if (lien === "") {
        alert("Entrez un code adversaire.");
        return;
    }

    alert("Connexion à : " + lien);
});

// Bouton règles
document
.getElementById("btnRegles")
.addEventListener("click", function () {

    alert(
        "Songo : chaque joueur choisit une case de son camp et distribue les graines dans le sens du jeu."
    );

});

// Bouton quitter
document
.getElementById("btnQuitter")
.addEventListener("click", function () {

    if (confirm("Voulez-vous quitter la partie ?")) {

        window.close();

    }

});

// Initialisation
afficherPlateau();