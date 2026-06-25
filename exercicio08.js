let base = +prompt("Digite a base:");
let exp = parseInt(prompt("Digite o expoente positivo:"));
let resultado = 1;

for (let i = 0; i < exp; i++) {
    resultado *= base;
}
alert(`${base} elevado a ${exp} = ${resultado}`);

