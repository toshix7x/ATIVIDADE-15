
let matriz = [
    [1, 5, 3, 4],
    [5, 10, 7, 8],
    [9, 15, 11, 12],
    [13, 20, 15, 16]
];
let soma = 0;

for (let l = 0; l < 4; l++) {
    soma += matriz[l][1]; 
}
console.log("Soma da segunda coluna (5+10+15+20):", soma);