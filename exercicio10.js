let tentativas = 3;
let logado = false;

while (tentativas > 0) {
    let senha = prompt(`Digite a senha (Tentativas restantes: ${tentativas}):`);
    if (senha === 'segredo123') {
        alert('Acesso Permitido');
        logado = true;
        break;
    }
    tentativas--;
}

if (!logado) alert('Conta Bloqueada');