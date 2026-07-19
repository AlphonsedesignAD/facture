// ===================================
// RESULTAT.JS - Génération des factures
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const donnees = chargerDonnees('factureData');
    const design = sessionStorage.getItem('designChoisi');

    if (!donnees || !design) {
        alert('Données manquantes. Veuillez recommencer.');
        window.location.href = 'formulaire.html';
        return;
    }

    const container = document.getElementById('factureContainer');

    switch (design) {
        case 'classique':
            container.innerHTML = genererFactureClassique(donnees);
            break;
        case 'moderne':
            container.innerHTML = genererFactureModerne(donnees);
            break;
        case 'corporate':
            container.innerHTML = genererFactureCorporate(donnees);
            break;
        default:
            container.innerHTML = genererFactureClassique(donnees);
    }
});

function imprimerFacture() {
    window.print();
}

// ===================================
// DESIGN 1 : CLASSIQUE
// ===================================
function genererFactureClassique(d) {
    const articles = d.articles.map((art, i) => `
        <tr>
            <td class="fc-art-num">${art.numero}</td>
            <td>
                <span class="fc-art-nom">${escapeHtml(art.nom)}</span>
                ${art.description ? `<span class="fc-art-desc">${escapeHtml(art.description)}</span>` : ''}
            </td>
            <td>${art.quantite} unité(s)</td>
            <td>${formatMontant(art.prixUnitaire)}</td>
            <td>${art.tauxTVA}%</td>
            <td>${formatMontant(art.totalHT)}</td>
        </tr>
    `).join('');

    const metaRow = `
        ${d.facture.date ? `<th>Date de facture</th>` : ''}
        ${d.facture.dateLivraison ? `<th>Date de livraison</th>` : ''}
        ${d.facture.conditions ? `<th>Conditions de règlement</th>` : ''}
        ${d.facture.echeance ? `<th>Échéance de paiement</th>` : ''}
    `;

    const metaData = `
        ${d.facture.date ? `<td>${formatDate(d.facture.date)}</td>` : ''}
        ${d.facture.dateLivraison ? `<td>${formatDate(d.facture.dateLivraison)}</td>` : ''}
        ${d.facture.conditions ? `<td>${escapeHtml(d.facture.conditions)}</td>` : ''}
        ${d.facture.echeance ? `<td>${formatDate(d.facture.echeance)}</td>` : ''}
    `;

    return `
    <div class="facture-classique">
        <div class="fc-top-bar"></div>
        <div class="fc-body">
            <div class="fc-header">
                <div class="fc-invoice-ref">FACTURE N° ${escapeHtml(d.facture.numero)}</div>
            </div>

            <div class="fc-title-section">
                <div class="fc-title">FACTURE</div>
            </div>

            <div class="fc-parties">
                <div class="fc-partie">
                    <div class="fc-partie-title">Facturé par</div>
                    <p>
                        <strong>${escapeHtml(d.emetteur.nom)}</strong><br>
                        ${escapeHtml(d.emetteur.adresse)}<br>
                        ${escapeHtml(d.emetteur.ville)}
                        ${d.emetteur.tel ? `<br>${escapeHtml(d.emetteur.tel)}` : ''}
                        ${d.emetteur.email ? `<br>${escapeHtml(d.emetteur.email)}` : ''}
                        ${d.emetteur.siret ? `<br>SIRET : ${escapeHtml(d.emetteur.siret)}` : ''}
                        ${d.emetteur.tva ? `<br>TVA : ${escapeHtml(d.emetteur.tva)}` : ''}
                    </p>
                </div>
                <div class="fc-partie" style="text-align:right">
                    <div class="fc-partie-title">Facturé à</div>
                    <p>
                        <strong>${escapeHtml(d.client.nom)}</strong><br>
                        ${escapeHtml(d.client.adresse)}<br>
                        ${escapeHtml(d.client.ville)}
                        ${d.client.tel ? `<br>${escapeHtml(d.client.tel)}` : ''}
                        ${d.client.email ? `<br>${escapeHtml(d.client.email)}` : ''}
                    </p>
                </div>
            </div>

            ${(d.facture.date || d.facture.dateLivraison || d.facture.conditions || d.facture.echeance) ? `
            <table class="fc-meta-table">
                <thead><tr>${metaRow}</tr></thead>
                <tbody><tr>${metaData}</tr></tbody>
            </table>
            ` : ''}

            <table class="fc-articles-table">
                <thead>
                    <tr>
                        <th style="width:40px">#</th>
                        <th>Description</th>
                        <th>Quantité</th>
                        <th>Prix HT</th>
                        <th>TVA</th>
                        <th>Sous-total HT</th>
                    </tr>
                </thead>
                <tbody>${articles}</tbody>
            </table>

            <div class="fc-totaux">
                <div class="fc-total-row">
                    <span>Sous-total HT</span>
                    <span class="fc-total-amount">${formatMontant(d.totaux.sousTotalHT)}</span>
                </div>
                <div class="fc-total-row">
                    <span>Total TVA</span>
                    <span class="fc-total-amount">${formatMontant(d.totaux.totalTVA)}</span>
                </div>
                ${d.totaux.acompte > 0 ? `
                <div class="fc-total-row">
                    <span>Acompte versé</span>
                    <span class="fc-total-amount">(-) ${formatMontant(d.totaux.acompte)}</span>
                </div>
                ` : ''}
                <div class="fc-total-row final">
                    <span>Montant Total TTC</span>
                    <span class="fc-total-amount">${formatMontant(d.totaux.totalTTC)}</span>
                </div>
            </div>

            ${(d.banque.nom || d.banque.iban || d.banque.bic) ? `
            <div class="fc-banque">
                <h4>Informations bancaires</h4>
                <p>
                    ${d.banque.nom ? `Banque : ${escapeHtml(d.banque.nom)}<br>` : ''}
                    ${d.banque.iban ? `IBAN : ${escapeHtml(d.banque.iban)}<br>` : ''}
                    ${d.banque.bic ? `BIC/SWIFT : ${escapeHtml(d.banque.bic)}` : ''}
                </p>
            </div>
            ` : ''}

            ${d.notes ? `
            <div class="fc-notes">
                <h4>Notes</h4>
                <p>${escapeHtml(d.notes)}</p>
            </div>
            ` : ''}

            <div class="fc-footer">
                ${d.mentionsLegales || 'En cas de retard, une pénalité au taux annuel de 5% sera appliquée.'}
            </div>
        </div>
    </div>
    `;
}

