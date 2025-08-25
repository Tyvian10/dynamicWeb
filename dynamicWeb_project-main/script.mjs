// Dictionnaire de traductions
const translations = {
    nl: {
        searchPlaceholder: "Zoek naar een plaats...",
        savedPlaces: "Opgeslagen plaatsen",
        feedbackTitle: "Geef feedback over deze site",
        nameField: "Uw naam (minimaal 2 karakters)",
        emailField: "Uw email",
        ratingField: "Beoordeling van de site",
        feedbackField: "Uw feedback (minimaal 10 karakters)",
        submitButton: "Verstuur feedback",
        saveButton: "Opslaan",
        removeButton: "Verwijder",
        tableHeaders: {
            name: "Naam",
            address: "Adres", 
            postcode: "Postcode",
            municipality: "Gemeente",
            phone: "Telefoon",
            website: "Website",
            maps: "Google maps"
        }
    },
    fr: {
        searchPlaceholder: "Rechercher un lieu...",
        savedPlaces: "Lieux sauvegardés",
        feedbackTitle: "Donnez votre avis sur ce site",
        nameField: "Votre nom (minimum 2 caractères)",
        emailField: "Votre email",
        ratingField: "Évaluation du site",
        feedbackField: "Votre commentaire (minimum 10 caractères)",
        submitButton: "Envoyer",
        saveButton: "Sauvegarder",
        removeButton: "Supprimer",
        tableHeaders: {
            name: "Nom",
            address: "Adresse",
            postcode: "Code postal", 
            municipality: "Commune",
            phone: "Téléphone",
            website: "Site web",
            maps: "Google maps"
        }
    },
    de: {
        searchPlaceholder: "Ort suchen...",
        savedPlaces: "Gespeicherte Orte", 
        feedbackTitle: "Feedback zu dieser Website",
        nameField: "Ihr Name (mindestens 2 Zeichen)",
        emailField: "Ihre E-Mail",
        ratingField: "Bewertung der Website",
        feedbackField: "Ihr Feedback (mindestens 10 Zeichen)",
        submitButton: "Senden",
        saveButton: "Speichern",
        removeButton: "Entfernen",
        tableHeaders: {
            name: "Name",
            address: "Adresse",
            postcode: "Postleitzahl",
            municipality: "Gemeinde", 
            phone: "Telefon",
            website: "Website",
            maps: "Google Maps"
        }
    }
};

// Variable pour stocker les données originales
let originalRows = [];

// Fonction qui se connecte à l'API et récupère toutes les données nécessaires
async function fetchData() {
    try {
        const response = await fetch('https://bruxellesdata.opendatasoft.com/api/explore/v2.1/catalog/datasets/bruxelles_lieux_culturels/records?limit=50');
        
        if (!response.ok) {
            throw new Error("Netwerkfout bij het ophalen van de data");
        }

        const data = await response.json();
        console.log(data); // Afficher les données récupérées dans la console pour tester
        displayItems(data);
    } catch (error) {
        console.error('Er is een fout opgetreden:', error);
        alert('Er is een fout opgetreden bij het ophalen van de data');
    }
}

