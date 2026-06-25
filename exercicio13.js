function classificarIMC(peso, altura) {
    let imc = peso / (altura * altura);
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Sobrepeso';
    return 'Obesidade';
}

let p = +prompt("Peso (kg):"), a = +prompt("Altura (m):");
alert(`Classificação: ${classificarIMC(p, a)}`);