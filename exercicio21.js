let matriz = [[], [], []];
for (let l = 0; l < 3; l++) {
    for (let c = 0; c < 3; c++) {
        matriz[l][c] = parseInt(prompt(`Matriz [${l}][${c}]:`));
    }
}

let maior = matriz[0][0], linM = 0, colM = 0;

for (let l = 0; l < 3; l++) {
    for (let c = 0; c < 3; c++) {
        if (matriz[l][c] > maior) {
            maior = matriz[l][c];
            linM = l;
            colM = c;
        }
    }
}
alert(`Maior valor: ${maior} nas coordenadas Linha: ${linM}, Coluna: ${colM}`);