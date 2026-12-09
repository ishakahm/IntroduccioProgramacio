const prompt = require('prompt-sync') ();
let num = 0
let nota = 0
let n = 0
while (num != -1) { 
    num = Number(prompt("Introdueix una nota (-1 per acabar): "));
    if (num == -1) {
        break
    }
    nota = nota + num
    n++
}
if  (n == 0) {
    console.log("No s'ha introduït cap nota: no es pot calcular la mitjana.")
} else {
    console.log(`Nombre de notes: ${n}`)
    console.log(`Suma total: ${nota}`)
    console.log(`Mitjana: ${nota / n}`)
}