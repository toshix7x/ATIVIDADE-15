function filtrarVetor(vet) {
    let qtd = 0;
    for (let num of vet) {
        if (num > 0 && num > 50) qtd++;
    }
    return qtd;
}

let numeros = [];
for (let i = 0; i < 7; i++) numeros.push(parseInt(prompt(`Valor ${i+1}/7:`)));

alert(`Quantidade de números > 50 e positivos: ${filtrarVetor(numeros)}`);