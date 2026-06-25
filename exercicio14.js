let opcao = 0;

while (opcao !== 3) {
    let entrada = prompt("1 - Converter Dólar\n2 - Converter Euro\n3 - Sair");

   
    if (entrada === null || entrada.trim() === "") {
        alert("Programa encerrado.");
        break; 
    }

    
    opcao = parseInt(entrada);

    if (opcao === 1 || opcao === 2) {
        let reais = +prompt("Valor em Reais (R$):");
        if (opcao === 1) alert(`US$ ${(reais / 5.50).toFixed(2)}`);
        if (opcao === 2) alert(`€ ${(reais / 6.00).toFixed(2)}`);
    } else if (opcao === 3) {
        alert("Até logo!");
    } else {
        alert("Opção inválida! Digite 1, 2 ou 3.");
    }
}