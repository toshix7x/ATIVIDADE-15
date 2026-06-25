let inicio = parseInt(prompt("Início do intervalo:"));
let fim = parseInt(prompt("Fim do intervalo:"));
let soma = 0;

for (let i = inicio; i <= fim; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        soma += i;
    }
}
alert(`Soma dos múltiplos de 3 ou 5 no intervalo: ${soma}`);
