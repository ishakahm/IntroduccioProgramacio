const prompt = require('prompt-sync') ();
let i = Number(prompt("Posa un numero positiu: "));

for (let u = 1; u <= 10; u++) {
  console.log(`${u * i}`)
}