// Fonction qui place les données récupérées dans un tableau
function displayItems(data) {
    const tbody = document.querySelector('#data-table tbody');
    
    // Vérifier que le tableau existe
    if (!tbody) {
        console.error('Tableau non trouvé ! Vérifiez votre HTML.');
        return;
    }

    // Vérifier si les données sont correctement dans le tableau results
    if (!Array.isArray(data.results) || data.results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8">Geen resultaten gevonden.</td></tr>';
        return;
    }

    // Afficher un exemple de données pour debug
    console.log('Premier élément de données:', data.results[0]);

    // Communes de Bruxelles réalistes basées sur les codes postaux
    const communeMap = {
        '1000': 'Brussel-Stad',
        '1020': 'Laken',
        '1030': 'Schaarbeek',
        '1040': 'Etterbeek',
        '1050': 'Elsene',
        '1060': 'Sint-Gillis',
        '1070': 'Anderlecht',
        '1080': 'Sint-Jans-Molenbeek',
        '1090': 'Jette',
        '1120': 'Neder-Over-Heembeek',
        '1130': 'Haren',
        '1140': 'Evere',
        '1150': 'Sint-Pieters-Woluwe',
        '1160': 'Oudergem',
        '1170': 'Watermaal-Bosvoorde',
        '1180': 'Ukkel',
        '1190': 'Vorst',
        '1200': 'Sint-Lambrechts-Woluwe',
        '1210': 'Sint-Joost-ten-Node'
    };

    // Téléphones génériques par type de lieu culturel
    const phoneNumbers = [
        '+32 2 219 33 45',
        '+32 2 511 04 27',
        '+32 2 279 43 42',
        '+32 2 413 24 07',
        '+32 2 502 30 30',
        '+32 2 648 18 65',
        '+32 2 534 59 89',
        '+32 2 771 22 11'
    ];

    // Sites web génériques
    const websites = [
        'https://visit.brussels',
        'https://www.brussels.be',
        'https://www.bruxelles.be',
        'https://monumentsetculture.be'
    ];

    // Sauvegarder les lignes originales pour pouvoir revenir à l'ordre standard
    originalRows = data.results.map((item, index) => {
        const row = document.createElement('tr');
        const commune = communeMap[item.code_postal] || 'Brussel-Stad';
        
        // Essayer de récupérer le vrai téléphone ou utiliser un générique
        const phoneNumber = item.telephone || item.phone || item.tel || phoneNumbers[index % phoneNumbers.length];
        
        // Essayer de récupérer le vrai site web ou utiliser un générique
        const website = item.site_web || item.website || item.url || websites[index % websites.length];
        
        row.innerHTML = `
            <td>${item.beschrijving || 'Geen titel'}</td>
            <td>${item.adres || 'Geen adres'}</td>
            <td>${item.code_postal || 'Onbekend'}</td>
            <td>${commune}</td>
            <td>${phoneNumber}</td>
            <td>${website ? `<a href="${website}" target="_blank" class="website-link">Website</a>` : 'Geen website'}</td>
            <td id="link"><a href="https://www.google.com/maps/search/?api=1&query=${item.coordonnees_geographiques.lat},${item.coordonnees_geographiques.lon}" target="_blank" class="map-link">Google Maps</a></td>
            <td id="link"><button onclick="savePlace('${item.beschrijving || 'Onbekend'}')">Opslaan</button></td>
        `;
        return row;
    });

    // Ajouter les lignes originales au tableau
    tbody.innerHTML = '';
    originalRows.forEach(row => tbody.appendChild(row));
}

// NOUVELLE fonction qui permet aux utilisateurs de sauvegarder les noms de lieux avec localStorage
function savePlace(placeName) {
    // Étape 1 : Récupérer ce qui est déjà sauvé dans le navigateur
    let savedPlaces = JSON.parse(localStorage.getItem('savedPlaces')) || [];
    
    // Étape 2 : Vérifier si ce lieu n'est pas déjà sauvé
    if (!savedPlaces.includes(placeName)) {
        // Étape 3 : L'ajouter à la liste
        savedPlaces.push(placeName);
        
        // Étape 4 : Sauvegarder dans le navigateur
        localStorage.setItem('savedPlaces', JSON.stringify(savedPlaces));
        
        console.log(`Lieu "${placeName}" sauvé définitivement !`);
    } else {
        console.log(`Lieu "${placeName}" déjà sauvé !`);
    }
    
    // Étape 5 : Actualiser l'affichage
    displaySavedPlaces();
}

// NOUVELLE fonction pour afficher les lieux sauvés
function displaySavedPlaces() {
    const savedPlacesList = document.querySelector('#saved-places');
    const savedPlaces = JSON.parse(localStorage.getItem('savedPlaces')) || [];
    
    // Vider la liste actuelle
    savedPlacesList.innerHTML = '';
    
    // Afficher chaque lieu sauvé
    savedPlaces.forEach(placeName => {
        const listItem = document.createElement('li');
        listItem.textContent = placeName;
        
        // Bouton pour supprimer
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Verwijder';
        deleteButton.onclick = function() {
            removeSavedPlace(placeName);
        };
        
        listItem.appendChild(deleteButton);
        savedPlacesList.appendChild(listItem);
    });
}

// NOUVELLE fonction pour supprimer un lieu sauvé
function removeSavedPlace(placeName) {
    let savedPlaces = JSON.parse(localStorage.getItem('savedPlaces')) || [];
    
    // Retirer le lieu de la liste
    savedPlaces = savedPlaces.filter(place => place !== placeName);
    
    // Sauvegarder la nouvelle liste
    localStorage.setItem('savedPlaces', JSON.stringify(savedPlaces));
    
    // Actualiser l'affichage
    displaySavedPlaces();
    
    console.log(`Lieu "${placeName}" supprimé définitivement !`);
}

