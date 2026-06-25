let a = [], b = [], c = [];

for (let i = 0; i < 5; i++) a.push(parseInt(prompt(`Vetor A - Pos [${i}]:`)));
for (let i = 0; i < 5; i++) b.push(parseInt(prompt(`Vetor B - Pos [${i}]:`)));

for (let i = 0; i < 5; i++) {
    c.push(a[i]);
    c.push(b[i]);
}
console.log("Vetor C intercalado:", c);