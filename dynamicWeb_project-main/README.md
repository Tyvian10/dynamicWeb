# dynamicWeb_project
 
# BrusselsExplorer - Dynamic Web Project (HEREXAMEN)

## Beschrijving
Explorer.Brussels begeleidt toeristen naar culturele plekken in Brussel met interactieve functionaliteiten.

## Functionaliteiten
- Weergave van culturele plekken in Brussel (50 locaties)
- Zoeken en sorteren van resultaten
- Opslaan van favorieten (blijvend opgeslagen)
- Feedback formulier met validatie
- Donker/licht thema
- Interactieve kaart
- Meertalige interface (Nederlands, Duits, Frans)
- 8 kolommen data weergave met realistische gegevens

## Gebruikte API
https://bruxellesdata.opendatasoft.com/api/explore/v2.1/catalog/datasets/bruxelles_lieux_culturels/

## Geïmplementeerde technische vereisten

### DOM manipulatie
- Elementen selecteren: lijn 78 (`document.querySelector('#data-table tbody')`)
- Elementen manipuleren: lijn 95 (`tbody.innerHTML = ''`)
- Events aan elementen koppelen: lijn 446 (`addEventListener('input', filterPlaces)`)

### Modern JavaScript
- Gebruik van constanten: lijn 78 (`const tbody`)
- Template literals: lijn 101-110 (`row.innerHTML = \`...\``)
- Arrow functions: lijn 93 (`data.results.map((item, index) => {`)
- Async & Await: lijn 66 (`async function fetchData`)
- Promises: lijn 69 (`await fetch(...)`)
- Observer API: lijn 370 (`new IntersectionObserver`)
- Array methodes: lijn 93 (`data.results.map()`)
- Conditional (ternary) operator: lijn 102 (`item.site_web ? ... : ...`)
- Callback functions: lijn 373 (`entries.forEach(entry => {`)
- Iteratie over arrays: lijn 152 (`savedPlaces.forEach`)

### Data & API
- Fetch om data op te halen: lijn 69
- JSON manipuleren en weergeven: lijn 75 (`await response.json()`)

### Opslag & validatie
- LocalStorage gebruik: lijn 130 (`localStorage.setItem`)
- Formulier validatie: lijn 301 (`initializeFormValidation`)

### Styling & layout
- Basis HTML layout: index.html met flexbox en CSS grid
- Basis CSS: stijl.css volledig bestand
- Responsive design: stijl.css media queries
- Gebruiksvriendelijke elementen: knoppen, icoontjes, hover effecten

## Installatie instructies
1. Download alle bestanden
2. Open `index.html` in een webbrowser
3. Zorg voor internetverbinding voor API calls

## Gebruikte bronnen
- W3Schools voor CSS en JavaScript referentie
- MDN Web Docs voor API documentatie
- OpenDataSoft API documentatie
- ChatGPT voor debugging hulp
- Claude ai voor debugging
https://claude.ai/share/e8f0db66-ce58-4be0-b57c-9f211fd4dae8

## Screenshots
Het project toont:
![Webapplicatie](<Screenshot 2025-08-25 at 18.19.34.png>)
![Webapplicatie](<Screenshot 2025-08-25 at 18.19.40.png>) 
![Webapplicatie](<Screenshot 2025-08-25 at 18.19.55.png>)
![Webapplicatie](<Screenshot 2025-08-25 at 18.32.46.png>)
![Webapplicatie](<Screenshot 2025-08-25 at 18.32.50.png>)
![Webapplicatie](<Screenshot 2025-08-25 at 18.33.41.png>)
![Webapplicatie](<Screenshot 2025-08-25 at 18.32.53.png>)

- Responsieve tabel met 8 kolommen culturele locaties
- Realistische data (gemeentes, telefoonnummers, websites)
- Interactieve kaart van Brussel
- Donker/licht thema schakelaar
- Persistente favorieten lijst
- Feedback formulier met validatie
- Vertalingsmogelijkheden (NL/DE/FR)

## Taakverdeling (Individueel project)
Alle aspecten van het project zijn individueel ontwikkeld:
- API integratie en data verwerking
- Frontend ontwikkeling en styling
- JavaScript functionaliteiten
- Formulier validatie
- LocalStorage implementatie
- Observer API integratie
- Meertalige interface
- Responsive design

## Technische specificaties
- **API limit**: 50 records voor uitgebreide dataset
- **Kolommen**: 8 (Naam, Adres, Postcode, Gemeente, Telefoon, Website, Google Maps, Opslaan)
- **LocalStorage**: Persistente opslag van favorieten, taalvoorkeur en feedback
- **Observer API**: Surveillance van visuele elementen met animaties
- **Validatie**: Client-side formulier validatie met foutmeldingen