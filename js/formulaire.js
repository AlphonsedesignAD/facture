<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FacturePro - Informations de la Facture</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="form-page">

    <nav class="navbar navbar-form">
        <div class="nav-container">
            <a href="index.html" class="nav-logo">
                <i class="fas fa-file-invoice"></i>
                <span>FacturePro</span>
            </a>
            <div class="progress-nav">
                <div class="progress-step active">
                    <span class="ps-number">1</span>
                    <span class="ps-label">Informations</span>
                </div>
                <div class="progress-line"></div>
                <div class="progress-step">
                    <span class="ps-number">2</span>
                    <span class="ps-label">Design</span>
                </div>
                <div class="progress-line"></div>
                <div class="progress-step">
                    <span class="ps-number">3</span>
                    <span class="ps-label">Résultat</span>
                </div>
            </div>
        </div>
    </nav>

    <div class="form-page-wrapper">
        <div class="form-header">
            <h1>Informations de la facture</h1>
            <p>Remplissez les informations souhaitées — tous les champs sont optionnels</p>
        </div>

        <div class="invoice-form">

            <!-- SECTION ÉMETTEUR -->
            <div class="form-section">
                <div class="form-section-header">
                    <div class="form-section-icon teal">
                        <i class="fas fa-building"></i>
                    </div>
                    <div>
                        <h2>Vos informations (Émetteur)</h2>
                        <p>Informations de votre entreprise ou de vous-même</p>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-group span-2">
                        <label for="emetteurNom">Nom / Entreprise</label>
                        <div class="input-wrapper">
                            <i class="fas fa-user input-icon"></i>
                            <input type="text" id="emetteurNom" placeholder="Ex: Jean Dupont ou SARL Dupont">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurAdresse">Adresse</label>
                        <div class="input-wrapper">
                            <i class="fas fa-map-marker-alt input-icon"></i>
                            <input type="text" id="emetteurAdresse" placeholder="Ex: 12 rue de la Paix">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurVille">Code Postal & Ville</label>
                        <div class="input-wrapper">
                            <i class="fas fa-city input-icon"></i>
                            <input type="text" id="emetteurVille" placeholder="Ex: 75001 Paris">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurTel">Téléphone</label>
                        <div class="input-wrapper">
                            <i class="fas fa-phone input-icon"></i>
                            <input type="text" id="emetteurTel" placeholder="Ex: 01 23 45 67 89">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurEmail">Email</label>
                        <div class="input-wrapper">
                            <i class="fas fa-envelope input-icon"></i>
                            <input type="text" id="emetteurEmail" placeholder="Ex: contact@entreprise.fr">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurSiret">N° SIRET</label>
                        <div class="input-wrapper">
                            <i class="fas fa-id-card input-icon"></i>
                            <input type="text" id="emetteurSiret" placeholder="Ex: 123 456 789 00015">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="emetteurTVA">N° TVA Intracommunautaire</label>
                        <div class="input-wrapper">
                            <i class="fas fa-percentage input-icon"></i>
                            <input type="text" id="emetteurTVA" placeholder="Ex: FR12345678901">
                        </div>
                    </div>
                </div>
            </div>

            <!-- SECTION CLIENT -->
            <div class="form-section">
                <div class="form-section-header">
                    <div class="form-section-icon purple">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <div>
                        <h2>Informations du client</h2>
                        <p>Informations de votre client ou destinataire</p>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-group span-2">
                        <label for="clientNom">Nom / Entreprise</label>
                        <div class="input-wrapper">
                            <i class="fas fa-user input-icon"></i>
                            <input type="text" id="clientNom" placeholder="Ex: Marie Martin ou SARL Martin">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="clientAdresse">Adresse</label>
                        <div class="input-wrapper">
                            <i class="fas fa-map-marker-alt input-icon"></i>
                            <input type="text" id="clientAdresse" placeholder="Ex: 5 avenue Victor Hugo">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="clientVille">Code Postal & Ville</label>
                        <div class="input-wrapper">
                            <i class="fas fa-city input-icon"></i>
                            <input type="text" id="clientVille" placeholder="Ex: 69000 Lyon">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="clientTel">Téléphone</label>
                        <div class="input-wrapper">
                            <i class="fas fa-phone input-icon"></i>
                            <input type="text" id="clientTel" placeholder="Ex: 04 56 78 90 12">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="clientEmail">Email</label>
                        <div class="input-wrapper">
                            <i class="fas fa-envelope input-icon"></i>
                            <input type="text" id="clientEmail" placeholder="Ex: client@email.fr">
                        </div>
                    </div>
                </div>
            </div>

            <!-- SECTION DÉTAILS FACTURE -->
            <div class="form-section">
                <div class="form-section-header">
                    <div class="form-section-icon gold">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <div>
                        <h2>Détails de la facture</h2>
                        <p>Numéro, dates et conditions de paiement</p>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label for="factureNumero">Numéro de facture</label>
                        <div class="input-wrapper">
                            <i class="fas fa-hashtag input-icon"></i>
                            <input type="text" id="factureNumero" placeholder="Ex: FAC-2024-001">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="factureDate">Date de facturation</label>
                        <div class="input-wrapper">
                            <i class="fas fa-calendar input-icon"></i>
                            <input type="date" id="factureDate">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="factureDateLivraison">Date de livraison</label>
                        <div class="input-wrapper">
                            <i class="fas fa-truck input-icon"></i>
                            <input type="date" id="factureDateLivraison">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="factureEcheance">Date d'échéance</label>
                        <div class="input-wrapper">
                            <i class="fas fa-clock input-icon"></i>
                            <input type="date" id="factureEcheance">
                        </div>
                    </div>
                    <div class="form-group span-2">
                        <label for="factureConditions">Conditions de règlement</label>
                        <div class="input-wrapper">
                            <i class="fas fa-handshake input-icon"></i>
                            <input type="text" id="factureConditions" placeholder="Ex: À payer sous 30 jours par virement">
                        </div>
                    </div>
                </div>
            </div>

            <!-- SECTION ARTICLES -->
            <div class="form-section">
                <div class="form-section-header">
                    <div class="form-section-icon blue">
                        <i class="fas fa-list"></i>
                    </div>
                    <div>
                        <h2>Articles / Prestations</h2>
                        <p>Ajoutez les produits ou services de votre facture</p>
                    </div>
                </div>

                <!-- En-tête tableau articles -->
                <div class="articles-table-header">
                    <span style="width:40px">#</span>
                    <span style="flex:1">Désignation</span>
                    <span style="width:90px">Quantité</span>
                    <span style="width:110px">Prix HT (€)</span>
                    <span style="width:80px">TVA (%)</span>
                    <span style="width:110px">Total HT</span>
                    <span style="width:50px"></span>
                </div>

                <!-- Liste des articles -->
                <div id="articlesList"></div>

                <!-- Bouton ajouter -->
                <button type="button" id="btnAjouterArticle" class="btn-add-article">
                    <i class="fas fa-plus-circle"></i>
                    Ajouter un article
                </button>

                <!-- Totaux -->
                <div class="totaux-container">
                    <div class="totaux-box">
                        <div class="totaux-row">
                            <span>Sous-total HT</span>
                            <span id="sousTotalHT">0,00 €</span>
                        </div>
                        <div class="totaux-row">
                            <span>Total TVA</span>
                            <span id="totalTVA">0,00 €</span>
                        </div>
                        <div class="totaux-row">
                            <span>Acompte versé (€)</span>
                            <input type="number" id="acompte" value="0" min="0" step="0.01" class="acompte-input">
                        </div>
                        <div class="totaux-row total-final">
                            <span>TOTAL TTC</span>
                            <span id="totalTTC">0,00 €</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- SECTION BANQUE -->
            <div class="form-section">
                <div class="form-section-header">
                    <div class="form-section-icon dark">
                        <i class="fas fa-university"></i>
                    </div>
                    <div>
                        <h2>Informations bancaires</h2>
                        <p>Coordonnées bancaires pour le paiement</p>
                    </div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label for="banqueNom">Nom de la banque</label>
                        <div class="input-wrapper">
                            <i class="fas fa-landmark input-icon"></i>
                            <input type="text" id="banqueNom" placeholder="Ex: BNP Paribas">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="banqueIBAN">IBAN</label>
                        <div class="input-wrapper">
                            <i class="fas fa-credit-card input-icon"></i>
                            <input type="text" id="banqueIBAN" placeholder="Ex: FR76 1234 5678 9012">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="banqueBIC">BIC / SWIFT</label>
                        <div class="input-wrapper">
                            <i class="fas fa-code input-icon"></i>
                            <input type="text" id="banqueBIC" placeholder="Ex: BNPAFRPP">
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="mentionsLegales">Mentions légales</label>
                        <div class="input-wrapper">
                            <i class="fas fa-gavel input-icon"></i>
                            <input type="text" id="mentionsLegales" placeholder="Ex: TVA non applicable, art. 293B du CGI">
                        </div>
                    </div>
                    <div class="form-group span-2">
                        <label for="notesCommentaires">Notes / Commentaires</label>
                        <div class="input-wrapper">
                            <i class="fas fa-sticky-note input-icon" style="top:14px;align-self:flex-start"></i>
                            <textarea id="notesCommentaires" rows="3" placeholder="Ex: Merci pour votre confiance..."></textarea>
                        </div>
                    </div>
                </div>
            </div>

            <!-- BOUTONS ACTION -->
            <div class="form-actions">
                <a href="index.html" class="btn-secondary-form">
                    <i class="fas fa-arrow-left"></i>
                    Retour
                </a>
                <button type="button" id="btnContinuer" class="btn-primary-form">
                    Choisir le design
                    <i class="fas fa-arrow-right"></i>
                </button>
            </div>

        </div>
    </div>

    <script src="js/app.js"></script>
    <script src="js/formulaire.js"></script>
</body>
</html>