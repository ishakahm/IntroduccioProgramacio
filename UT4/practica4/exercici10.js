const prompt = require('prompt-sync') ();
let cont
const pass = "LLEVANT"
let intents = 1
while (cont !== pass) { 
     cont = Number(prompt("Posa un numero: "))
    console.log(`intent ${intents} de 5`)
    intents++
    if (cont == "LLEVANT") {
        console.log("Accés autoritzat!")
        console.log("")
        break
    } else if (intents > 5) {
        console.log("Contrasenya incorrecta.")
        console.log("Accés bloquejat!")
        console.log("")
        process.exit(1) 
    } else {
        console.log("Contrasenya incorrecta.")
        console.log("")     
    }
}