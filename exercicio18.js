let codigos = [101, 202, 303, 404, 505, 606, 707, 808];
let remover = parseInt(prompt(`Códigos: ${codigos.join(', ')}\nQual deseja remover?`));
let achou = false;

for (let i = 0; i < codigos.length; i++) {
    if (codigos[i] === remover) {
        codigos[i] = 0;
        achou = true;
        break;
    }
}

if (achou) alert(`Sucesso! Novo inventário: ${codigos.join(', ')}`);
else alert("Produto não existe.");