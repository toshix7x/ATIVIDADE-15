let num = parseInt(prompt("Digite um número positivo:"));
let original = num;
let digitos = 0;

if (num === 0) digitos = 1;

while (num > 0) {
    digitos++;
    num = Math.floor(num / 10);
}
alert(`O número ${original} possui ${digitos} dígitos.`);