// ===================================
// DESIGN 2 : PROFORMA MODERNE
// ===================================
function genererFactureModerne(d) {
    const articles = d.articles.map((art) => `
        <tr>
            <td>${art.quantite}</td>
            <td>${escapeHtml(art.nom)}${art.description ? `<br><small style="color:#888">${escapeHtml(art.description)}</small>` : ''}</td>
            <td>${formatMontant(art.prixUnitaire)}</td>
            <td>${art.tauxTVA}%</td>
            <td><strong>${formatMontant(art.totalHT)}</strong></td>
        </tr>
    `).join('');

    return `
    <div class="facture-moderne">
        <div class="fm-bg-shapes">
            <div class="fm-shape fm-shape-1"></div>
            <div class="fm-shape fm-shape-2"></div>
        </div>
        <div class="fm-body">
            <div class="fm-header">
                <div class="fm-big-title">FACTURE<br>PROFORMA</div>
                <div class="fm-emetteur">
                    <p>
                        <strong>${escapeHtml(d.emetteur.nom)}</strong><br>
                        ${escapeHtml(d.emetteur.adresse)}<br>
                        ${escapeHtml(d.emetteur.ville)}
                        ${d.emetteur.siret ? `<br>SIRET : ${escapeHtml(d.emetteur.siret)}` : ''}
                    </p>
                </div>
            </div>

            <div class="fm-info-row">
                <div class="fm-info-col">
                    <span class="fm-info-label">Facturé à</span>
                    <div class="fm-info-value">
                        <strong>${escapeHtml(d.client.nom)}</strong><br>
                        ${escapeHtml(d.client.adresse)}<br>
                        ${escapeHtml(d.client.ville)}
                        ${d.client.tel ? `<br>${escapeHtml(d.client.tel)}` : ''}
                        ${d.client.email ? `<br>${escapeHtml(d.client.email)}` : ''}
                    </div>
                </div>
                <div class="fm-info-col">
                    <span class="fm-info-label">Envoyé à</span>
                    <div class="fm-info-value">
                        ${escapeHtml(d.emetteur.nom)}<br>
                        ${escapeHtml(d.emetteur.adresse)}<br>
                        ${escapeHtml(d.emetteur.ville)}
                        ${d.emetteur.email ? `<br>${escapeHtml(d.emetteur.email)}` : ''}
                    </div>
                </div>
                <div class="fm-info-col fm-meta-right">
                    <div class="fm-meta-row">
                        <span class="fm-meta-label">Facture N°</span>
                        <span class="fm-meta-value">${escapeHtml(d.facture.numero)}</span>
                    </div>
                    ${d.facture.date ? `
                    <div class="fm-meta-row">
                        <span class="fm-meta-label">Date</span>
                        <span class="fm-meta-value">${formatDate(d.facture.date)}</span>
                    </div>
                    ` : ''}
                    ${d.facture.echeance ? `
                    <div class="fm-meta-row">
                        <span class="fm-meta-label">Échéance</span>
                        <span class="fm-meta-value">${formatDate(d.facture.echeance)}</span>
                    </div>
                    ` : ''}
                    ${d.facture.dateLivraison ? `
                    <div class="fm-meta-row">
                        <span class="fm-meta-label">Livraison</span>
                        <span class="fm-meta-value">${formatDate(d.facture.dateLivraison)}</span>
                    </div>
                    ` : ''}
                </div>
            </div>

            <table class="fm-articles-table">
                <thead>
                    <tr>
                        <th style="width:60px">QTÉ</th>
                        <th>DÉSIGNATION</th>
                        <th>PRIX UNIT. HT</th>
                        <th>TVA</th>
                        <th>MONTANT HT</th>
                    </tr>
                </thead>
                <tbody>${articles}</tbody>
            </table>

            <div class="fm-totaux">
                <div class="fm-total-row">
                    <span class="fm-total-label">Total HT</span>
                    <span class="fm-total-amount">${formatMontant(d.totaux.sousTotalHT)}</span>
                </div>
                <div class="fm-total-row">
                    <span class="fm-total-label">Total TVA</span>
                    <span class="fm-total-amount">${formatMontant(d.totaux.totalTVA)}</span>
                </div>
                ${d.totaux.acompte > 0 ? `
                <div class="fm-total-row">
                    <span class="fm-total-label">Acompte</span>
                    <span class="fm-total-amount">(-) ${formatMontant(d.totaux.acompte)}</span>
                </div>
                ` : ''}
                <div class="fm-total-row grand-total">
                    <span>TOTAL TTC</span>
                    <span>${formatMontant(d.totaux.totalTTC)}</span>
                </div>
            </div>

            ${(d.facture.conditions || d.banque.nom) ? `
            <div class="fm-conditions">
                ${d.facture.conditions ? `
                <div class="fm-conditions-title">Conditions et modalités de paiement</div>
                <p>${escapeHtml(d.facture.conditions)}</p>
                ` : ''}
                ${(d.banque.nom || d.banque.iban || d.banque.bic) ? `
                <div class="fm-banque">
                    ${d.banque.nom ? `${escapeHtml(d.banque.nom)}<br>` : ''}
                    ${d.banque.iban ? `IBAN : ${escapeHtml(d.banque.iban)}<br>` : ''}
                    ${d.banque.bic ? `BIC/SWIFT : ${escapeHtml(d.banque.bic)}` : ''}
                </div>
                ` : ''}
            </div>
            ` : ''}

            ${d.notes ? `<div class="fm-footer">${escapeHtml(d.notes)}</div>` : ''}
            ${d.mentionsLegales ? `<div class="fm-footer">${escapeHtml(d.mentionsLegales)}</div>` : ''}
        </div>
    </div>
    `;
}

