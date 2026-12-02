const prompt = require('prompt-sync') ();

let num = Number(prompt("Posa un numero: "));

let suma = 0
let i = 0;
while (i < num) { // muestra 0, luego 1, luego 2
  i++
  suma += i
}

console.log(`La suma dels números de l'1 al ${num} és: ${suma}`)