let vetor = [];
for (let i = 0; i < 10; i++) {
    vetor.push(parseInt(prompt(`Elemento [${i}]:`)));
}


for (let i = 0; i < 5; i++) {
    let temp = vetor[i];
    vetor[i] = vetor[9 - i];
    vetor[9 - i] = temp;
}
console.log("Vetor invertido:", vetor);