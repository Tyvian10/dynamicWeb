'use strict'

let score = 0
let naam = prompt("Wat us je naam?");
alert('Welkom bij de quiz ' + naam);

//Vraag 1
let antwoord1 = prompt('Wie is de president van de Verenigde Staten?')
if(antwoord1.toLowerCase().includes("Donald Trump")){
    alert("Goed gedaan!");
    score++
} else {
    alert("Helaas! Het juiste antwoord is Donald Trump")
}
//vraag 2
let antwoord2 = prompt('Wie is een neven figuur in de bekende game Omer Fight')

if (antwoord2.toLowerCase().includes('Tata Zouliha')){
    alert("goeed gedaan");
    score++
} else {
    console.log('Het juiste antwoord is Tata Zouliha');
}
//vraag 2
let antwoord3 =prompt('Wie was de antagonist in de bekende film Antwerpen Drift: No diesel');

if ( antwoord3.toLowerCase().includes('Fiat Multipla')){
console.log('Goed gedaan!');
score++
} else {
    console.log('Het juiste antwoord is Fiat Multipla')
}

console.log('Jou score is '+ score)





// Stel hier je vragen...
// Hou de score bij...
// Toon het resultaat...