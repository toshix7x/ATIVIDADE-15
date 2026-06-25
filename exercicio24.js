const linhasA = 2;
const colunasA = 3;
const matrizA = [];

console.log("--- Coleta de dados para a Matriz A ---");

for (let i = 0; i < linhasA; i++) {
    matrizA[i] = [];
    for (let j = 0; j < colunasA; j++) {
       
        let valor = prompt(`Digite o valor para a posição [${i}][${j}] da Matriz A:`, `${i + j + 1}`);
        matrizA[i][j] = Number(valor);
    }
}


const linhasB = colunasA; 
const colunasB = linhasA; 
const matrizB = [];

for (let i = 0; i < linhasB; i++) {
    matrizB[i] = [];
    for (let j = 0; j < colunasB; j++) {
        
        matrizB[i][j] = matrizA[j][i];
    }
}

console.log("\n--- Matriz Original A (2x3) ---");
console.table(matrizA);

console.log("\n--- Matriz Transposta B (3x2) ---");
console.table(matrizB);