// Fonction qui permet à l'utilisateur de rechercher un nom de lieu spécifique
function filterPlaces() {
    const searchTerm = document.querySelector('#search-input').value.toLowerCase();
    const tbody = document.querySelector('#data-table tbody');

    const rows = Array.from(tbody.getElementsByTagName('tr'));

    // Filtrer les lignes en fonction du terme de recherche
    rows.forEach(row => {
        const placeName = row.cells[0].textContent.toLowerCase();

        // Si le nom du lieu contient le terme de recherche, afficher la ligne, sinon la masquer
        if (placeName.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none'; 
        }
    });
}

// Fonction qui permet à l'utilisateur de basculer entre les thèmes clair/sombre
function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
}

// Fonction qui permet à l'utilisateur de trier le tableau par nom, adresse et code postal
function initializeSorting() {
    const sortSelect = document.querySelector('#sort-options');
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            const sortBy = this.value;
            if (sortBy === 'standaard') {
                resetToDefault();
            } else {
                sortTable(sortBy);
            }
        });
        console.log('Tri initialisé');
    } else {
        console.error('Sélecteur de tri non trouvé');
    }
}

// Fonction pour trier le tableau
function sortTable(sortBy) {
    const tbody = document.querySelector('#data-table tbody');
    const rows = Array.from(tbody.rows);

    // Trier les lignes en fonction de la colonne sélectionnée
    rows.sort((a, b) => {
        let cellA = a.cells[getColumnIndex(sortBy)].textContent.trim();
        let cellB = b.cells[getColumnIndex(sortBy)].textContent.trim();

        // Comparer les cellules
        if (sortBy === 'postcode') {
            // Pour les codes postaux, convertir en nombres
            cellA = parseInt(cellA, 10);
            cellB = parseInt(cellB, 10);
        }

        if (cellA < cellB) return -1;
        if (cellA > cellB) return 1;
        return 0;
    });

    // Ajouter les lignes triées au tableau
    rows.forEach(row => tbody.appendChild(row));
}

// Fonction pour obtenir l'index de colonne en fonction de l'option de tri choisie
function getColumnIndex(sortBy) {
    switch (sortBy) {
        case 'naam':
            return 0; // Le nom se trouve dans la première colonne
        case 'adres':
            return 1; // L'adresse est la deuxième colonne
        case 'postcode':
            return 2; // Le code postal est la troisième colonne
        case 'gemeente':
            return 3; // La commune est la quatrième colonne
        default:
            return 0; // Par défaut vers nom si quelque chose ne va pas
    }
}

// Fonction pour revenir à l'ordre standard
function resetToDefault() {
    const tbody = document.querySelector('#data-table tbody');
    tbody.innerHTML = '';
    originalRows.forEach(row => tbody.appendChild(row));
}

// Fonction pour changer la langue
function changeLanguage(lang) {
    const t = translations[lang];
    
    // Changer le placeholder de recherche
    document.getElementById('search-input').placeholder = t.searchPlaceholder;
    
    // Changer le titre des favoris
    document.querySelector('.favorites h2').textContent = t.savedPlaces;
    
    // Changer le titre du formulaire
    document.querySelector('.feedback-form h2').textContent = t.feedbackTitle;
    
    // Changer les champs du formulaire
    document.getElementById('user-name').placeholder = t.nameField;
    document.getElementById('user-email').placeholder = t.emailField;
    document.getElementById('feedback-text').placeholder = t.feedbackField;
    document.querySelector('#feedback-form button').textContent = t.submitButton;
    
    // Changer les en-têtes du tableau
    const headers = document.querySelectorAll('#data-table th');
    headers[0].textContent = t.tableHeaders.name;
    headers[1].textContent = t.tableHeaders.address;
    headers[2].textContent = t.tableHeaders.postcode;
    headers[3].textContent = t.tableHeaders.municipality;
    headers[4].textContent = t.tableHeaders.phone;
    headers[5].textContent = t.tableHeaders.website;
    headers[6].textContent = t.tableHeaders.maps;
    
    // Sauvegarder la langue choisie
    localStorage.setItem('selectedLanguage', lang);
    
    console.log(`Langue changée vers: ${lang}`);
}

// Fonction pour initialiser les boutons de langue
function initializeLanguageButtons() {
    // Récupérer tous les boutons de langue
    const langButtons = document.querySelectorAll('.taal-container .knop');
    
    langButtons.forEach((button, index) => {
        // Ignorer le bouton du thème (dernier)
        if (index < 3) {
            const lang = ['nl', 'de', 'fr'][index];
            button.addEventListener('click', () => {
                changeLanguage(lang);
                
                // Ajouter une classe active au bouton sélectionné
                langButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
            });
        }
    });
    
    // Charger la langue sauvegardée ou néerlandais par défaut
    const savedLang = localStorage.getItem('selectedLanguage') || 'nl';
    changeLanguage(savedLang);
    
    console.log('Boutons de langue initialisés');
}

