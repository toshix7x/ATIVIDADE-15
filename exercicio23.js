let A = [[], []]; 
let B = [[], [], []];

for (let l = 0; l < 2; l++) {
    for (let c = 0; c < 3; c++) {
        A[l][c] = parseInt(prompt(`Matriz A [${l}][${c}]:`));
    }
}


for (let l = 0; l < 2; l++) {
    for (let c = 0; c < 3; c++) {
        B[c][l] = A[l][c];
    }
}
console.log("Matriz Transposta B:");
console.table(B);