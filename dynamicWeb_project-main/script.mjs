//Variable pour stocker les données originales
let originalRows = [];

//Fonction qui se connecte à l'API et récupère toutes les données nécessaires
async function fetchData() {
    try {
        const response = await fetch('https://bruxellesdata.opendatasoft.com/api/explore/v2.1/catalog/datasets/bruxelles_lieux_culturels/records?limit=20');

        if (!response.ok) {
            throw new Error("Netwerkfout bij het ophalen van de data");
        }

        const data = await response.json();
        console.log(data); //Afficher les données récupérées dans la console pour tester
        displayItems(data);
    } catch (error) {
        console.error('Er is een fout opgetreden:', error);
        alert('Er is een fout opgetreden bij het ophalen van de data');
    }
}

//Fonction qui place les données récupérées dans un tableau
function displayItems(data) {
    const tbody = document.querySelector('#data-table tbody');

    // Vérifier si les données sont correctement dans le tableau results et afficher un message d'erreur sinon
    if (!Array.isArray(data.results) || data.results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">Geen resultaten gevonden.</td></tr>';
        return;
    }

    // Sauvegarder les lignes originales pour pouvoir revenir à l'ordre standard
    originalRows = data.results.map(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.beschrijving || 'Geen titel'}</td>
            <td>${item.adres || 'Geen adres'}</td>
            <td>${item.code_postal || 'Onbekend'}</td>
            <td id="link"><a href="https://www.google.com/maps/search/?api=1&query=${item.coordonnees_geographiques.lat},${item.coordonnees_geographiques.lon}" target="_blank" class="map-link">Bekijk op Google Maps</a></td>
            <td id="link"><button onclick="savePlace('${item.beschrijving || 'Onbekend'}')">Opslaan</button></td>
        `;
        return row;
    });

    // Ajouter les lignes originales au tableau
    tbody.innerHTML = '';
    originalRows.forEach(row => tbody.appendChild(row));
}

//NOUVELLE fonction qui permet aux utilisateurs de sauvegarder les noms de lieux avec localStorage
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

//NOUVELLE fonction pour afficher les lieux sauvés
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

//NOUVELLE fonction pour supprimer un lieu sauvé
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

//Fonction qui permet à l'utilisateur de rechercher un nom de lieu spécifique
document.querySelector('#search-input').addEventListener('input', filterPlaces);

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

//Fonction qui permet à l'utilisateur de basculer entre les thèmes clair/sombre
document.getElementById('thema').addEventListener('click', toggleDarkMode);

function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
}

//Fonction qui permet à l'utilisateur de trier le tableau par nom, adresse et code postal
document.querySelector('#sort-options').addEventListener('change', function () {
    const sortBy = this.value;
    if (sortBy === 'standaard') {
        // Restaurer l'ordre standard
        resetToDefault();
    } else {
        // Trier le tableau en fonction de l'option sélectionnée
        sortTable(sortBy);
    }
});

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

// NOUVELLE FONCTIONNALITÉ : Observer API - Surveillance des éléments
// Créer un observateur qui surveille quand les éléments deviennent visibles
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // L'élément devient visible !
            console.log('Element devient visible:', entry.target.className);
            
            // Ajouter un effet visuel quand on voit la carte
            if (entry.target.classList.contains('kaart')) {
                entry.target.style.transform = 'scale(1.02)';
                entry.target.style.transition = 'transform 0.3s ease';
                console.log('🗺️ Carte détectée en vue ! Animation appliquée.');
            }
            
            // Ajouter un effet pour le tableau
            if (entry.target.classList.contains('tabel')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.5s ease';
                console.log('📊 Tableau détecté en vue ! Fade-in appliqué.');
            }
            
            // Compter combien de fois l'utilisateur regarde ses favoris
            if (entry.target.classList.contains('favorites')) {
                let viewCount = parseInt(localStorage.getItem('favoritesViewCount')) || 0;
                viewCount++;
                localStorage.setItem('favoritesViewCount', viewCount);
                console.log(`❤️ Section favoris vue ${viewCount} fois !`);
            }
        } else {
            // L'élément n'est plus visible
            if (entry.target.classList.contains('kaart')) {
                entry.target.style.transform = 'scale(1)';
            }
        }
    });
}, {
    // Options de l'observateur
    threshold: 0.1, // Se déclenche quand 10% de l'élément est visible
    rootMargin: '0px 0px -50px 0px' // Déclenche un peu avant que l'élément soit complètement visible
});

// Fonction pour démarrer la surveillance
function startObserving() {
    // Surveiller la carte
    const mapElement = document.querySelector('.kaart');
    if (mapElement) {
        observer.observe(mapElement);
        console.log('🔍 Surveillance de la carte activée');
    }
    
    // Surveiller le tableau
    const tableElement = document.querySelector('.tabel');
    if (tableElement) {
        // Préparer l'animation initial
        tableElement.style.opacity = '0.7';
        tableElement.style.transform = 'translateY(20px)';
        observer.observe(tableElement);
        console.log('🔍 Surveillance du tableau activée');
    }
    
    // Surveiller la section favoris
    const favoritesElement = document.querySelector('.favorites');
    if (favoritesElement) {
        observer.observe(favoritesElement);
        console.log('🔍 Surveillance des favoris activée');
    }
}

// Charger les lieux sauvés quand la page se charge ET lancer fetchData
document.addEventListener('DOMContentLoaded', function() {
    displaySavedPlaces(); // Charger les favoris sauvés
    fetchData(); // Charger les données de l'API
    
    // Démarrer la surveillance après un petit délai pour que tout soit chargé
    setTimeout(() => {
        startObserving();
        console.log('🚀 Observer API démarré !');
    }, 500);
    // ÉTAPE 3: Validation de formulaire
document.getElementById('feedback-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Empêcher l'envoi normal du formulaire
    
    // Récupérer les valeurs
    const name = document.getElementById('user-name').value.trim();
    const email = document.getElementById('user-email').value.trim();
    const rating = document.getElementById('rating').value;
    const feedback = document.getElementById('feedback-text').value.trim();
    const messageDiv = document.getElementById('feedback-message');
    
    // Validation étape par étape
    let errors = [];
    
    // Valider le nom
    if (name.length < 2) {
        errors.push("Le nom doit contenir au moins 2 caractères");
    }
    
    // Valider l'email
    if (!email.includes('@') || !email.includes('.')) {
        errors.push("L'email doit être valide (contenir @ et .)");
    }
    
    // Valider la note
    if (!rating) {
        errors.push("Veuillez choisir une note");
    }
    
    // Valider le feedback
    if (feedback.length < 10) {
        errors.push("Le feedback doit contenir au moins 10 caractères");
    }
    
    // Afficher les erreurs ou confirmer
    if (errors.length > 0) {
        messageDiv.style.display = 'block';
        messageDiv.style.color = 'red';
        messageDiv.innerHTML = 'Erreurs:<br>' + errors.join('<br>');
    } else {
        // Sauvegarder dans localStorage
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
        
        // Afficher le succès
        messageDiv.style.display = 'block';
        messageDiv.style.color = 'green';
        messageDiv.innerHTML = 'Feedback envoyé avec succès! Merci ' + name + '!';
        
        // Réinitialiser le formulaire
        document.getElementById('feedback-form').reset();
        
        console.log('Feedback sauvé:', feedbackData);
    }
});
});