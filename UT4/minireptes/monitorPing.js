const prompt = require('prompt-sync')()

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===")

const MAX = 10
const MIN = 3

let mesures
let ping
let mesuraactual

let enviats = 0
let rebuts = 0
let perduts = 0
let perdutsSeguits = 0

let sumaPing = 0
let minim = 0
let maxim = 0

// Part 1
do {
    mesures = Number(prompt("Quantes mesures vols fer (3-10)? "))
    if (mesures < MIN || mesures > MAX) {
        console.log("Has d'indicar un número entre 3 i 10.")
    }
} while (mesures < MIN || mesures > MAX)

// Part 2
for (mesuraactual = 1; mesuraactual <= mesures; mesuraactual++) {
    
    ping = Number(prompt(`Ping de la mesura ${mesuraactual} (ms, 0 = perdut): `))
    
    // Validar que el ping no sigui negatiu
    while (ping < 0) {
        console.log("El ping no pot ser negatiu.")
        ping = Number(prompt(`Ping de la mesura ${mesuraactual} (ms, 0 = perdut): `))
    }
    enviats++

    // Part 3 Comprovar si el paquet s'ha perdut 
    if (ping === 0) {
        perduts++
        perdutsSeguits++
        console.log(`Mesura ${mesuraactual}: PERDUT`)

        if (perdutsSeguits === 3) {
            break
        }
        continue
    }
    perdutsSeguits = 0
    rebuts++
    sumaPing = sumaPing + ping

    // Guardar mínim i màxim
    if (rebuts === 1 || ping < minim) {
        minim = ping
    }
    if (rebuts === 1 || ping > maxim) {
        maxim = ping
    }

    // Part 4
    let barra = ""
    for (let j = 10; j <= ping; j += 10) {
        barra = barra + "#"
    }
    console.log(`Mesura ${mesuraactual}: ${barra} ${ping} ms`)
}

// Part 5: Mostrar els resultats finals
console.log("\n=== RESULTATS ===")

if (perdutsSeguits === 3) {
    console.log("Prova aturada: 3 paquets perduts seguits.")
}

let percentatgePerduts = (perduts * 100) / enviats

console.log(`Paquets enviats: ${enviats}`)
console.log(`Paquets rebuts: ${rebuts}`)
console.log(`Paquets perduts: ${perduts} (${percentatgePerduts}%)`)

if (rebuts > 0) {
    let mitjana = sumaPing / rebuts
    console.log(`Ping mínim: ${minim} ms`)
    console.log(`Ping màxim: ${maxim} ms`)
    console.log(`Ping mitjà: ${mitjana} ms`)
}

// Classificació de la qualitat
let qualitat = ""

if (rebuts === 0) {
    qualitat = "SENSE CONNEXIÓ"
} else if (percentatgePerduts > 20) {
    qualitat = "INESTABLE"
} else {
    let mitjana = sumaPing / rebuts
    if (mitjana < 50) {
        qualitat = "BONA"
    } else if (mitjana <= 150) {
        qualitat = "ACCEPTABLE"
    } else {
        qualitat = "DOLENTA"
    }
}

console.log(`Qualitat: ${qualitat}`)
