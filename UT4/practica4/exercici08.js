const prompt = require('prompt-sync') ();
 let opcio
 let contrasenya = "SMX2026"
 while (true) {
        opcio = prompt("Introdueix la contrasenya:")
    if (opcio === contrasenya) {
        console.log("Accés autoritzat!")
        console.log("") 
        break
    } else {
        console.log("Contrasenya incorrecta.")
        console.log("") 
    }
 }
