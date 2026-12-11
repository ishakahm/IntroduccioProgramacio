const prompt = require('prompt-sync')();

console.log("===== PLA D'ADREÇAMENT · NETLLEVANT =====")
let octet3



do {
octet3 = Number(prompt("Donem el tercer octet (0-255) (192.168.X.0): "))
if (octet3 > 0 && octet3 < 255) {
    break
}
} while (true)

for (i; i >= 0; i--) {
  console.log(i)
}