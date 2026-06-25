let saldo = +prompt("Saldo atual:");
let saque = +prompt("Valor do saque:");

if (saque <= saldo) {
    alert(`Saque realizado! Novo saldo: R$ ${(saldo - saque).toFixed(2)}`);
} else {
    alert("Saldo insuficiente");
}