const prompt = require('prompt-sync')();

console.log("===== PLA D'ADREÇAMENT · NETLLEVANT =====")
let octet3



do {
octet3 = Number(prompt("Donem el tercer octet (0-255) (192.168.X.0): "))
if (octet3 > 0 && octet3 < 255) {
    break
}
} while (true)

// aules = Number(prompt("Nombre d'aules (1-4): "))
// equips = Number(prompt("Equips per aula (1-30): "))