class Student { 
    constructor(naam, vakken) {
        this.naam = naam
        this.vakken = ["Wiskunde", "Nederlands",]
        this.punten = {}

    }
    voegPuntToe(vak,punt){
        if(!this.vakken.includes(vak)) {
            this.vakken.push(vak);

        }
//sla het punt op 
this.punten[vak] = punt;
        return `Punt ${punt} toegevoegd voor vak ${vak}`;
    }
    gemiddelde(){
       let totaal= 0;
       let aantalVakken = 0;

       for (const vak in this.punten) {
        totaal += this.punten{vak};
    aantalVakken++
       }
       returnaantalVakken > 0 ? totaal / aantalVakken : 0;
    }

    toonRapport(){
        let rapport = `<h2>Rapport voor${this.naam}</h2>`;
            rapport +=  `<ul>`

        for (const vak of this.vakken){
            rapport += `</ul>`;
            rapport +=  rapport += `<p>Gemiddelde: ${this.gemiddelde().toFixed(1)}/20</p>`;
            return rapport
        }

    }

    const student1 = new Student('Jef',['Wiskunde', 'Nederlands']); 
}

const student1 = new Student("Jef",["Wiskunde", "Nederlands"]);
const student2 = new Student('Jan', ['Wiskunde', 'Nederlands', 'Geschiedenis']);

student1.voegPuntenToe('Wiskunde', 8);
student1.voegPuntToe('Nederlands', 9);
student1.voegPuntToe('Geschiedenis', 7);
student2.voegPuntToe('Wiskunde', 7);
student2.voegPuntToe('Nederlands', 8);
student2.voegPuntToe('Geschiedenis', 6);

const outputDiv = Document.getElementById('output');
outputDiv.innerHTML = student1.toopnrapport() + "<hr>" + student2.toonrapport()