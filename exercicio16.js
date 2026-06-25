let notas = [];
let soma = 0;

for (let i = 0; i < 8; i++) {
    let n = +prompt(`Nota do aluno ${i}:`);
    notas.push(n);
    soma += n;
}

let media = soma / 8;
console.log(`Média da turma: ${media.toFixed(2)}`);
console.log("Notas abaixo da média:");

for (let i = 0; i < 8; i++) {
    if (notas[i] < media) {
        console.log(`Índice [${i}]: Nota ${notas[i]}`);
    }
}