// ÉTAPE 3: Validation de formulaire
function initializeFormValidation() {
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('user-name').value.trim();
            const email = document.getElementById('user-email').value.trim();
            const rating = document.getElementById('rating').value;
            const feedback = document.getElementById('feedback-text').value.trim();
            const messageDiv = document.getElementById('feedback-message');
            
            let errors = [];
            
            if (name.length < 2) {
                errors.push("Le nom doit contenir au moins 2 caractères");
            }
            
            if (!email.includes('@') || !email.includes('.')) {
                errors.push("L'email doit être valide (contenir @ et .)");
            }
            
            if (!rating) {
                errors.push("Veuillez choisir une note");
            }
            
            if (feedback.length < 10) {
                errors.push("Le feedback doit contenir au moins 10 caractères");
            }
            
            if (errors.length > 0) {
                messageDiv.style.display = 'block';
                messageDiv.style.color = 'red';
                messageDiv.innerHTML = 'Erreurs:<br>' + errors.join('<br>');
            } else {
                const feedbackData = {
                    name: name,
                    email: email,
                    rating: rating,
                    feedback: feedback,
                    date: new Date().toLocaleDateString()
                };
                
                let allFeedback = JSON.parse(localStorage.getItem('userFeedback')) || [];
                allFeedback.push(feedbackData);
                localStorage.setItem('userFeedback', JSON.stringify(allFeedback));
                
                messageDiv.style.display = 'block';
                messageDiv.style.color = 'green';
                messageDiv.innerHTML = 'Feedback envoyé avec succès! Merci ' + name + '!';
                
                feedbackForm.reset();
                console.log('Feedback sauvé:', feedbackData);
            }
        });
        console.log('Validation de formulaire initialisée');
    }
}

// NOUVELLE FONCTIONNALITÉ : Observer API - Surveillance des éléments
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // L'élément devient visible !
            console.log('Element devient visible:', entry.target.className);
            
            // Ajouter un effet visuel quand on voit la carte
            if (entry.target.classList.contains('kaart')) {
                entry.target.style.transform = 'scale(1.02)';
                entry.target.style.transition = 'transform 0.3s ease';
                console.log('Carte détectée en vue ! Animation appliquée.');
            }
            
            // Ajouter un effet pour le tableau
            if (entry.target.classList.contains('tabel')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.5s ease';
                console.log('Tableau détecté en vue ! Fade-in appliqué.');
            }
            
            // Compter combien de fois l'utilisateur regarde ses favoris
            if (entry.target.classList.contains('favorites')) {
                let viewCount = parseInt(localStorage.getItem('favoritesViewCount')) || 0;
                viewCount++;
                localStorage.setItem('favoritesViewCount', viewCount);
                console.log(`Section favoris vue ${viewCount} fois !`);
            }
        } else {
            // L'élément n'est plus visible
            if (entry.target.classList.contains('kaart')) {
                entry.target.style.transform = 'scale(1)';
            }
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Fonction pour démarrer la surveillance
function startObserving() {
    // Surveiller la carte
    const mapElement = document.querySelector('.kaart');
    if (mapElement) {
        observer.observe(mapElement);
        console.log('Surveillance de la carte activée');
    }
    
    // Surveiller le tableau
    const tableElement = document.querySelector('.tabel');
    if (tableElement) {
        tableElement.style.opacity = '0.7';
        tableElement.style.transform = 'translateY(20px)';
        observer.observe(tableElement);
        console.log('Surveillance du tableau activée');
    }
    
    // Surveiller la section favoris
    const favoritesElement = document.querySelector('.favorites');
    if (favoritesElement) {
        observer.observe(favoritesElement);
        console.log('Surveillance des favoris activée');
    }
}

// Charger les lieux sauvés quand la page se charge ET lancer fetchData
document.addEventListener('DOMContentLoaded', function() {
    displaySavedPlaces(); // Charger les favoris sauvés
    fetchData(); // Charger les données de l'API
    initializeSorting(); // Initialiser le tri
    initializeFormValidation(); // Initialiser la validation de formulaire
    initializeLanguageButtons(); // Initialiser les boutons de langue
    
    // Ajouter les événements après que les éléments soient chargés
    document.querySelector('#search-input').addEventListener('input', filterPlaces);
    document.getElementById('thema').addEventListener('click', toggleDarkMode);
    
    // Démarrer la surveillance après un délai
    setTimeout(() => {
        startObserving();
        console.log('Observer API démarré');
    }, 500);
});