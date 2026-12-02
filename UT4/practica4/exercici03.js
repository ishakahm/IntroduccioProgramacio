const prompt = require('prompt-sync') ();

let positius = 0
let negatius = 0
let zeros = 0

for (let u = 1; u <= 10; u++) {
    let num = Number(prompt("Posa un numero: "));
    if ( num < 0) {
        negatius++
    } else if (num > 0) {
        positius++
    } else  
        zeros++
    }

console.log(`Numeros positius: ${positius}`)
console.log(`Numeros negatius: ${negatius}`)
console.log(`Zeros: ${zeros}`)
