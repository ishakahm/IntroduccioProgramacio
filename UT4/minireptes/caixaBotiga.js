const prompt = require('prompt-sync')();

// Part 1
let articles = 0;
let importTotal = 0;
let opcio;

do {
    console.log("")
    console.log("=== CAIXA · NETLLEVANT ===")
    console.log("1. Afegir producte")
    console.log("2. Veure el tiquet")
    console.log("3. Buidar el tiquet")
    console.log("0. Cobrar i sortir")
    opcio = Number(prompt("Opció: "))

    switch (opcio) {
        case 1:
            // Part 2
            console.log("")
            console.log("--- CATÀLEG ---")
            for (let codi = 1; codi <= 5; codi++) {
                let nom = ""
                let preu = 0

                switch (codi) {
                    case 1:
                        nom = "Ratolí"
                        preu = 15
                        break
                    case 2:
                        nom = "Teclat"
                        preu = 25
                        break
                    case 3:
                        nom = "Auriculars";
                        preu = 40
                        break
                    case 4:
                        nom = "Cable HDMI";
                        preu = 8
                        break
                    case 5:
                        nom = "Memòria USB";
                        preu = 12
                        break
                }
                console.log(`${codi}. ${nom}    -->     ${preu} €`)
            }

            // Part 3
            let codiTriat = Number(prompt("Codi del producte: "))
            while (codiTriat < 1 || codiTriat > 5) {
                console.log("Codi no vàlid.")
                codiTriat = Number(prompt("Codi del producte: "))
            }

            let quantitat = Number(prompt("Quantitat: "))
            while (quantitat < 1) {
                console.log("La quantitat ha de ser 1 o més.")
                quantitat = Number(prompt("Quantitat: "))
            }

            
            let nomTriat = ""
            let preuTriat = 0

            switch (codiTriat) {
                case 1:
                    nomTriat = "Ratolí"
                    preuTriat = 15
                    break
                case 2:
                    nomTriat = "Teclat"
                    preuTriat = 25
                    break
                case 3:
                    nomTriat = "Auriculars"
                    preuTriat = 40
                    break
                case 4:
                    nomTriat = "Cable HDMI"
                    preuTriat = 8
                    break
                case 5:
                    nomTriat = "Memòria USB"
                    preuTriat = 12
                    break
            }

            let importLinia = quantitat * preuTriat
            articles = articles + quantitat
            importTotal = importTotal + importLinia

            console.log(`Afegit: ${quantitat} x ${nomTriat} = ${importLinia} €`)
            break

        case 2:
            // Opció 2
            console.log(`Tiquet: ${articles} articles · ${importTotal} €`)
            break

        case 3:
            // Opció 3
            articles = 0
            importTotal = 0
            console.log("Tiquet buidat.")
            break

        case 0:
            // Surt del menú
            break

        default:
            console.log("Opció no vàlida.")
            break
    }

} while (opcio !== 0)

// Part 4: Cobrament
console.log("")
if (articles === 0) {
    console.log("No hi ha cap producte al tiquet. Fins aviat!")
} else {
    let descompte = importTotal >= 100 ? 10 : importTotal >= 50 ? 5 : 0
    let totalPagar = importTotal - descompte

    console.log(`Articles: ${articles}`)
    console.log(`Import: ${importTotal} €`)
    console.log(`Descompte: -${descompte} €`)
    console.log(`TOTAL A PAGAR: ${totalPagar} €`)

    // Part 5
    let pagat = Number(prompt("Import lliurat pel client: "))
    while (pagat < totalPagar) {
        let falta = totalPagar - pagat
        console.log(`Import insuficient. Falten ${falta} €.`)
        pagat = Number(prompt("Import lliurat pel client: "))
    }

    let canvi = pagat - totalPagar
    console.log(`Canvi: ${canvi} €`)
    console.log("Gràcies per la compra!")
}