// ===================================
// DESIGN 3 : CORPORATE PREMIUM
// ===================================
function genererFactureCorporate(d) {
    const articles = d.articles.map((art, i) => `
        <tr>
            <td>${String(i + 1).padStart(2, '0')}.</td>
            <td>
                <span class="fco-art-nom">${escapeHtml(art.nom)}</span>
                ${art.description ? `<span class="fco-art-desc">${escapeHtml(art.description)}</span>` : ''}
            </td>
            <td>${formatMontant(art.prixUnitaire)}</td>
            <td>${art.quantite}</td>
            <td>${art.tauxTVA}%</td>
            <td><strong>${formatMontant(art.totalHT)}</strong></td>
        </tr>
    `).join('');

    return `
    <div class="facture-corporate">
        <div class="fco-header">
            <div class="fco-header-left">
                <div class="fco-logo-area">
                    <div class="fco-logo-icon">
                        <i class="fas fa-building"></i>
                    </div>
                    <div>
                        <div class="fco-company-name">${escapeHtml(d.emetteur.nom)}</div>
                        ${d.emetteur.siret ? `<div class="fco-company-sub">SIRET : ${escapeHtml(d.emetteur.siret)}</div>` : ''}
                    </div>
                </div>
            </div>
            <div class="fco-header-right">
                <div class="fco-ref-num">Numéro de facture</div>
                <div class="fco-ref-value">${escapeHtml(d.facture.numero)}</div>
                ${d.facture.date ? `<div class="fco-date">Date : ${formatDate(d.facture.date)}</div>` : ''}
                ${d.facture.echeance ? `<div class="fco-date">Échéance : ${formatDate(d.facture.echeance)}</div>` : ''}
            </div>
        </div>
        <div class="fco-gold-strip"></div>

        <div class="fco-body">
            <div class="fco-title-row">
                <div>
                    <div class="fco-main-title">FACTURE</div>
                    ${d.facture.date ? `<div style="color:#888;font-size:0.875rem;margin-top:4px">${escapeHtml(d.emetteur.nom)}, ${formatDate(d.facture.date)}</div>` : ''}
                </div>
                <div class="fco-total-due">
                    <div class="fco-total-due-label">Montant dû</div>
                    <div class="fco-total-due-amount">${formatMontant(d.totaux.totalTTC)}</div>
                </div>
            </div>

            <div class="fco-parties">
                <div class="fco-partie">
                    <div class="fco-partie-title">Facturé par</div>
                    <p>
                        <strong>${escapeHtml(d.emetteur.nom)}</strong><br>
                        ${escapeHtml(d.emetteur.adresse)}<br>
                        ${escapeHtml(d.emetteur.ville)}
                        ${d.emetteur.tel ? `<br>${escapeHtml(d.emetteur.tel)}` : ''}
                        ${d.emetteur.email ? `<br>${escapeHtml(d.emetteur.email)}` : ''}
                        ${d.emetteur.tva ? `<br>N° TVA : ${escapeHtml(d.emetteur.tva)}` : ''}
                    </p>
                </div>
                <div class="fco-partie">
                    <div class="fco-partie-title">Facturé à</div>
                    <p>
                        <strong>${escapeHtml(d.client.nom)}</strong><br>
                        ${escapeHtml(d.client.adresse)}<br>
                        ${escapeHtml(d.client.ville)}
                        ${d.client.tel ? `<br>${escapeHtml(d.client.tel)}` : ''}
                        ${d.client.email ? `<br>${escapeHtml(d.client.email)}` : ''}
                    </p>
                </div>
            </div>

            <table class="fco-articles-table">
                <thead>
                    <tr>
                        <th style="width:50px">N°</th>
                        <th>Désignation</th>
                        <th>Prix HT</th>
                        <th>Qté</th>
                        <th>TVA</th>
                        <th>Total HT</th>
                    </tr>
                </thead>
                <tbody>${articles}</tbody>
            </table>

            <div class="fco-bottom-section">
                <div class="fco-bottom-left">
                    ${(d.banque.nom || d.banque.iban) ? `
                    <div class="fco-payment-title">Méthode de paiement</div>
                    <div class="fco-payment-info">
                        ${d.banque.nom ? `Banque : ${escapeHtml(d.banque.nom)}<br>` : ''}
                        ${d.banque.iban ? `IBAN : ${escapeHtml(d.banque.iban)}<br>` : ''}
                        ${d.banque.bic ? `BIC : ${escapeHtml(d.banque.bic)}` : ''}
                    </div>
                    ` : ''}
                    ${d.facture.conditions ? `
                    <div class="fco-terms-title">Conditions de paiement</div>
                    <div class="fco-terms-text">${escapeHtml(d.facture.conditions)}</div>
                    ` : ''}
                    ${d.notes ? `
                    <div class="fco-terms-title">Notes</div>
                    <div class="fco-terms-text">${escapeHtml(d.notes)}</div>
                    ` : ''}
                </div>
                <div class="fco-totaux">
                    <div class="fco-total-row">
                        <span class="fco-total-label">Sous-total HT</span>
                        <span class="fco-total-amount">${formatMontant(d.totaux.sousTotalHT)}</span>
                    </div>
                    <div class="fco-total-row">
                        <span class="fco-total-label">Total TVA</span>
                        <span class="fco-total-amount">${formatMontant(d.totaux.totalTVA)}</span>
                    </div>
                    ${d.totaux.acompte > 0 ? `
                    <div class="fco-total-row">
                        <span class="fco-total-label">Acompte versé</span>
                        <span class="fco-total-amount">(-) ${formatMontant(d.totaux.acompte)}</span>
                    </div>
                    ` : ''}
                    <div class="fco-total-row final">
                        <span>TOTAL TTC</span>
                        <span>${formatMontant(d.totaux.totalTTC)}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="fco-footer">
            <div class="fco-footer-item">
                <i class="fas fa-globe"></i>
                <span>${d.emetteur.email || 'contact@entreprise.fr'}</span>
            </div>
            <div class="fco-footer-item">
                <i class="fas fa-phone"></i>
                <span>${d.emetteur.tel || '+33 0 00 00 00 00'}</span>
            </div>
            <div class="fco-footer-item">
                <i class="fas fa-map-marker-alt"></i>
                <span>${d.emetteur.ville || 'France'}</span>
            </div>
        </div>
        ${d.mentionsLegales ? `<div class="fco-footer-mentions">${escapeHtml(d.mentionsLegales)}</div>` : ''}
    </div>
    `;
}

// Utilitaire : échapper les caractères HTML
function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}