const prompt = require('prompt-sync') ();
let edad
do {
    edad = Number(prompt("Introdueix la teva edat: "))
    if (edad < 16 || edad > 100) {
        console.log("Edat incorrecta. Torna-ho a provar.");
    } else{
        break
    }
    
} while (edad <= 16 || edad >= 100);
console.log("Edat registrada correctament!");

