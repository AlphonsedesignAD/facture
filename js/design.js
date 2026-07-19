// ===================================
// DESIGN.JS - Version corrigée
// ===================================

// Variable globale
var designSelectionne = null;

// Quand la page est chargée
document.addEventListener('DOMContentLoaded', function () {

    // Restaurer la sélection précédente si elle existe
    var designSauve = sessionStorage.getItem('designChoisi');
    if (designSauve) {
        var cardSauvee = document.querySelector('[data-design="' + designSauve + '"]');
        if (cardSauvee) {
            selectionnerDesign(cardSauvee);
        }
    }

    // ✅ BOUTON GENERER - Attaché directement ici
    document.getElementById('btnGenerer').addEventListener('click', function () {
        if (!designSelectionne) {
            alert('Veuillez sélectionner un design.');
            return;
        }
        sessionStorage.setItem('designChoisi', designSelectionne);
        window.location.href = 'resultat.html';
    });

});

// ===================================
// SÉLECTIONNER UN DESIGN
// ===================================
function selectionnerDesign(card) {
    // Retirer la sélection sur toutes les cartes
    var toutesLesCartes = document.querySelectorAll('.design-card');
    toutesLesCartes.forEach(function (c) {
        c.classList.remove('selected');
    });

    // Sélectionner la carte cliquée
    card.classList.add('selected');
    designSelectionne = card.getAttribute('data-design');

    // Activer le bouton Générer
    var btnGenerer = document.getElementById('btnGenerer');
    btnGenerer.disabled = false;
    btnGenerer.style.opacity = '1';
    btnGenerer.style.cursor = 'pointer';

    // Sauvegarder
    sessionStorage.setItem('designChoisi', designSelectionne);
}