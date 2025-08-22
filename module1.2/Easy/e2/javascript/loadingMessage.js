//selecteer het loading message
const loadingMessage = document.getElementById('loadingMessage')


//Wacht tot alles is geladenÒ
window.addEventListener('load', function() {
    //Verander tekst naar welcome 
    loadingMessage.textContent = 'Welcome';
//Verberg na 2 seconden
setTimeout(function(){
    loadingMessage.style.display = 'none'; //verdwijn
}, 2000);
})
