function calcularMediaPonderada(n1, n2, p1, p2) {
    return (n1 * p1 + n2 * p2) / (p1 + p2);
}

let n1 = +prompt("Nota 1:"), p1 = +prompt("Peso 1:");
let n2 = +prompt("Nota 2:"), p2 = +prompt("Peso 2:");

let media = calcularMediaPonderada(n1, n2, p1, p2);
alert(`Média Ponderada: ${media.toFixed(2)}`);
