const prompt = require('prompt-sync') ();
 let opcio
do {
    console.log("===== NETLLEVANT =====")
    console.log("1. Consultar ordinadors")
    console.log("2. Consultar perifèrics")
    console.log("3. Consultar serveis tècnics")
    console.log("0. Sortir")

    opcio = Number(prompt("Tria una opció:"))
    
    switch (opcio) {
        case 1:
            console.log("Has seleccionat ordinadors.")
            console.log("")
            break;
        case 2:
            console.log("Has seleccionat perifèrics.")
            console.log("")
            break;
        case 3:
            console.log("Has seleccionat serveis tècnics.")
            console.log("")
            break;
        case 0:
            console.log("Gràcies per visitar NETLLEVANT!")
            console.log("")
            break;
        default:
            console.log("Opció no vàlida.")
            console.log("")
            break;
    }
} while (opcio !== 0)



















