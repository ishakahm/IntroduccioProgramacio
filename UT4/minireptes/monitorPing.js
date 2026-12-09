const prompt = require('prompt-sync')();

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===")

const MAX = 10
const MIN = 3
let mesures
let ping
let mesuraactual
do {
mesures = Number(prompt("Quantes mesures vols fer (3-10)? "))
if (mesures >=  MIN && mesures <= MAX) {
    break
} else {
    console.log("Numero invalid")
}
} while (true)

for (mesuraactual = 1; mesuraactual <= mesures ; mesuraactual++) {
while (true) { 
let ping = Number(prompt(`(Ping de la mesura ${mesuresfetes} (ms, 0 = perdut): `))
}

}

