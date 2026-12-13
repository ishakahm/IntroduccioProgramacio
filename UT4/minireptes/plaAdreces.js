const prompt = require('prompt-sync')()

console.log("=== PLA D'ADREÇAMENT · NETLLEVANT ===")

const MIN_OCTET = 0
const MAX_OCTET = 255
const MIN_AULES = 1
const MAX_AULES = 4
const MIN_EQUIPS = 1
const MAX_EQUIPS = 30
const TOTAL_UTILITZABLES = 254

let octet3
let aules
let equips

// Part 1
do {
    octet3 = Number(prompt("Tercer octet de la xarxa (192.168.X.0): "))
} while (octet3 < MIN_OCTET || octet3 > MAX_OCTET);

do {
    aules = Number(prompt("Nombre d'aules (1-4): "))
} while (aules < MIN_AULES || aules > MAX_AULES)

do {
    equips = Number(prompt("Equips per aula (1-30): "))
} while (equips < MIN_EQUIPS || equips > MAX_EQUIPS)

console.log(`Xarxa: 192.168.${octet3}.0/24`)
console.log(`Router: 192.168.${octet3}.1`)

// Part 2
for (let a = 1; a <= aules; a++) {
    let nomAula = ""

    switch (a) {
        case 1:
            nomAula = "Xarxes";
            break
        case 2:
            nomAula = "Sistemes";
            break
        case 3:
            nomAula = "Programació";
            break
        case 4:
            nomAula = "Taller";
            break
    }

    let ipInici = a * 50

    console.log("")
    console.log(`AULA ${a} · ${nomAula}`)
    console.log(`Impressora   -->    192.168.${octet3}.${ipInici}`)

  
    for (let e = 1; e <= equips; e++) {
        let numEquip = e < 10 ? "0" + e : e
        let ipEquip = ipInici + e
        console.log(`A${a}-PC${numEquip}  -->   192.168.${octet3}.${ipEquip}`);
    }

    // Part 3
    console.log("Distribució:");
    for (let primer = 1; primer <= equips; primer += 5) {
        let fila = "";
        for (let e = primer; e < primer + 5 && e <= equips; e++) {
            let numFila = e < 10 ? "0" + e : e;
            fila = fila + `[${numFila}] `;
        }
        console.log(fila);
    }
}

// Part 4
let totalEquips = aules * equips;
let adrecesOcupades = 1 + aules + totalEquips;
let adrecesLliures = TOTAL_UTILITZABLES - adrecesOcupades;

console.log("");
console.log("=== RESUM ===");
console.log(`Equips: ${totalEquips}`);
console.log(`Adreces ocupades: ${adrecesOcupades}`);
console.log(`Adreces lliures: ${adrecesLliures}`);