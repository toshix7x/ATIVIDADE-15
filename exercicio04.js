let a = +prompt("Lado A:");
let b = +prompt("Lado B:");
let c = +prompt("Lado C:");

if (a === b && b === c) {
    alert("Equilátero");
} else if (a !== b && b !== c && a !== c) {
    alert("Escaleno");
} else {
    alert("Isósceles");
}