// Attente du chargement complet du DOM
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("calcForm");
    const num1Input = document.getElementById("num1");
    const num2Input = document.getElementById("num2");

    const sumResult = document.getElementById("sum");
    const diffResult = document.getElementById("difference");
    const prodResult = document.getElementById("product");
    const quotResult = document.getElementById("quotient");
    const errorMsg = document.getElementById("error");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Empêche le rechargement de la page
        errorMsg.textContent = ""; // Réinitialise les erreurs

        // Récupération des valeurs
        const num1 = num1Input.value.trim();
        const num2 = num2Input.value.trim();

        // Vérification des champs remplis
        if (num1 === "" || num2 === "") {
            errorMsg.textContent = "Veuillez remplir les deux champs.";
            return;
        }

        // Vérification que ce sont bien des nombres
        if (isNaN(num1) || isNaN(num2)) {
            errorMsg.textContent = "Veuillez saisir uniquement des valeurs numériques.";
            return;
        }

        // Conversion en nombres
        const a = parseFloat(num1);
        const b = parseFloat(num2);

        // Calculs
        sumResult.textContent = `Somme : ${a + b}`;
        diffResult.textContent = `Différence : ${a - b}`;
        prodResult.textContent = `Produit : ${a * b}`;

        // Gestion de la division par zéro
        if (b === 0) {
            quotResult.textContent = "";
            errorMsg.textContent = "Erreur : Division par zéro impossible.";
        } else {
            quotResult.textContent = `Quotient : ${(a / b).toFixed(2)}`;
        }
    });
});