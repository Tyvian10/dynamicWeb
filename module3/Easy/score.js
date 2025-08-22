let scores = [];

let scoreInput = document.getElementById('score');
let addButton = document.getElementById('addScore');

let scoreList = document.getElementById('scoreList');
let averageDisplay = document.getElementById('average');
let highestDisplay = document.getElementById('highest');

function addScore() {
    let scoreValue = parseInt(scoreInput.value);

    if (isNaN(scoreValue) || scoreValue < 0 || scoreValue > 20) {
        alert("Voer een geldige score in (0-20).");
        return;
    }

    // Score toevoegen aan de array
    scores.push(scoreValue);

    // Score tonen in de lijst
    let listItem = document.createElement('li');
    listItem.textContent = `Score: ${scoreValue}`;
    scoreList.appendChild(listItem);

    // Statistieken bijwerken
    updateStatistics();

    // Input veld leegmaken
    scoreInput.value = '';
}

function updateStatistics() {
    if (scores.length === 0) {
        averageDisplay.textContent = "0";
        highestDisplay.textContent = "0";
        return;
    }

    let total = scores.reduce((sum, score) => sum + score, 0);
    let highest = Math.max(...scores);
    let average = (total / scores.length).toFixed(2);

    averageDisplay.textContent = average;
    highestDisplay.textContent = highest;
}

addButton.addEventListener('click', addScore);
