let inicial = [], pares = [], impares = [];

for (let i = 0; i < 10; i++) {
    let n = parseInt(prompt(`Número ${i + 1}/10:`));
    inicial.push(n);
    if (n % 2 === 0) pares.push(n);
    else impares.push(n);
}

console.log("Inicial:", inicial);
console.log("Pares:", pares);
console.log("Ímpares:", impares);