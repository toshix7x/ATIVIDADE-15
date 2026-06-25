let custoTxt = prompt("Preço de custo:");
let margemTxt = prompt("Margem de lucro %:");

let custo = +custoTxt;
let lucro = custo * (+margemTxt / 100);


alert(`Lucro: R$${lucro.toFixed(2)} | Venda: R$${(custo + lucro).toFixed(2)}`);